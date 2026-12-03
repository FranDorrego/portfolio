/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: rutas.ts    Project: portfolio                                     */
/*   Created: 2026/12/03 14:43:15  by vm                                      */
/*   Updated: 2026/12/03 14:43:15  by vm                                      */
/* ************************************************************************** */

/**
 * Cada pestana del panel tiene su direccion: /admin/ (candidaturas), /admin/cvs/,
 * /admin/sobre-mi/ y /admin/estadisticas/. scripts/prerender.mjs deja la pagina del panel en
 * cada carpeta, asi se pueden abrir y compartir directo.
 */

import { useCallback, useEffect, useState } from 'react';

export const PESTANAS_DEL_PANEL = ['candidaturas', 'cvs', 'sobre-mi', 'estadisticas'] as const;
export type Pestana = (typeof PESTANAS_DEL_PANEL)[number];

/** La pestana de una direccion; cualquier otra cosa, candidaturas. */
export function pestanaDeRuta(ruta: string): Pestana {
  const parte = ruta.replace(/^\/admin\/?/, '').split('/')[0];
  return (PESTANAS_DEL_PANEL as readonly string[]).includes(parte)
    ? (parte as Pestana)
    : 'candidaturas';
}

export function rutaDePestana(pestana: Pestana): string {
  return pestana === 'candidaturas' ? '/admin/' : `/admin/${pestana}/`;
}

/** La pestana abierta, sincronizada con la direccion y con los botones atras/adelante. */
export function usePestana(): [Pestana, (pestana: Pestana) => void] {
  const [pestana, setPestana] = useState<Pestana>(() => pestanaDeRuta(window.location.pathname));
  useEffect(() => {
    const alVolver = (): void => setPestana(pestanaDeRuta(window.location.pathname));
    window.addEventListener('popstate', alVolver);
    return () => window.removeEventListener('popstate', alVolver);
  }, []);
  const abrir = useCallback((nueva: Pestana): void => {
    if (window.location.pathname !== rutaDePestana(nueva)) {
      window.history.pushState(null, '', rutaDePestana(nueva));
    }
    setPestana(nueva);
  }, []);
  return [pestana, abrir];
}
