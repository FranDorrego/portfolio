/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: pirotecnia-esp8266.ts    Project: portfolio                        */
/*   Created: 2026/12/07 16:10:00  by claude                                  */
/*   Updated: 2026/12/07 16:10:00  by claude                                  */
/* ************************************************************************** */

/** Control de pirotecnia a distancia con ESP8266. */

import type { Proyecto } from '@/types/proyecto';

export const PIROTECNIA_ESP8266: Proyecto = {
  id: 'pirotecnia-esp8266',
  slug: 'pirotecnia-esp8266',
  title: 'Control de pirotecnia a distancia con ESP8266',
  category: 'educacion',
  categoryNote: { es: 'Proyecto de la Academia ArduMaker', pt: 'Projeto da Academia ArduMaker' },
  country: { es: 'Argentina', pt: 'Argentina' },
  shortDescription: {
    es: 'Sistema con ESP8266 para detonar pirotecnia a distancia por Wi-Fi.',
    pt: 'Sistema com ESP8266 para detonar pirotecnia à distância por Wi-Fi.',
  },
  fullDescription: {
    es: 'Controlador a distancia basado en ESP8266 para disparar pirotecnia de forma segura, hecho en la Academia ArduMaker.',
    pt: 'Controlador à distância baseado em ESP8266 para disparar pirotecnia de forma segura, feito na Academia ArduMaker.',
  },
  role: {
    es: 'Diseño del circuito y del programa.',
    pt: 'Desenho do circuito e do programa.',
  },
  languages: ['C++'],
  technologies: ['ESP8266', 'Wi-Fi', 'Electrónica'],
  cardTags: ['ESP8266', 'IoT'],
  filters: ['c'],
  startDate: '2022-11',
  endDate: '2023-03',
  status: 'finalizado',
  screenshots: [],
  diagram: [
    { icon: 'movil', label: 'Control' },
    { icon: 'codigo', label: 'ESP8266' },
    { icon: 'externo', label: 'Disparo' },
  ],
  featured: false,
  visibility: 'privado',
};
