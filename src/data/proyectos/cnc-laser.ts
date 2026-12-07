/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: cnc-laser.ts    Project: portfolio                                 */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** CNC láser con Arduino. */

import type { Proyecto } from '@/types/proyecto';

export const CNC_LASER: Proyecto = {
  id: 'cnc-laser',
  slug: 'cnc-laser',
  title: 'CNC láser con Arduino',
  category: 'educacion',
  categoryNote: { es: 'Proyecto de la Academia ArduMaker', pt: 'Projeto da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Grabadora láser CNC armada con Arduino, como proyecto práctico de la academia.',
    pt: 'Gravadora laser CNC montada com Arduino, como projeto prático da academia.',
  },
  fullDescription: {
    es: 'Diseño y armado de una CNC láser controlada por Arduino, usada como proyecto de práctica para los alumnos de la Academia ArduMaker en Argentina.',
    pt: 'Desenho e montagem de uma CNC laser controlada por Arduino, usada como projeto prático para os alunos da Academia ArduMaker na Argentina.',
  },
  role: {
    es: 'Diseño, armado y documentación.',
    pt: 'Desenho, montagem e documentação.',
  },
  languages: ['C++'],
  technologies: ['Arduino', 'CNC', 'Electrónica'],
  cardTags: ['Arduino', 'CNC'],
  filters: ['c'],
  startDate: '2019-10',
  endDate: '2020-02',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'codigo', label: 'Arduino' },
    { icon: 'externo', label: 'Láser CNC' },
    { icon: 'usuario', label: 'Alumnos' },
  ],
  featured: false,
  visibility: 'privado',
};
