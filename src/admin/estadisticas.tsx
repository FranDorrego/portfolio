/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: estadisticas.tsx    Project: portfolio                             */
/*   Created: 2026/12/03 14:44:26  by vm                                      */
/*   Updated: 2026/12/03 14:45:00  by vm                                      */
/* ************************************************************************** */

/**
 * La pestana de estadisticas (/admin/estadisticas/): cuantos ven el sitio. Cada dispositivo es un
 * visitante (cookie fd_visitante) y cada carga de pagina, una visita. No cuentan los robots ni
 * las visitas con la sesion del panel abierta.
 */

import { useEffect, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { cn } from '@/lib/class-names';
import { TARJETA_PULSABLE } from '@/lib/movimiento';
import { api } from './api';
import { Aviso } from './campos';
import { bandera, dispositivo, pagina, pais, referente } from './etiquetas';
import { GraficoDeVisitas } from './grafico-de-visitas';
import { Rotulo, Titulo } from './marco';
import { Ranking } from './ranking';
import type { DatosDeEstadisticas } from './tipos';
import { Visitantes } from './visitantes';

const PERIODOS = [7, 30, 90, 365] as const;

function Cifra({ valor, texto }: { valor: number; texto: string }): JSX.Element {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border bg-card px-4 py-3">
      <span className="text-2xl font-semibold tabular-nums text-foreground">
        {valor.toLocaleString('es')}
      </span>
      <span className="text-xs text-muted-foreground">{texto}</span>
    </div>
  );
}

export function Estadisticas(): JSX.Element {
  const [dias, setDias] = useState<number>(30);
  // Lo que se cargo para el periodo elegido, o el error.
  const [estado, setEstado] = useState<{ datos: DatosDeEstadisticas | null; aviso: string | null }>(
    { datos: null, aviso: null },
  );

  // estandar: ignore WEB-007 - un pedido por periodo elegido; se descarta si cambia antes
  useEffect(() => {
    let vigente = true;
    api.estadisticas(dias).then(
      (datos) => vigente && setEstado({ datos, aviso: null }),
      (error: Error) => vigente && setEstado({ datos: null, aviso: error.message }),
    );
    return () => {
      vigente = false;
    };
  }, [dias]);

  const { datos, aviso } = estado;
  return (
    <section className="flex flex-col gap-8">
      <Titulo
        Icono={BarChart3}
        titulo="Estadísticas"
        bajada={
          'Quién ve francodorrego.com: cada dispositivo es un visitante y cada carga de ' +
          'página, una visita. No cuentan robots ni tus visitas con el panel abierto.'
        }
        junto={
          <div className="flex gap-1" role="group" aria-label="Período">
            {PERIODOS.map((periodo) => (
              <button
                key={periodo}
                type="button"
                onClick={() => setDias(periodo)}
                aria-pressed={dias === periodo}
                className={cn(
                  'rounded-md border px-3 py-1.5 text-sm',
                  TARJETA_PULSABLE,
                  dias === periodo
                    ? 'border-primary/60 bg-secondary text-foreground'
                    : 'border-border text-muted-foreground',
                )}
              >
                {periodo === 365 ? '1 año' : `${periodo} días`}
              </button>
            ))}
          </div>
        }
      />
      <Aviso texto={aviso} />
      {datos && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <Cifra valor={datos.visitas} texto={`Visitas en ${datos.dias} días`} />
            <Cifra valor={datos.visitantes} texto="Visitantes (dispositivos)" />
            <Cifra valor={datos.hoy} texto="Visitas hoy" />
            <Cifra valor={datos.nuevos} texto="Visitantes nuevos" />
            <Cifra valor={datos.volvieron} texto="Volvieron más de una vez" />
          </div>

          <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
            <Rotulo>Visitas por día</Rotulo>
            <GraficoDeVisitas dias={datos.por_dia} />
          </section>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Ranking
              titulo="Países"
              filas={datos.paises}
              nombre={(codigo) => `${bandera(codigo)} ${pais(codigo)}`}
            />
            <Ranking titulo="Ciudades" filas={datos.ciudades} nombre={(c) => c || 'Desconocida'} />
            <Ranking titulo="Páginas" filas={datos.paginas} nombre={pagina} />
            <Ranking titulo="Llegan desde" filas={datos.referentes} nombre={referente} />
            <Ranking titulo="Dispositivos" filas={datos.dispositivos} nombre={dispositivo} />
            <Ranking titulo="Navegadores" filas={datos.navegadores} nombre={(n) => n || 'Otro'} />
          </div>

          <Visitantes lista={datos.lista} />

          <p className="text-xs text-muted-foreground">
            La ubicación sale de la IP con{' '}
            <a className="underline" href="https://db-ip.com" target="_blank" rel="noreferrer">
              IP Geolocation by DB-IP
            </a>{' '}
            (CC BY 4.0), consultada en el propio servidor.
          </p>
        </>
      )}
    </section>
  );
}
