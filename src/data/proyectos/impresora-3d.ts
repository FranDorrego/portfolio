/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: impresora-3d.ts    Project: portfolio                              */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** Nuevo modelo de impresora 3D. */

import type { Proyecto } from '@/types/proyecto';

export const IMPRESORA_3D: Proyecto = {
  id: 'impresora-3d',
  slug: 'impresora-3d',
  title: 'Nuevo modelo de impresora 3D',
  category: 'educacion',
  categoryNote: { es: 'Proyecto de la Academia ArduMaker', pt: 'Projeto da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Diseño y armado de un modelo propio de impresora 3D.',
    pt: 'Desenho e montagem de um modelo próprio de impressora 3D.',
  },
  fullDescription: {
    es: 'Desarrollo de un modelo propio de impresora 3D en la Academia ArduMaker, en Argentina.',
    pt: 'Desenvolvimento de um modelo próprio de impressora 3D na Academia ArduMaker, na Argentina.',
  },
  role: {
    es: 'Diseño, armado y pruebas.',
    pt: 'Desenho, montagem e testes.',
  },
  languages: ['C++'],
  technologies: ['Arduino', 'Impresión 3D', 'Electrónica'],
  cardTags: ['Impresión 3D', 'Arduino'],
  filters: ['c'],
  startDate: '2021-03',
  endDate: '2021-12',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'documento', label: 'Diseño' },
    { icon: 'codigo', label: 'Firmware' },
    { icon: 'externo', label: 'Impresora 3D' },
  ],
  featured: false,
  visibility: 'privado',
};
