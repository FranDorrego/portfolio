# ************************************************************************** #
#      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     #
#     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    #
#    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       #
#   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       #
#                                                                            #
#   File: estadisticas.py    Project: portfolio                              #
#   Created: 2026/12/03 14:41:19  by vm                                      #
#   Updated: 2026/12/03 14:41:19  by vm                                      #
# ************************************************************************** #

"""
Las estadisticas del sitio para el panel: cuantas visitas y visitantes hubo en el periodo, por
dia, de donde vienen, que paginas ven, de donde llegan y con que dispositivo; y cada visitante
con su historial. No cuentan los robots ni las visitas con la sesion del panel abierta.
"""

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Query

from app.base_de_datos import BaseDeDatos
from app.dependencias import base, sesion

rutas = APIRouter(prefix="/api/estadisticas", tags=["estadisticas"],
                  dependencies=[Depends(sesion)])

ZONA = "Europe/Lisbon"
# Solo las visitas de personas: ni robots ni Franco con el panel abierto.
REALES = "NOT es_robot AND NOT es_admin"


def _ranking(bd: BaseDeDatos, columna: str, dias: int, limite: int = 10) -> list[dict[str, Any]]:
    # `columna` sale siempre de la lista fija de abajo, nunca del pedido.
    return bd.todos(
        f"SELECT COALESCE(NULLIF({columna}, ''), '') AS nombre, count(*) AS visitas, "
        "count(DISTINCT visitante_id) AS visitantes FROM visitas "
        f"WHERE {REALES} AND fecha >= now() - make_interval(days => %s) "
        "GROUP BY 1 ORDER BY 2 DESC LIMIT %s",
        (dias, limite),
    )


def resumen(bd: BaseDeDatos, dias: int) -> dict[str, Any]:
    """Todo lo del periodo, en un solo pedido."""
    totales = bd.uno(
        "SELECT count(*) AS visitas, count(DISTINCT visitante_id) AS visitantes, "
        "count(*) FILTER (WHERE fecha >= date_trunc('day', now() AT TIME ZONE %s) "
        "AT TIME ZONE %s) AS hoy FROM visitas "
        f"WHERE {REALES} AND fecha >= now() - make_interval(days => %s)",
        (ZONA, ZONA, dias),
    ) or {}
    nuevos = bd.uno(
        "SELECT count(*) AS nuevos FROM visitantes v WHERE v.creado >= now() - "
        "make_interval(days => %s) AND EXISTS (SELECT 1 FROM visitas x WHERE "
        f"x.visitante_id = v.id AND {REALES})",
        (dias,),
    ) or {}
    volvieron = bd.uno(
        "SELECT count(*) AS volvieron FROM (SELECT visitante_id FROM visitas "
        f"WHERE {REALES} GROUP BY visitante_id HAVING count(*) > 1 AND "
        "max(fecha) >= now() - make_interval(days => %s)) t",
        (dias,),
    ) or {}
    por_dia = bd.todos(
        "SELECT d::date AS dia, count(v.id) AS visitas, "
        "count(DISTINCT v.visitante_id) AS visitantes "
        "FROM generate_series((now() AT TIME ZONE %s)::date - (%s - 1), "
        "(now() AT TIME ZONE %s)::date, interval '1 day') d "
        f"LEFT JOIN visitas v ON {REALES.replace('es_', 'v.es_')} "
        "AND (v.fecha AT TIME ZONE %s)::date = d::date GROUP BY 1 ORDER BY 1",
        (ZONA, dias, ZONA, ZONA),
    )
    rankings = {
        clave: _ranking(bd, columna, dias)
        for clave, columna in (("paises", "pais"), ("ciudades", "ciudad"), ("paginas", "ruta"),
                               ("referentes", "referente"), ("dispositivos", "dispositivo"),
                               ("navegadores", "navegador"), ("sistemas", "sistema"),
                               ("idiomas", "idioma"))
    }
    visitantes = bd.todos(
        "SELECT v.id, v.creado, v.ultima_visita, count(x.id) AS visitas, "
        "(array_agg(x.ip ORDER BY x.fecha DESC))[1] AS ip, "
        "(array_agg(x.pais ORDER BY x.fecha DESC))[1] AS pais, "
        "(array_agg(x.ciudad ORDER BY x.fecha DESC))[1] AS ciudad, "
        "(array_agg(x.dispositivo ORDER BY x.fecha DESC))[1] AS dispositivo, "
        "(array_agg(x.navegador ORDER BY x.fecha DESC))[1] AS navegador, "
        "(array_agg(x.referente ORDER BY x.fecha))[1] AS llego_desde "
        f"FROM visitantes v JOIN visitas x ON x.visitante_id = v.id AND {REALES.replace('es_', 'x.es_')} "
        "GROUP BY v.id HAVING max(x.fecha) >= now() - make_interval(days => %s) "
        "ORDER BY max(x.fecha) DESC LIMIT 200",
        (dias,),
    )
    return {
        "dias": dias,
        "visitas": totales.get("visitas", 0),
        "visitantes": totales.get("visitantes", 0),
        "hoy": totales.get("hoy", 0),
        "nuevos": nuevos.get("nuevos", 0),
        "volvieron": volvieron.get("volvieron", 0),
        "por_dia": por_dia,
        **rankings,
        "lista": visitantes,
    }


@rutas.get("")
def ver(dias: int = Query(default=30, ge=1, le=365),
        bd: BaseDeDatos = Depends(base)) -> dict[str, Any]:
    return resumen(bd, dias)


@rutas.get("/visitantes/{id_}")
def visitante(id_: str, bd: BaseDeDatos = Depends(base)) -> dict[str, Any]:
    """Un visitante con todas sus visitas (las propias y de robots, marcadas)."""
    fila = bd.uno("SELECT id, creado, ultima_visita, visitas FROM visitantes "
                  "WHERE id::text = %s", (id_,))
    if not fila:
        raise HTTPException(404, "No existe ese visitante")
    fila["historial"] = bd.todos(
        "SELECT fecha, ruta, idioma, referente, ip, pais, region, ciudad, dispositivo, "
        "navegador, sistema, pantalla, zona_horaria, es_robot, es_admin FROM visitas "
        "WHERE visitante_id::text = %s ORDER BY fecha DESC LIMIT 500",
        (id_,),
    )
    return fila
