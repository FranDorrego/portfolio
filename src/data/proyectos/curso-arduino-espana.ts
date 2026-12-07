/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: curso-arduino-espana.ts    Project: portfolio                      */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** Curso de Arduino para España. */

import type { Proyecto } from '@/types/proyecto';

export const CURSO_ARDUINO_ESPANA: Proyecto = {
  id: 'curso-arduino-espana',
  slug: 'curso-arduino-espana',
  title: 'Curso de Arduino para España',
  category: 'educacion',
  categoryNote: { es: 'Curso de la Academia ArduMaker', pt: 'Curso da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Curso de Arduino con materiales y contenidos adaptados para alumnos fuera de Argentina, sobre todo de España.',
    pt: 'Curso de Arduino com materiais e conteúdos adaptados para alunos fora da Argentina, sobretudo de Espanha.',
  },
  fullDescription: {
    es: 'Los cursos de la academia estaban pensados para Argentina, con sus recursos y limitaciones. Este curso nuevo, más avanzado y con otros materiales, se armó para alumnos de afuera, sobre todo de España.',
    pt: 'Os cursos da academia estavam pensados para a Argentina, com os seus recursos e limitações. Este curso novo, mais avançado e com outros materiais, foi criado para alunos de fora, sobretudo de Espanha.',
  },
  role: {
    es: 'Contenidos y material del curso.',
    pt: 'Conteúdos e material do curso.',
  },
  languages: ['C++'],
  technologies: ['Arduino', 'Electrónica'],
  cardTags: ['Arduino', 'Curso'],
  filters: ['c'],
  startDate: '2023-03',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'documento', label: 'Contenidos' },
    { icon: 'codigo', label: 'Arduino' },
    { icon: 'usuario', label: 'Alumnos' },
  ],
  featured: false,
  visibility: 'privado',
};
