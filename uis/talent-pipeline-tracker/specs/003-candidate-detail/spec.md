# SPEC 003-candidate-detail — Detalle de candidatura

- **Estado:** implementada; verificaciones técnicas repetidas y pasadas. El usuario aprobó manualmente el resultado visual. Concurrencia, responsive granular y accesibilidad quedan pendientes de evidencia para `006-integration-and-validation`.
- **Aplicación:** `uis/talent-pipeline-tracker/`.
- **Fuentes:** [REQUIREMENTS](../../docs/REQUIREMENTS.md), [API-REFERENCE](../../docs/API-REFERENCE.md), [OpenAPI](../../docs/api/openapi.json), [DESIGN](../../docs/DESIGN.md), [SPEC 001](../001-foundation/spec.md), [SPEC 002](../002-candidate-explorer/spec.md).
- **Dependencias:** `002-candidate-explorer` (reutiliza tipos, parser, cliente HTTP, dominio, Badge, layout, tema, helpers de retorno).

## 1. Objetivo y alcance

Añadir la vista de detalle de una candidatura en `/candidates/[id]` con consulta (`GET /records/{id}`) y modificación de estado/etapa (`PATCH /records/{id}`). Activar la navegación «Ver detalle» desde el explorador preservando el contexto de búsqueda, filtros y página.

### Incluye

- Ruta dinámica App Router con obtención vía `request` + `parseObservedRecordDetail`.
- Todos los campos de `RecordOut` organizados en bloques según DESIGN.
- Validación de enlaces externos (`linkedin_url`, `cv_url`); si son inválidos o nulos, «No indicado».
- Breadcrumbs con retorno al listado mediante `returnTo` validado (`validateExplorerReturnTo`).
- Acceso directo por URL; sin `returnTo` se vuelve a `/`.
- Selectores de estado y etapa con etiquetas españolas; actualización vía PATCH.
- Feedback completo: carga inicial, éxito, error con reintento, 404.
- Ambos selectores se deshabilitan durante cualquier actualización en curso.
- Ante error ambiguo de PATCH, se vuelve a consultar el registro para reconciliar estado.
- Botón «Editar candidatura» deshabilitado (reservado `004`).
- Sección «Notas internas» placeholder (reservada `005`).
- Responsive, temas claro/oscuro/sistema, accesibilidad WCAG 2.2 AA.

### Fuera de alcance

- `POST /records` (`004`), `PUT /records/{id}` (`004`), notas CRUD (`005`), DELETE.
- Campos, endpoints o acciones no respaldados por la API.

## 2. Requisitos funcionales

| ID     | Requisito                                                                                                                                                                                                       |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DET-01 | Ruta dinámica `/candidates/[id]` que muestra el detalle de la candidatura.                                                                                                                                      |
| DET-02 | Los datos se obtienen con `GET /records/{id}` mediante `request` y `parseObservedRecordDetail`.                                                                                                                 |
| DET-03 | Se presenta: nombre, email, teléfono, puesto, experiencia, LinkedIn, CV, estado (badge + etiqueta), etapa (badge + etiqueta), `applied_at`, `updated_at`. Organización por bloques según DESIGN.                |
| DET-04 | Enlaces externos: solo abren si son `https://` válidos; `null`/vacío/inválido muestra «No indicado».                                                                                                            |
| DET-05 | Breadcrumbs: «Candidaturas» (enlace) / «Detalle de candidatura» (texto). Encabezado con nombre y puesto.                                                                                                        |
| DET-06 | Retorno: usa `returnTo` si es URL interna validada (`validateExplorerReturnTo`); caso contrario navega a `/`.                                                                                                   |
| DET-07 | «Ver detalle» en el listado construye `returnTo` con el estado actual de exploración (`buildExplorerReturnTo`).                                                                                                 |
| DET-08 | Navegación con `next/navigation` (`router.push`/`Link`) sin recarga completa.                                                                                                                                   |
| DET-09 | Selectores de estado/etapa con valores del dominio TrackFlow y etiquetas españolas.                                                                                                                             |
| DET-10 | `PATCH /records/{id}` envía solo el campo modificado (`status` y/o `stage`) como `RecordPatch`.                                                                                                                 |
| DET-11 | Durante la actualización ambos selectores se deshabilitan con indicador de carga. No se permite iniciar otra PATCH hasta que la anterior finalice.                                                              |
| DET-12 | PATCH exitosa (200): mensaje de éxito y nuevo valor reflejado en badges y selectores.                                                                                                                           |
| DET-13 | PATCH falla: mensaje de error, selectores recuperan valor anterior y se habilitan, con opción de reintentar. Ante error ambiguo (timeout, 5xx), se ejecuta `GET /records/{id}` para reconciliar el estado real. |
| DET-14 | GET inicial falla (HTTP error, 404, parser inválido): estado de candidatura no encontrada con acción de volver al listado.                                                                                      |
| DET-15 | «Editar candidatura» visible y deshabilitado con indicación accesible de disponibilidad futura.                                                                                                                 |
| DET-16 | «Notas internas»: bloque visual preparado sin operaciones de lectura/escritura.                                                                                                                                 |
| DET-17 | Vista responsive, temas claro/oscuro/sistema, badges semánticos reutilizados.                                                                                                                                   |
| DET-18 | Accesibilidad: landmarks, encabezados jerárquicos, labels visibles, `aria-busy` durante carga, teclado completo, contraste WCAG 2.2 AA.                                                                         |

## 3. Criterios de aceptación

| ID    | Verificación                                                                                         | Requisitos          |
| ----- | ---------------------------------------------------------------------------------------------------- | ------------------- |
| AC-01 | `/candidates/[id]` carga con GET + parser. Todos los campos visibles.                                | DET-01, DET-02      |
| AC-02 | Campos opcionales/nulos sin errores; enlaces inválidos como «No indicado».                           | DET-03, DET-04      |
| AC-03 | Breadcrumbs y retorno usan `returnTo` validado; sin él, vuelven a `/`.                               | DET-05, DET-06      |
| AC-04 | «Ver detalle» navega a `/candidates/[id]?returnTo=/?...` con estado de exploración.                  | DET-07, DET-08      |
| AC-05 | Selectores con etiquetas españolas; PATCH envía solo el campo modificado.                            | DET-09, DET-10      |
| AC-06 | PATCH: carga (selectores deshabilitados), éxito (valor reflejado), error (recuperación + reintento). | DET-11 – DET-13     |
| AC-07 | Error ambiguo de PATCH dispara GET de reconciliación.                                                | DET-13              |
| AC-08 | Candidatura no encontrada muestra estado dedicado con acción de retorno.                             | DET-14              |
| AC-09 | Placeholders «Editar candidatura» y «Notas internas» presentes.                                      | DET-15, DET-16      |
| AC-10 | Responsive, temas, badges, sin overflow.                                                             | DET-17              |
| AC-11 | Pasan typecheck, lint, build y pruebas.                                                              | DET-18 y anteriores |

## 4. Contrato API (hechos observados)

- `GET /records/{id}`: sin esquema OpenAPI para 200. La respuesta observada coincide con `RecordOut`; se valida con `parseObservedRecordDetail` (existente en `types/api.ts`).
- `PATCH /records/{id}`: body con `status` y/o `stage` como string. Sin `enum` en OpenAPI; los valores válidos los define el dominio TrackFlow.
- `RecordPatch` (existente): `status?: RecordStatus`, `stage?: RecordStage`.
- `id` como `number | string` en TypeScript; usar `encodeURIComponent(String(id))` en la URL.
- PATCH no probado contra API real. Tests con mock fetch; primera llamada real en entorno controlado.

## 5. Riesgos, resultados y traspaso a 006

- Verificado: 17/17 tests, TypeScript, ESLint, build y `git diff --check` pasan. El build conserva el aviso no bloqueante de Next.js por múltiples lockfiles.
- Ajustes confirmados: cabecera de `/candidates/[id]` con «Detalle de candidatura» y badges de etapa con los tonos semánticos del listado.
- Aprobación visual general manual confirmada por el usuario; no equivale a comprobaciones individuales.
- Para `006-integration-and-validation` quedan pendientes, sin resultados atribuidos: exclusión de PATCH concurrentes; revisión responsive por viewports definidos; accesibilidad (teclado/foco, etiquetas/ARIA y contraste medido).

1. PATCH real no probado: si la API rechaza body parcial, adaptar envío.
2. Sin 404 declarado en OpenAPI: `response.ok` falso → error genérico que cubre 404.
3. Sin sincronización entre pestañas: fuera de alcance, aceptable para MVP.
4. `notes_count` informativo: no se sincroniza tras PATCH; se actualiza al recargar.
