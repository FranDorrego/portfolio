/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: cnc-router.ts    Project: portfolio                                */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** CNC router con Arduino. */

import type { Proyecto } from '@/types/proyecto';

export const CNC_ROUTER: Proyecto = {
  id: 'cnc-router',
  slug: 'cnc-router',
  title: 'CNC router con Arduino',
  category: 'educacion',
  categoryNote: { es: 'Proyecto de la Academia ArduMaker', pt: 'Projeto da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Fresadora CNC armada con Arduino, como proyecto práctico de la academia.',
    pt: 'Fresadora CNC montada com Arduino, como projeto prático da academia.',
  },
  fullDescription: {
    es: 'Diseño y armado de un router CNC controlado por Arduino, pensado para que los alumnos de la Academia ArduMaker vieran un proyecto de mecánica y control completo.',
    pt: 'Desenho e montagem de um router CNC controlado por Arduino, pensado para que os alunos da Academia ArduMaker vissem um projeto completo de mecânica e controlo.',
  },
  role: {
    es: 'Diseño, armado y documentación.',
    pt: 'Desenho, montagem e documentação.',
  },
  languages: ['C++'],
  technologies: ['Arduino', 'CNC', 'Electrónica'],
  cardTags: ['Arduino', 'CNC'],
  filters: ['c'],
  startDate: '2020-02',
  endDate: '2020-07',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'codigo', label: 'Arduino' },
    { icon: 'externo', label: 'Router CNC' },
    { icon: 'usuario', label: 'Alumnos' },
  ],
  featured: false,
  visibility: 'privado',
};
