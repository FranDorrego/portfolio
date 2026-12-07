/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: kit-3d.ts    Project: portfolio                                    */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** Kit impreso en 3D para chicos. */

import type { Proyecto } from '@/types/proyecto';

export const KIT_3D: Proyecto = {
  id: 'kit-3d',
  slug: 'kit-3d',
  title: 'Kit impreso en 3D para chicos',
  category: 'educacion',
  categoryNote: { es: 'Proyecto de la Academia ArduMaker', pt: 'Projeto da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Kit de piezas impresas en 3D para introducir a chicos en la electrónica y la programación.',
    pt: 'Kit de peças impressas em 3D para introduzir crianças à eletrónica e à programação.',
  },
  fullDescription: {
    es: 'Kit físico con piezas impresas en 3D y Arduino para las clases de la Academia ArduMaker con chicos.',
    pt: 'Kit físico com peças impressas em 3D e Arduino para as aulas da Academia ArduMaker com crianças.',
  },
  role: {
    es: 'Diseño de las piezas y del material de clase.',
    pt: 'Desenho das peças e do material de aula.',
  },
  languages: ['C++'],
  technologies: ['Arduino', 'Impresión 3D'],
  cardTags: ['Arduino', 'Impresión 3D'],
  filters: ['c'],
  startDate: '2021-03',
  endDate: '2021-11',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'documento', label: 'Diseño 3D' },
    { icon: 'externo', label: 'Kit' },
    { icon: 'usuario', label: 'Chicos' },
  ],
  featured: false,
  visibility: 'privado',
};
