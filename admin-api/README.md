<!-- ************************************************************************** -->
<!--      / \   _ __  __| |_   _|  \/  | __ _| | _____ _ __                     -->
<!--     / _ \ | '__|/ _` | | | | |\/| |/ _` | |/ / _ \ '__|                    -->
<!--    / ___ \| |  | (_| | |_| | |  | | (_| |   <  __/ |                       -->
<!--   /_/   \_\_|   \__,_|\__,_|_|  |_|\__,_|_|\_\___|_|                       -->
<!--                                                                            -->
<!--   File: README.md    Project: portfolio                                    -->
<!--   Created: 2026/11/26 21:12:46  by vm                                      -->
<!--   Updated: 2026/11/27 18:25:52  by vm                                      -->
<!-- ************************************************************************** -->

# API del panel `/admin/`

FastAPI + PostgreSQL. Guarda las candidaturas, los CV y «Sobre mí»; imprime los CV en PDF con
formato para ATS (`app/pdf.py`) y adapta un CV a una vacante con la API de Claude (`app/agente.py`).

## Variables de entorno

| Variable | Para qué |
|---|---|
| `DATABASE_URL` | La base PostgreSQL (`postgresql://usuario:clave@host/base`) |
| `DATA_DIR` | Dónde se guardan los videos y los PDF subidos. Fuera del repositorio, para que sobrevivan a cada despliegue |
| `SETUP_TOKEN` | Solo para crear la primera cuenta desde el panel; después el alta queda cerrada |
| `AGENT_TOKEN` | Para una IA que busca trabajo y se postula sola (ver abajo). Sin él, no hay acceso para agentes |
| `ALLOWED_ORIGINS` | Los orígenes que pueden llamar a la API con la cookie (`https://francodorrego.com`) |
| `ANTHROPIC_API_KEY` | La clave de la API de Claude, que usa el agente |
| `LLM_MODEL` | El modelo de Claude del agente (por defecto `claude-opus-5-5`) |
| `LLM_EFFORT` | Cuánto piensa: `low`, `medium` (por defecto), `high`, `xhigh` o `max` |
| `SITE_URL` | El sitio, de donde el agente lee el catálogo completo de proyectos (`llms-full.txt`) |
| `GEO_DOWNLOAD` | `false` para no bajar la base de ubicaciones de DB-IP (en las pruebas) |
| `COOKIE_SECURE` | `false` solo en local, sin HTTPS |

## Correrlo en local

```bash
python3 -m venv .venv && . .venv/bin/activate && pip install -r requirements-dev.txt
```

```bash
DATABASE_URL=postgresql://... SETUP_TOKEN=local ALLOWED_ORIGINS=http://localhost:5173 \
  COOKIE_SECURE=false uvicorn app.principal:app --port 8000
```

Y el panel, desde la raíz del repositorio: `VITE_ADMIN_API=http://localhost:8000 npm run dev`,
en `http://localhost:5173/admin/`.

## Pruebas

```bash
TEST_DATABASE_URL=postgresql://... python -m pytest
```

Corren contra un PostgreSQL de verdad (la base de prueba se vacía en cada prueba).

## Candidaturas enviadas por una IA

Una IA que encuentra la vacante, arma el CV y se postula sola usa la misma API con
`Authorization: Bearer <AGENT_TOKEN>`. Lo que registra así queda marcado **Con IA** en el panel;
lo que se carga a mano desde el panel, nunca.

```bash
curl -X POST https://api.francodorrego.com/api/candidaturas \
  -H "Authorization: Bearer $AGENT_TOKEN" -H "Content-Type: application/json" \
  -d '{"empresa": "Acme", "cargo": "Backend Developer", "enlace": "https://...", "idioma": "pt"}'
```

Con el mismo token puede adaptar un CV (`POST /api/cvs/adaptar`) y pasar su `id` como `cv_id`.

## Servidor MCP

En `/mcp/` (HTTP, MCP *streamable*). Entra con `Authorization: Bearer <AGENT_TOKEN>` o, para los
clientes que no permiten cabeceras, con el token en la dirección: `/mcp/<AGENT_TOKEN>/`. Las
herramientas (`app/mcp_servidor.py`) llaman a las mismas funciones que las rutas:

`ver_sobre_mi`, `guardar_sobre_mi`, `listar_candidaturas`, `ver_candidatura`,
`registrar_candidatura` (etiqueta MCP; `enviada_sola` la marca además «Con IA»),
`actualizar_candidatura`, `borrar_candidatura`, `listar_cvs`, `ver_cv`, `adaptar_cv`, `rehacer_cv`,
`subir_cv_pdf`, `borrar_cv` y `enlaces_de_descarga`.

`enlaces_de_descarga` devuelve direcciones firmadas (`/api/descargas/...`) que bajan el CV o la
carta en PDF sin login, para subirlos a otra plataforma. Vencen (72 horas por defecto, hasta 30
días) y se invalidan todas si cambia `AGENT_TOKEN`. `PUBLIC_API_URL` es la base de esas direcciones.

## Estadísticas del sitio

Cada carga de página de francodorrego.com avisa a `POST /api/visitas` (público). La API le da
al dispositivo la cookie `fd_visitante` (un id al azar que se renueva en cada visita, así que no
vence) y guarda la visita: página, idioma, de dónde llegó, IP, país, región y ciudad (con la base
libre de DB-IP, que se baja al servidor una vez por mes y se consulta ahí), dispositivo,
navegador y sistema. Los robots y las visitas con la sesión del panel abierta quedan marcados y
no cuentan. El panel las muestra en `/admin/estadisticas/` (`GET /api/estadisticas?dias=30`), y
por MCP, `ver_estadisticas`.

## Seguridad

- La contraseña se guarda con scrypt; las sesiones, como huella SHA-256 del token.
- La cookie es `HttpOnly`, `Secure` y `SameSite=Lax`; CORS solo acepta `ALLOWED_ORIGINS`.
- Después de 8 intentos fallidos, la IP espera 15 minutos.
- El teléfono y el email del CV viven en la base («Sobre mí»), no en este repositorio público.
