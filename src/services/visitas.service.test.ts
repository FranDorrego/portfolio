/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: visitas.service.test.ts    Project: portfolio                      */
/*   Created: 2026/12/03 14:42:42  by vm                                      */
/*   Updated: 2026/12/03 14:45:00  by vm                                      */
/* ************************************************************************** */

// @vitest-environment jsdom
/** Lo que el sitio manda en cada visita. */

import { afterEach, describe, expect, it, vi } from 'vitest';
import { datosDeVisita, registrarVisita } from './visitas.service';

describe('visitas', () => {
  afterEach(() => vi.restoreAllMocks());

  it('arma los datos de la carga', () => {
    document.documentElement.lang = 'pt-PT';
    const datos = datosDeVisita();
    expect(datos.ruta).toBe('/');
    expect(datos.idioma).toBe('pt-PT');
    expect(datos.pantalla).toMatch(/^\d+x\d+$/);
    expect(datos.automatizado).toBe(false);
  });

  it('avisa a la API con la cookie y en texto plano', () => {
    const pedido = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal('fetch', pedido);
    registrarVisita('/api-de-prueba/');
    const [direccion, opciones] = pedido.mock.calls[0];
    expect(direccion).toBe('/api-de-prueba/api/visitas');
    expect(opciones).toMatchObject({ method: 'POST', credentials: 'include', keepalive: true });
    expect(opciones.headers).toEqual({ 'Content-Type': 'text/plain' });
    expect(JSON.parse(opciones.body).ruta).toBe('/');
  });

  it('sin direccion de API no hace nada', () => {
    const pedido = vi.fn();
    vi.stubGlobal('fetch', pedido);
    registrarVisita('');
    expect(pedido).not.toHaveBeenCalled();
  });
});
