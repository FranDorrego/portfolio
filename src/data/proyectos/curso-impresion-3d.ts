/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: curso-impresion-3d.ts    Project: portfolio                        */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** Curso de impresión 3D desde cero. */

import type { Proyecto } from '@/types/proyecto';

export const CURSO_IMPRESION_3D: Proyecto = {
  id: 'curso-impresion-3d',
  slug: 'curso-impresion-3d',
  title: 'Curso de impresión 3D desde cero',
  category: 'educacion',
  categoryNote: { es: 'Curso de la Academia ArduMaker', pt: 'Curso da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Curso de introducción a la impresión 3D para la academia online.',
    pt: 'Curso de introdução à impressão 3D para a academia online.',
  },
  fullDescription: {
    es: 'Curso de impresión 3D desde cero para la academia online de ArduMaker.',
    pt: 'Curso de impressão 3D desde o início para a academia online da ArduMaker.',
  },
  role: {
    es: 'Contenidos y grabación del curso.',
    pt: 'Conteúdos e gravação do curso.',
  },
  languages: [],
  technologies: ['Impresión 3D'],
  cardTags: ['Impresión 3D', 'Curso'],
  filters: [],
  startDate: '2023-03',
  endDate: '2023-07',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'documento', label: 'Contenidos' },
    { icon: 'video', label: 'Clases' },
    { icon: 'usuario', label: 'Alumnos' },
  ],
  featured: false,
  visibility: 'privado',
};
