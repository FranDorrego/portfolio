# ************************************************************************** #
#      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     #
#     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    #
#    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       #
#   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       #
#                                                                            #
#   File: agente_de_usuario.py    Project: portfolio                         #
#   Created: 2026/12/03 14:40:29  by vm                                      #
#   Updated: 2026/12/03 14:40:29  by vm                                      #
# ************************************************************************** #

"""
Que dispositivo, navegador y sistema hay detras de un User-Agent, y si es un robot. Alcanza con
las familias grandes: es para las estadisticas, no para decidir nada.
"""

import re

_ROBOT = re.compile(
    r"bot|crawl|spider|slurp|preview|fetch|monitor|headless|lighthouse|python-requests|curl|"
    r"wget|httpx|go-http|axios|node-fetch|scrapy|gptbot|claude|perplexity|facebookexternalhit",
    re.IGNORECASE,
)


def es_robot(agente: str) -> bool:
    return not agente or bool(_ROBOT.search(agente))


def describir(agente: str) -> dict[str, str]:
    """{dispositivo: movil|tablet|escritorio, navegador, sistema}."""
    if re.search(r"iPad|Tablet|Android(?!.*Mobile)", agente):
        dispositivo = "tablet"
    elif re.search(r"Mobi|iPhone|Android", agente):
        dispositivo = "movil"
    else:
        dispositivo = "escritorio"
    navegadores = (("Edg/", "Edge"), ("OPR/", "Opera"), ("SamsungBrowser", "Samsung Internet"),
                   ("Firefox/", "Firefox"), ("CriOS", "Chrome"), ("Chrome/", "Chrome"),
                   ("Safari/", "Safari"))
    navegador = next((nombre for marca, nombre in navegadores if marca in agente), "Otro")
    sistemas = (("Windows", "Windows"), ("iPhone", "iOS"), ("iPad", "iOS"),
                ("Android", "Android"), ("Mac OS X", "macOS"), ("CrOS", "ChromeOS"),
                ("Linux", "Linux"))
    sistema = next((nombre for marca, nombre in sistemas if marca in agente), "Otro")
    return {"dispositivo": dispositivo, "navegador": navegador, "sistema": sistema}
