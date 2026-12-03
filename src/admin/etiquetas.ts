/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: etiquetas.ts    Project: portfolio                                 */
/*   Created: 2026/12/03 14:43:56  by vm                                      */
/*   Updated: 2026/12/03 14:43:56  by vm                                      */
/* ************************************************************************** */

/** Como se leen en el panel los valores crudos de las estadisticas. */

const REGIONES = new Intl.DisplayNames(['es'], { type: 'region' });

/** «PT» -> «Portugal». Sin dato, «Desconocido». */
export function pais(codigo: string | null | undefined): string {
  if (!codigo) return 'Desconocido';
  try {
    return REGIONES.of(codigo) ?? codigo;
  } catch {
    return codigo;
  }
}

/** La bandera del pais, con los dos simbolos regionales de su codigo. */
export function bandera(codigo: string | null | undefined): string {
  if (!codigo || codigo.length !== 2) return '';
  return String.fromCodePoint(...[...codigo.toUpperCase()].map((c) => 0x1f1a5 + c.charCodeAt(0)));
}

const PAGINAS: Record<string, string> = {
  '/': 'Inicio · español',
  '/pt/': 'Inicio · português',
  '/cv/': 'CV · español',
  '/pt/cv/': 'CV · português',
};

export function pagina(ruta: string): string {
  return PAGINAS[ruta] ?? ruta;
}

export function referente(host: string): string {
  return host || 'Directo / sin origen';
}

const DISPOSITIVOS: Record<string, string> = {
  movil: 'Móvil',
  tablet: 'Tablet',
  escritorio: 'Escritorio',
};

export function dispositivo(valor: string): string {
  return DISPOSITIVOS[valor] ?? (valor || 'Desconocido');
}

export function fechaYHora(iso: string): string {
  return new Intl.DateTimeFormat('es', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

export function diaCorto(iso: string): string {
  return new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
