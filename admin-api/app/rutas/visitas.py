# ************************************************************************** #
#      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     #
#     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    #
#    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       #
#   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       #
#                                                                            #
#   File: visitas.py    Project: portfolio                                   #
#   Created: 2026/12/03 14:40:53  by vm                                      #
#   Updated: 2026/12/03 14:40:53  by vm                                      #
# ************************************************************************** #

"""
Las visitas al sitio: cada vez que se carga una pagina de francodorrego.com, el sitio avisa aca.
La primera vez el dispositivo recibe la cookie fd_visitante (un id al azar, sin datos
personales) y en cada visita se renueva: asi se sabe cuando entro y cuantas veces volvio. Se
guarda tambien la IP, de donde viene (pais, region y ciudad, con la base local de DB-IP), la
pagina, de donde llego y que dispositivo usa. Las visitas con la sesion del panel abierta quedan
marcadas como propias y no cuentan en las estadisticas.
"""

import json
import time
import uuid
from collections import defaultdict, deque
from typing import Any
from urllib.parse import urlparse

from fastapi import APIRouter, Depends, HTTPException, Request, Response

from app.agente_de_usuario import describir, es_robot
from app.base_de_datos import BaseDeDatos
from app.dependencias import base, ip_de, sesion

rutas = APIRouter(prefix="/api/visitas", tags=["visitas"])

COOKIE = "fd_visitante"
# Los navegadores no guardan una cookie mas de 400 dias; como se renueva en cada visita, en la
# practica no vence nunca.
DURACION = 400 * 24 * 3600
_POR_MINUTO = 60
_ultimas: dict[str, deque[float]] = defaultdict(deque)


def _demasiadas(ip: str) -> bool:
    """Freno simple: mas de 60 visitas por minuto desde una IP no se guardan."""
    ahora = time.monotonic()
    marcas = _ultimas[ip]
    while marcas and ahora - marcas[0] > 60:
        marcas.popleft()
    marcas.append(ahora)
    return len(marcas) > _POR_MINUTO


def _texto(datos: dict[str, Any], clave: str, largo: int) -> str:
    valor = datos.get(clave)
    return str(valor)[:largo] if isinstance(valor, (str, int, float)) else ""


def _referente(direccion: str) -> str:
    """Solo el dominio de donde llego (sin la ruta), y vacio si llego de francodorrego.com."""
    host = urlparse(direccion).hostname or ""
    host = host.removeprefix("www.")
    return "" if host.endswith("francodorrego.com") else host[:120]


def _visitante(request: Request) -> str | None:
    valor = request.cookies.get(COOKIE, "")
    try:
        return str(uuid.UUID(valor))
    except ValueError:
        return None


@rutas.post("", status_code=204)
async def registrar(request: Request, respuesta: Response,
                    bd: BaseDeDatos = Depends(base)) -> Response:
    """
    Publica: la llama el sitio al cargar cada pagina, con un JSON chico en texto plano (asi el
    navegador no necesita un pedido previo de CORS).
    """
    cuerpo = await request.body()
    if len(cuerpo) > 4096:
        raise HTTPException(413, "Demasiado grande")
    try:
        datos = json.loads(cuerpo or b"{}")
    except ValueError:
        datos = {}
    if not isinstance(datos, dict):
        datos = {}
    ip = ip_de(request)
    id_ = _visitante(request) or str(uuid.uuid4())
    respuesta.set_cookie(COOKIE, id_, max_age=DURACION, httponly=True,
                         secure=request.app.state.configuracion.cookie_segura,
                         samesite="lax", path="/")
    respuesta.status_code = 204
    if _demasiadas(ip):
        return respuesta
    agente = request.headers.get("user-agent", "")[:400]
    robot = es_robot(agente) or bool(datos.get("automatizado"))
    try:
        sesion(request, bd)
        admin = True
    except HTTPException:
        admin = False
    lugar = request.app.state.geo.buscar(ip)
    bd.ejecutar(
        "INSERT INTO visitantes (id, visitas) VALUES (%s, 1) ON CONFLICT (id) DO UPDATE "
        "SET visitas = visitantes.visitas + 1, ultima_visita = now()",
        (id_,),
    )
    bd.ejecutar(
        "INSERT INTO visitas (visitante_id, ruta, idioma, referente, ip, pais, region, ciudad, "
        "agente, dispositivo, navegador, sistema, pantalla, zona_horaria, es_robot, es_admin) "
        "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)",
        (id_, _texto(datos, "ruta", 200) or "/", _texto(datos, "idioma", 10),
         _referente(_texto(datos, "referente", 500)), ip, lugar.get("pais"),
         lugar.get("region"), lugar.get("ciudad"), agente, *describir(agente).values(),
         _texto(datos, "pantalla", 20), _texto(datos, "zona", 60), robot, admin),
    )
    return respuesta


def completar_ubicaciones(bd: BaseDeDatos, geo: Any) -> None:
    """Las visitas guardadas mientras no estaba la base de DB-IP: se les busca la ubicacion."""
    if not geo.lista():
        return
    for fila in bd.todos("SELECT DISTINCT ip FROM visitas WHERE pais IS NULL AND ip <> ''"):
        lugar = geo.buscar(fila["ip"])
        bd.ejecutar("UPDATE visitas SET pais = %s, region = %s, ciudad = %s "
                    "WHERE ip = %s AND pais IS NULL",
                    (lugar.get("pais", ""), lugar.get("region", ""), lugar.get("ciudad", ""),
                     fila["ip"]))
