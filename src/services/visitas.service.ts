/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: visitas.service.ts    Project: portfolio                           */
/*   Created: 2026/12/03 14:42:42  by vm                                      */
/*   Updated: 2026/12/03 14:42:42  by vm                                      */
/* ************************************************************************** */

/**
 * Avisa a la API del panel (admin-api, /api/visitas) que se cargo una pagina, para las
 * estadisticas del panel. La API le da al dispositivo la cookie fd_visitante, que lo distingue en
 * las visitas siguientes. Va en texto plano para que el navegador no haga un pedido previo de
 * CORS, y si falla no pasa nada: la pagina no espera ni muestra nada.
 */

export interface DatosDeVisita {
  ruta: string;
  idioma: string;
  referente: string;
  pantalla: string;
  zona: string;
  automatizado: boolean;
}

/** Lo que se cuenta de una carga: la pagina, de donde llego y la pantalla. */
export function datosDeVisita(ventana: Window = window): DatosDeVisita {
  const zona = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  return {
    ruta: ventana.location.pathname,
    idioma: ventana.document.documentElement.lang,
    referente: ventana.document.referrer,
    pantalla: `${ventana.screen.width}x${ventana.screen.height}`,
    zona,
    // Navegadores manejados por un programa (pruebas, robots): se guardan aparte.
    automatizado: Boolean(ventana.navigator.webdriver),
  };
}

export function registrarVisita(api: string): void {
  if (!api) return;
  // Si la API no responde, la visita simplemente no se cuenta.
  void fetch(`${api.replace(/\/+$/, '')}/api/visitas`, {
    method: 'POST',
    credentials: 'include',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify(datosDeVisita()),
  }).catch(() => undefined);
}
