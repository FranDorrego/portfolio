/* ************************************************************************** */
/*      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     */
/*     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    */
/*    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       */
/*   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       */
/*                                                                            */
/*   File: pdf-sanitizer.ts    Project: portfolio                             */
/*   Created: 2026/12/30 18:50:00  by claude                                  */
/*   Updated: 2026/12/30 18:50:00  by claude                                  */
/* ************************************************************************** */

/** PDF Sanitizer: interfaz web y API sobre complydoc, un proyecto de código abierto. */

import type { Proyecto } from '@/types/proyecto';

export const PDF_SANITIZER: Proyecto = {
  id: 'pdf-sanitizer',
  slug: 'pdf-sanitizer-complydoc',
  title: 'PDF Sanitizer (complydoc)',
  category: 'propio',
  categoryNote: { es: 'Aporte a código abierto', pt: 'Contributo para código aberto' },
  shortDescription: {
    es: 'Página y API para sanear un PDF sin instalar nada: enmascara datos personales y quita texto oculto y metadatos, con el motor de código abierto complydoc.',
    pt: 'Página e API para sanitizar um PDF sem instalar nada: mascara dados pessoais e remove texto oculto e metadados, com o motor de código aberto complydoc.',
  },
  fullDescription: {
    es: 'complydoc es un proyecto de código abierto de Duarte Cardoso que se usa como librería de Python. Con su acuerdo hice un fork y le sumé una carpeta `server/`: una página en tres idiomas y una API donde se suben varios PDF a la vez, cada uno entra en una cola, pasa por complydoc y queda listo para descargar. Los archivos se borran a las 24 horas. Todo se levanta con un solo `docker compose up`.',
    pt: 'O complydoc é um projeto de código aberto de Duarte Cardoso que se usa como biblioteca de Python. Com o acordo dele fiz um fork e juntei-lhe uma pasta `server/`: uma página em três línguas e uma API onde se enviam vários PDF de uma vez, cada um entra numa fila, passa pelo complydoc e fica pronto para descarregar. Os ficheiros são apagados ao fim de 24 horas. Tudo arranca com um único `docker compose up`.',
  },
  problem: {
    es: 'Para usar complydoc había que instalar Python y escribir código. Quien solo quiere limpiar un PDF antes de mandarlo a una IA o a un tercero no tenía cómo.',
    pt: 'Para usar o complydoc era preciso instalar Python e escrever código. Quem só quer limpar um PDF antes de o enviar a uma IA ou a um terceiro não tinha como.',
  },
  solution: {
    es: 'Un servicio autoadministrado bajo un solo dominio: nginx sirve la página y reparte `/api` entre dos réplicas de FastAPI, tres workers procesan la cola y un proceso aparte borra lo vencido. Cada PDF se procesa en un proceso hijo y de a diez páginas, para que un documento pesado no tire al worker.',
    pt: 'Um serviço autogerido sob um único domínio: o nginx serve a página e distribui `/api` por duas réplicas de FastAPI, três workers processam a fila e um processo à parte apaga o que expirou. Cada PDF é processado num processo filho e de dez em dez páginas, para que um documento pesado não derrube o worker.',
  },
  role: {
    es: 'Diseño del servicio, de la página y de la API. El saneado es de complydoc; el código lo escribí con IA.',
    pt: 'Desenho do serviço, da página e da API. A sanitização é do complydoc; o código escrevi-o com IA.',
  },
  architecture: [
    { es: 'nginx: página estática y proxy de `/api`', pt: 'nginx: página estática e proxy de `/api`' },
    { es: 'FastAPI ×2: subidas, estado y descargas', pt: 'FastAPI ×2: envios, estado e descargas' },
    { es: 'Workers ×3: cola en SQLite, un PDF por vez', pt: 'Workers ×3: fila em SQLite, um PDF de cada vez' },
    { es: 'Limpiador: borra todo a las 24 horas', pt: 'Limpador: apaga tudo ao fim de 24 horas' },
  ],
  languages: ['Python', 'JavaScript'],
  technologies: ['FastAPI', 'Docker Compose', 'nginx', 'SQLite', 'Vite', 'complydoc'],
  cardTags: ['Python', 'FastAPI', 'Docker', 'Código abierto'],
  filters: ['python', 'cloud', 'ia'],
  startDate: '2026-12',
  status: 'activo',
  screenshots: [
    {
      src: 'proyectos/pdf-sanitizer/inicio.webp',
      alt: { es: 'Inicio de PDF Sanitizer', pt: 'Início do PDF Sanitizer' },
    },
    {
      src: 'proyectos/pdf-sanitizer/descargas.webp',
      alt: {
        es: 'PDF saneados listos para descargar',
        pt: 'PDF sanitizados prontos para descarregar',
      },
    },
  ],
  diagram: [
    { icon: 'documento', label: 'PDF' },
    { icon: 'api', label: 'API' },
    { icon: 'flujo', label: { es: 'Cola', pt: 'Fila' } },
    { icon: 'ia', label: 'complydoc' },
    { icon: 'documento', label: { es: 'PDF seguro', pt: 'PDF seguro' } },
  ],
  repositoryUrl: 'https://github.com/FranDorrego/complydoc/tree/main/server',
  demoUrl: 'https://complydoc.arducloud.com',
  featured: false,
  visibility: 'publico',
};
