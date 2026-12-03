/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: ranking.tsx    Project: portfolio                                  */
/*   Created: 2026/12/03 14:43:56  by vm                                      */
/*   Updated: 2026/12/03 14:44:26  by vm                                      */
/* ************************************************************************** */

/**
 * Un ranking (paises, paginas, de donde llegan...): una tabla con una barra de un solo color
 * proporcional a las visitas. El numero va en el color del texto; la barra solo da la escala.
 */

import type { ReactNode } from 'react';
import { Rotulo } from './marco';
import type { Fila } from './tipos';

export function Ranking({
  titulo,
  filas,
  nombre,
}: {
  titulo: string;
  filas: Fila[];
  nombre: (valor: string) => ReactNode;
}): JSX.Element {
  const maximo = Math.max(1, ...filas.map((fila) => fila.visitas));
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
      <Rotulo>{titulo}</Rotulo>
      {filas.length === 0 ? (
        <p className="text-sm text-muted-foreground">Sin datos todavía.</p>
      ) : (
        <table className="w-full text-sm">
          <thead className="sr-only">
            <tr>
              <th>{titulo}</th>
              <th>Visitas</th>
              <th>Visitantes</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((fila) => (
              <tr
                key={fila.nombre}
                title={`${fila.visitas} visitas · ${fila.visitantes} visitantes`}
              >
                <td className="py-1 pr-3">
                  <div className="truncate text-foreground">{nombre(fila.nombre)}</div>
                  <div className="mt-1 h-1.5 rounded-full bg-secondary">
                    <div
                      className="h-1.5 rounded-full bg-primary/70"
                      style={{ width: `${(fila.visitas / maximo) * 100}%` }}
                    />
                  </div>
                </td>
                <td className="w-12 py-1 text-right font-mono text-foreground">{fila.visitas}</td>
                <td className="w-12 py-1 text-right font-mono text-xs text-muted-foreground">
                  {fila.visitantes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
