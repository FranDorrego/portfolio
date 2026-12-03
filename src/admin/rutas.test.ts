/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: rutas.test.ts    Project: portfolio                                */
/*   Created: 2026/12/03 14:43:15  by vm                                      */
/*   Updated: 2026/12/03 14:43:15  by vm                                      */
/* ************************************************************************** */

/** Las direcciones de las pestanas del panel. */

import { describe, expect, it } from 'vitest';
import { pestanaDeRuta, rutaDePestana } from './rutas';

describe('rutas del panel', () => {
  it('cada direccion abre su pestana', () => {
    expect(pestanaDeRuta('/admin/')).toBe('candidaturas');
    expect(pestanaDeRuta('/admin')).toBe('candidaturas');
    expect(pestanaDeRuta('/admin/estadisticas/')).toBe('estadisticas');
    expect(pestanaDeRuta('/admin/estadisticas')).toBe('estadisticas');
    expect(pestanaDeRuta('/admin/sobre-mi/')).toBe('sobre-mi');
    expect(pestanaDeRuta('/admin/otra/')).toBe('candidaturas');
  });

  it('y cada pestana su direccion', () => {
    expect(rutaDePestana('candidaturas')).toBe('/admin/');
    expect(rutaDePestana('estadisticas')).toBe('/admin/estadisticas/');
  });
});
