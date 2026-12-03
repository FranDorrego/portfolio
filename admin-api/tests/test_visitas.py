# ************************************************************************** #
#      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     #
#     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    #
#    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       #
#   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       #
#                                                                            #
#   File: test_visitas.py    Project: portfolio                              #
#   Created: 2026/12/03 14:41:47  by vm                                      #
#   Updated: 2026/12/03 14:41:47  by vm                                      #
# ************************************************************************** #

"""Las visitas del sitio y las estadisticas del panel."""

from typing import Any

from fastapi.testclient import TestClient

from app.agente_de_usuario import describir, es_robot

NAVEGADOR = ("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 "
             "(KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1")
ESCRITORIO = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) "
              "Chrome/140.0 Safari/537.36")


class GeoFalsa:
    def lista(self) -> bool:
        return True

    def buscar(self, ip: str) -> dict[str, str]:
        return {"pais": "PT", "region": "Porto", "ciudad": "Porto"}


def visitar(cliente: TestClient, *, agente: str = NAVEGADOR, **datos: Any) -> Any:
    import json

    cuerpo = {"ruta": "/pt/", "idioma": "pt", "referente": "https://www.linkedin.com/feed/",
              "pantalla": "390x844", "zona": "Europe/Lisbon", **datos}
    return cliente.post("/api/visitas", content=json.dumps(cuerpo),
                        headers={"Content-Type": "text/plain", "User-Agent": agente,
                                 "X-Real-IP": "2.80.0.1"})


def test_describe_el_agente() -> None:
    assert describir(NAVEGADOR) == {"dispositivo": "movil", "navegador": "Safari",
                                    "sistema": "iOS"}
    assert describir(ESCRITORIO) == {"dispositivo": "escritorio", "navegador": "Chrome",
                                     "sistema": "Windows"}
    assert es_robot("Mozilla/5.0 (compatible; Googlebot/2.1)") and es_robot("")
    assert not es_robot(NAVEGADOR)


def test_cookie_por_dispositivo_y_visitas(cliente: TestClient) -> None:
    cliente.app.state.geo = GeoFalsa()  # type: ignore[attr-defined]
    primera = visitar(cliente)
    assert primera.status_code == 204
    cookie = primera.cookies.get("fd_visitante")
    assert cookie and "Max-Age=34560000" in primera.headers["set-cookie"]
    segunda = visitar(cliente, ruta="/")
    assert segunda.cookies.get("fd_visitante", cookie) == cookie
    base = cliente.app.state.base  # type: ignore[attr-defined]
    visitante = base.uno("SELECT visitas FROM visitantes WHERE id::text = %s", (cookie,))
    assert visitante and visitante["visitas"] == 2
    fila = base.uno("SELECT * FROM visitas ORDER BY id LIMIT 1")
    assert fila and fila["ip"] == "2.80.0.1" and fila["pais"] == "PT"
    assert fila["referente"] == "linkedin.com" and fila["dispositivo"] == "movil"
    # Otro dispositivo, otra cookie.
    cliente.cookies.clear()
    visitar(cliente, agente=ESCRITORIO)
    assert base.uno("SELECT count(*) AS n FROM visitantes")["n"] == 2  # type: ignore[index]


def test_las_estadisticas_cuentan_solo_personas(con_sesion: TestClient) -> None:
    con_sesion.app.state.geo = GeoFalsa()  # type: ignore[attr-defined]
    visitar(con_sesion)  # con la sesion del panel abierta: propia
    sesion = con_sesion.cookies.get("fd_sesion")
    con_sesion.cookies.clear()
    visitar(con_sesion)
    visitar(con_sesion)
    con_sesion.cookies.clear()
    visitar(con_sesion, agente="Mozilla/5.0 (compatible; bingbot/2.0)")
    con_sesion.cookies.clear()
    con_sesion.cookies.set("fd_sesion", sesion or "")
    datos = con_sesion.get("/api/estadisticas", params={"dias": 7}).json()
    assert datos["visitas"] == 2 and datos["visitantes"] == 1 and datos["hoy"] == 2
    assert datos["nuevos"] == 1 and datos["volvieron"] == 1
    assert len(datos["por_dia"]) == 7 and datos["por_dia"][-1]["visitas"] == 2
    assert datos["paises"][0] == {"nombre": "PT", "visitas": 2, "visitantes": 1}
    assert datos["referentes"][0]["nombre"] == "linkedin.com"
    uno = datos["lista"][0]
    assert uno["visitas"] == 2 and uno["ciudad"] == "Porto"
    detalle = con_sesion.get(f"/api/estadisticas/visitantes/{uno['id']}").json()
    assert len(detalle["historial"]) == 2


def test_las_estadisticas_piden_sesion(cliente: TestClient) -> None:
    assert cliente.get("/api/estadisticas").status_code == 401
