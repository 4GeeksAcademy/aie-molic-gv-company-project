# TrackFlow Talent Pipeline Tracker

Interfaz en español para consultar y gestionar candidaturas mediante la API de Talent Tracker de 4Geeks. Incluye listado con búsqueda, filtros y paginación; detalle; actualización de estado/etapa; alta y edición de candidaturas; y notas visibles únicamente en el detalle.

## Tecnologías

- Next.js App Router 16, React 19, TypeScript estricto y Tailwind CSS 4
- Cliente HTTP basado en `fetch`, sin librería adicional de estado global

## Requisitos y configuración

Se requiere Node.js y npm. Instala las dependencias ya declaradas por el proyecto:

```bash
npm ci
```

Configura la URL pública de la API en `.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1
```

`.env.example` incluye este valor predeterminado, que no es secreto. No incluyas credenciales ni secretos en variables `NEXT_PUBLIC_*`. La aplicación depende de la API externa de 4Geeks; su disponibilidad, CORS y políticas del servidor se gestionan externamente.

## Ejecución local

```bash
npm run dev
```

Abre <http://localhost:3000>. Comandos de producción:

```bash
npm run build
npm run start
```

## API y datos

La integración sigue [`docs/API-REFERENCE.md`](docs/API-REFERENCE.md): GET para listados, detalle y consulta de notas; POST para altas y creación de notas; PUT para editar el perfil completo; PATCH exclusivamente para estado/etapa; DELETE para eliminar una nota. La aplicación no ofrece borrado de candidaturas. Los valores de estado y etapa se presentan con etiquetas españolas; los valores API y el puesto se conservan sin traducir.

OpenAPI no tipa por completo algunas respuestas de listado/notas. Las formas observadas se validan al usarse y no se consideran garantías más amplias del servidor.

## Verificaciones

```bash
node --test lib/api/*.test.mjs lib/candidates/*.test.mjs
npx tsc --noEmit
npm run lint
npm run build
```

Las pruebas de escrituras HTTP utilizan `fetch` simulado y no modifican datos compartidos de la API. Los resultados y pendientes de validación del hito están en [`specs/006-integration-and-validation/tasks.md`](specs/006-integration-and-validation/tasks.md). Requisitos y decisiones detalladas se mantienen en [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md) y los documentos SDD bajo `specs/`.

## Documentación

- [English](README.md)
- [Requisitos](docs/REQUIREMENTS.md)
- [Referencia de API](docs/API-REFERENCE.md)
- [Diseño](docs/DESIGN.md)
