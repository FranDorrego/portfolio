/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: tipos.ts    Project: portfolio                                     */
/*   Created: 2026/11/26 21:08:08  by vm                                      */
/*   Updated: 2026/12/03 14:43:28  by vm                                      */
/* ************************************************************************** */

/** Lo que devuelve la API del panel (admin-api/). */

export type Idioma = 'es' | 'pt' | 'en';
export type Estado = 'sin_contacto' | 'contacto' | 'videollamada' | 'oferta' | 'rechazada';

export interface EstadoDeSesion {
  hay_cuenta: boolean;
  email: string | null;
}

export interface Cambio {
  estado: Estado;
  nota: string;
  fecha: string;
}

export interface Candidatura {
  id: number;
  empresa: string;
  cargo: string;
  descripcion: string;
  cv_id: number | null;
  cv_nombre: string | null;
  enlace: string;
  idioma: Idioma;
  estado: Estado;
  notas: string;
  tiene_video: boolean;
  /** La encontro, preparo y envio una IA sola (la registro con AGENT_TOKEN). */
  con_ia: boolean;
  /** Por donde se registro: el panel, la API con AGENT_TOKEN o un agente por MCP. */
  origen: 'panel' | 'api' | 'mcp';
  /** Lo que se envio, congelado al registrarla. */
  enviado: Enviado | null;
  tiene_cv_enviado: boolean;
  tiene_carta_enviada: boolean;
  video_nombre: string | null;
  creada: string;
  actualizada: string;
  historial?: Cambio[];
}

export interface Enviado {
  fecha: string;
  empresa: string;
  cargo: string;
  enlace: string;
  idioma: Idioma;
  cv_nombre: string | null;
  cv_tipo: Cv['tipo'] | null;
  cv_url: string | null;
  carta: string | null;
  resumen: string | null;
}

export interface BloqueDelCv {
  titulo: string;
  rol: string;
  periodo: string;
  puntos: string[];
}

export interface ContenidoDelCv {
  idioma: Idioma;
  nombre: string;
  titulo: string;
  resumen: string;
  experiencia: BloqueDelCv[];
  proyectos: BloqueDelCv[];
}

export interface Cv {
  id: number;
  nombre: string;
  tipo: 'sitio' | 'base' | 'subido' | 'generado';
  idioma: Idioma;
  url: string | null;
  vacante: string | null;
  carta: string | null;
  notas: string | null;
  creado: string;
  tiene_contenido: boolean;
  tiene_archivo: boolean;
  contenido?: ContenidoDelCv | null;
  empresa?: string | null;
  siglas?: string | null;
  cargo?: string | null;
}

export interface Perfil {
  que_busco: string;
  sobre_mi: string;
  telefono: string;
  email: string;
}

/** Una candidatura todavia sin guardar (el formulario, o lo que trae el agente). */
export interface Borrador {
  empresa: string;
  cargo: string;
  descripcion: string;
  cv_id: number | null;
  enlace: string;
  idioma: Idioma;
}

export const BORRADOR_VACIO: Borrador = {
  empresa: '',
  cargo: '',
  descripcion: '',
  cv_id: null,
  enlace: '',
  idioma: 'es',
};

export const ESTADOS: Record<Estado, string> = {
  sin_contacto: 'Sin contacto',
  contacto: 'Hubo contacto',
  videollamada: 'Videollamada',
  oferta: 'Oferta',
  rechazada: 'Rechazada',
};

export const IDIOMAS: Record<Idioma, string> = { es: 'Español', pt: 'Português', en: 'English' };

export interface Fila {
  nombre: string;
  visitas: number;
  visitantes: number;
}

export interface Dia {
  dia: string;
  visitas: number;
  visitantes: number;
}

export interface Visitante {
  id: string;
  creado: string;
  ultima_visita: string;
  visitas: number;
  ip: string;
  pais: string | null;
  ciudad: string | null;
  dispositivo: string;
  navegador: string;
  llego_desde: string;
}

export interface VisitaDeUnVisitante {
  fecha: string;
  ruta: string;
  idioma: string;
  referente: string;
  ip: string;
  pais: string | null;
  region: string | null;
  ciudad: string | null;
  dispositivo: string;
  navegador: string;
  sistema: string;
  pantalla: string;
  zona_horaria: string;
  es_robot: boolean;
  es_admin: boolean;
}

export interface DatosDeEstadisticas {
  dias: number;
  visitas: number;
  visitantes: number;
  hoy: number;
  nuevos: number;
  volvieron: number;
  por_dia: Dia[];
  paises: Fila[];
  ciudades: Fila[];
  paginas: Fila[];
  referentes: Fila[];
  dispositivos: Fila[];
  navegadores: Fila[];
  sistemas: Fila[];
  idiomas: Fila[];
  lista: Visitante[];
}
