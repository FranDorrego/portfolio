# ************************************************************************** #
#      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     #
#     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    #
#    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       #
#   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       #
#                                                                            #
#   File: geo.py    Project: portfolio                                       #
#   Created: 2026/12/03 14:40:29  by vm                                      #
#   Updated: 2026/12/03 14:40:29  by vm                                      #
# ************************************************************************** #

"""
De que pais y ciudad viene una IP, sin mandarla a ningun servicio externo: la base libre
«IP to City Lite» de DB-IP (CC BY 4.0, https://db-ip.com) se baja al servidor, a DATA_DIR/geo, y
se consulta ahi. Se renueva sola una vez por mes. Mientras no esta, las visitas quedan sin
ubicacion y se completan cuando llega.
"""

import gzip
import logging
import shutil
import threading
import time
from datetime import date
from pathlib import Path
from typing import Any

import httpx
import maxminddb

ARCHIVO = "dbip-city-lite.mmdb"
VIGENCIA = 35 * 24 * 3600
_registro = logging.getLogger(__name__)


def _direcciones(hoy: date) -> list[str]:
    """La base del mes y, por si todavia no salio, la del mes anterior."""
    anterior = date(hoy.year - (hoy.month == 1), (hoy.month - 2) % 12 + 1, 1)
    return [f"https://download.db-ip.com/free/dbip-city-lite-{d:%Y-%m}.mmdb.gz"
            for d in (hoy, anterior)]


class Geo:
    """Busca IPs en la base de DB-IP. `buscar` nunca falla: sin base o sin dato, devuelve {}."""

    def __init__(self, carpeta: Path) -> None:
        self.ruta = carpeta / "geo" / ARCHIVO
        self._lector: Any = None
        self._cerrojo = threading.Lock()

    def lista(self) -> bool:
        return self._lector is not None

    def abrir(self) -> bool:
        if not self.ruta.exists():
            return False
        with self._cerrojo:
            anterior, self._lector = self._lector, maxminddb.open_database(str(self.ruta))
        if anterior:
            anterior.close()
        return True

    def vencida(self) -> bool:
        return not self.ruta.exists() or time.time() - self.ruta.stat().st_mtime > VIGENCIA

    def descargar(self) -> bool:
        """Baja la base (unos 60 MB comprimida) y la deja lista. Devuelve si quedo una nueva."""
        self.ruta.parent.mkdir(parents=True, exist_ok=True)
        temporal = self.ruta.with_suffix(".bajando")
        for direccion in _direcciones(date.today()):
            try:
                with httpx.stream("GET", direccion, timeout=300, follow_redirects=True) as pedido:
                    if pedido.status_code != 200:
                        continue
                    comprimido = temporal.with_suffix(".gz")
                    with comprimido.open("wb") as destino:
                        for trozo in pedido.iter_bytes():
                            destino.write(trozo)
                with gzip.open(comprimido, "rb") as origen, temporal.open("wb") as destino:
                    shutil.copyfileobj(origen, destino)
                comprimido.unlink(missing_ok=True)
                temporal.replace(self.ruta)
                return self.abrir()
            except (httpx.HTTPError, OSError, EOFError) as error:
                _registro.warning("No se pudo bajar la base de DB-IP (%s): %s", direccion, error)
        return False

    def buscar(self, ip: str) -> dict[str, str]:
        if not ip or self._lector is None:
            return {}
        try:
            dato = self._lector.get(ip) or {}
        except ValueError:
            return {}
        subdivisiones = dato.get("subdivisions") or [{}]
        return {
            "pais": (dato.get("country") or {}).get("iso_code", ""),
            "region": (subdivisiones[0].get("names") or {}).get("en", ""),
            "ciudad": ((dato.get("city") or {}).get("names") or {}).get("en", ""),
        }
