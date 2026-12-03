/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: visitantes.tsx    Project: portfolio                               */
/*   Created: 2026/12/03 14:44:26  by vm                                      */
/*   Updated: 2026/12/03 14:46:43  by vm                                      */
/* ************************************************************************** */

/**
 * Los visitantes del periodo (un dispositivo cada uno, por su cookie): cuando llego por primera
 * vez, su ultima visita, cuantas veces vino y desde donde. Al abrir uno se ve cada visita.
 */

import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { api } from './api';
import { bandera, dispositivo, fechaYHora, pagina, pais, referente } from './etiquetas';
import { Rotulo } from './marco';
import type { Visitante, VisitaDeUnVisitante } from './tipos';

type Detalle = Visitante & { historial: VisitaDeUnVisitante[] };

function Lugar({ codigo, ciudad }: { codigo: string | null; ciudad: string | null }): JSX.Element {
  return (
    <span>
      {bandera(codigo)} {[ciudad, pais(codigo)].filter(Boolean).join(', ')}
    </span>
  );
}

function Historial({ detalle }: { detalle: Detalle }): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Primera visita {fechaYHora(detalle.creado)} · {detalle.historial.length}{' '}
        {detalle.historial.length === 1 ? 'visita' : 'visitas'}
      </p>
      <ol className="divide-y divide-border rounded-lg border border-border text-sm">
        {detalle.historial.map((visita) => (
          <li key={visita.fecha} className="grid gap-1 px-3 py-2 sm:grid-cols-[8rem_1fr]">
            <span className="font-mono text-xs text-muted-foreground">
              {fechaYHora(visita.fecha)}
            </span>
            <span>
              <span className="text-foreground">{pagina(visita.ruta)}</span>
              <span className="text-muted-foreground">
                {' · '}
                <Lugar codigo={visita.pais} ciudad={visita.ciudad} /> · {visita.ip} ·{' '}
                {dispositivo(visita.dispositivo)}, {visita.navegador}, {visita.sistema}
                {visita.referente && ` · desde ${visita.referente}`}
              </span>
              {(visita.es_admin || visita.es_robot) && (
                <span className="ml-2 rounded-full border border-border px-2 text-xs text-muted-foreground">
                  {visita.es_admin ? 'Vos (panel abierto)' : 'Robot'}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Visitantes({ lista }: { lista: Visitante[] }): JSX.Element {
  const [abierto, setAbierto] = useState<Detalle | null>(null);
  return (
    <section className="flex flex-col gap-3">
      <Rotulo>Visitantes ({lista.length})</Rotulo>
      {lista.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-muted-foreground">
          Todavía no hay visitas en este período.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead className="border-b border-border font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2 font-normal">Última visita</th>
                <th className="px-4 py-2 font-normal">Visitas</th>
                <th className="px-4 py-2 font-normal">Desde</th>
                <th className="px-4 py-2 font-normal">Dispositivo</th>
                <th className="px-4 py-2 font-normal">Llegó desde</th>
                <th className="px-4 py-2 font-normal">Primera vez</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {lista.map((uno) => (
                <tr
                  key={uno.id}
                  onClick={async () => setAbierto(await api.visitante(uno.id))}
                  className="cursor-pointer hover:bg-secondary"
                >
                  <td className="px-4 py-2 font-mono text-xs">{fechaYHora(uno.ultima_visita)}</td>
                  <td className="px-4 py-2 font-mono">{uno.visitas}</td>
                  <td className="px-4 py-2">
                    <Lugar codigo={uno.pais} ciudad={uno.ciudad} />
                    <span className="block font-mono text-xs text-muted-foreground">{uno.ip}</span>
                  </td>
                  <td className="px-4 py-2">
                    {dispositivo(uno.dispositivo)} · {uno.navegador}
                  </td>
                  <td className="px-4 py-2 text-muted-foreground">{referente(uno.llego_desde)}</td>
                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground">
                    {fechaYHora(uno.creado)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Dialog open={abierto !== null} onOpenChange={(valor) => !valor && setAbierto(null)}>
        <DialogContent textoDeCerrar="Cerrar" className="sm:max-w-3xl">
          <DialogTitle className="text-xl font-semibold">Un visitante</DialogTitle>
          {abierto && <Historial detalle={abierto} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
