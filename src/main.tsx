/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: main.tsx    Project: portfolio                                     */
/*   Created: 2026/11/25 22:17:56  by claude                                  */
/*   Updated: 2026/12/03 14:45:00  by vm                                      */
/* ************************************************************************** */

/** El arranque: toma la pagina pre-renderizada o la dibuja. */

import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './app';
import { ErrorBoundary } from '@/components/layout/error-boundary';
import { cuidarAncla } from '@/lib/ancla';
import { registrarVisita } from '@/services/visitas.service';
import './index.css';

const contenedor = document.getElementById('root')!;
const pagina = (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

// La pagina ya viene dibujada (scripts/prerender.mjs): React la toma tal cual, sin redibujarla,
// asi nada aparece ni desaparece al cargar. Sin prerender (en desarrollo) se dibuja de cero.
if (contenedor.hasChildNodes()) hydrateRoot(contenedor, pagina);
else createRoot(contenedor).render(pagina);

cuidarAncla();

// Las estadisticas del panel: una visita por cada carga de pagina (solo en produccion).
if (import.meta.env.PROD) registrarVisita(String(import.meta.env.VITE_ADMIN_API ?? ''));
