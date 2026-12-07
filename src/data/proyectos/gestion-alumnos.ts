/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: gestion-alumnos.ts    Project: portfolio                           */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** Software de gestión de alumnos. */

import type { Proyecto } from '@/types/proyecto';

export const GESTION_ALUMNOS: Proyecto = {
  id: 'gestion-alumnos',
  slug: 'gestion-alumnos',
  title: 'Software de gestión de alumnos',
  category: 'educacion',
  categoryNote: { es: 'Proyecto de la Academia ArduMaker', pt: 'Projeto da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Software para gestionar los alumnos de una escuela.',
    pt: 'Software para gerir os alunos de uma escola.',
  },
  fullDescription: {
    es: 'Software para gestionar los alumnos de la academia: datos de cada alumno y sus cursos.',
    pt: 'Software para gerir os alunos da academia: dados de cada aluno e os seus cursos.',
  },
  role: {
    es: 'Desarrollo del software.',
    pt: 'Desenvolvimento do software.',
  },
  languages: [],
  technologies: [],
  cardTags: ['Software'],
  filters: [],
  startDate: '2023-08',
  endDate: '2023-10',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'usuario', label: 'Alumnos' },
    { icon: 'codigo', label: 'Software' },
    { icon: 'datos', label: 'Datos' },
  ],
  featured: false,
  visibility: 'privado',
};
