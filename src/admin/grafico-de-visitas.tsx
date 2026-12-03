/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: grafico-de-visitas.tsx    Project: portfolio                       */
/*   Created: 2026/12/03 14:43:56  by vm                                      */
/*   Updated: 2026/12/03 14:45:00  by vm                                      */
/* ************************************************************************** */

/**
 * Las visitas por dia, en barras de un solo color (una sola serie: sin leyenda; el titulo la
 * nombra). Al pasar sobre un dia se ve su fecha, las visitas y los visitantes; la zona que
 * responde es la columna entera, no solo la barra.
 */

import { useState } from 'react';
import { cn } from '@/lib/class-names';
import { diaCorto } from './etiquetas';
import type { Dia } from './tipos';

const ALTO = 180;
const MARGEN_IZQUIERDO = 28;
const MARGEN_ABAJO = 22;

/** Un tope «redondo» para el eje: 1, 2, 5, 10, 20, 50... */
function tope(maximo: number): number {
  if (maximo <= 4) return 4;
  const escala = 10 ** Math.floor(Math.log10(maximo));
  const paso = [1, 2, 5, 10].find((n) => n * escala >= maximo) ?? 10;
  return paso * escala;
}

export function GraficoDeVisitas({ dias }: { dias: Dia[] }): JSX.Element {
  const [activo, setActivo] = useState<number | null>(null);
  const maximo = tope(Math.max(0, ...dias.map((d) => d.visitas)));
  const ancho = Math.max(dias.length * 22, 320);
  const columna = (ancho - MARGEN_IZQUIERDO) / Math.max(dias.length, 1);
  const barra = Math.max(3, Math.min(18, columna - 2));
  const util = ALTO - MARGEN_ABAJO;
  const cadaCuanto = Math.ceil(dias.length / 8);
  const elegido = activo === null ? null : dias[activo];
  // Donde cae el centro de la columna elegida, en % del ancho: ahi va la etiqueta.
  const centro = ((MARGEN_IZQUIERDO + ((activo ?? 0) + 0.5) * columna) / ancho) * 100;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${ancho} ${ALTO}`}
        className="h-52 w-full"
        preserveAspectRatio="none"
        role="img"
        aria-label="Visitas por día"
        onMouseLeave={() => setActivo(null)}
      >
        {[0, 0.5, 1].map((fraccion) => {
          const y = util - util * fraccion + 4;
          return (
            <g key={fraccion}>
              <line
                x1={MARGEN_IZQUIERDO}
                x2={ancho}
                y1={y}
                y2={y}
                className="stroke-border"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <text x={0} y={y + 3} className="fill-muted-foreground text-[9px]">
                {Math.round(maximo * fraccion)}
              </text>
            </g>
          );
        })}
        {dias.map((dia, indice) => {
          const x = MARGEN_IZQUIERDO + indice * columna;
          const alto = maximo ? (dia.visitas / maximo) * (util - 4) : 0;
          return (
            <g key={dia.dia} onMouseEnter={() => setActivo(indice)}>
              {/* La zona que responde al puntero: toda la columna. */}
              <rect x={x} y={0} width={columna} height={util + 4} fill="transparent" />
              {alto > 0 && (
                <rect
                  x={x + (columna - barra) / 2}
                  y={util + 4 - alto}
                  width={barra}
                  height={alto}
                  rx={Math.min(4, barra / 2)}
                  className={cn(
                    'fill-primary',
                    activo !== null && activo !== indice && 'opacity-50',
                  )}
                />
              )}
              {indice % cadaCuanto === 0 && (
                <text
                  x={x + columna / 2}
                  y={ALTO - 4}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[9px]"
                >
                  {diaCorto(dia.dia)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {elegido && (
        <div
          role="status"
          className={cn(
            'pointer-events-none absolute top-0 rounded-md border border-border bg-card px-3 py-2',
            'text-xs shadow-flotante',
          )}
          style={{ left: `clamp(0px, calc(${centro}% - 70px), calc(100% - 140px))` }}
        >
          <p className="font-medium text-foreground">{diaCorto(elegido.dia)}</p>
          <p className="text-muted-foreground">
            <span className="font-mono text-foreground">{elegido.visitas}</span> visitas ·{' '}
            <span className="font-mono text-foreground">{elegido.visitantes}</span> visitantes
          </p>
        </div>
      )}
    </div>
  );
}
