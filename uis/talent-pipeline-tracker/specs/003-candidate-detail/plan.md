# PLAN 003-candidate-detail — Detalle de candidatura

- **Estado:** implementado y validado técnicamente; el usuario aprobó el resultado visual. Las comprobaciones específicas no verificadas se traspasan a `006-integration-and-validation`.
- **Especificaciones:** [spec.md](spec.md), [spec 002](../002-candidate-explorer/spec.md).
- **Tareas:** [tasks.md](tasks.md).
- **Base:** `001-foundation` y `002-candidate-explorer` implementados y aprobados.

## 1. Arquitectura

La vista de detalle se implementa sobre la ruta dinámica `/candidates/[id]` de Next.js App Router. Un Server Component mínimo con Suspense renderiza el Client Component `CandidateDetail`, que recibe el `id` del path y gestiona la obtención (GET), actualización (PATCH), estados asíncronos, navegación y placeholders.

### Árbol de dependencias

```text
app/candidates/[id]/page.tsx    ← Server Component + Suspense
  └── candidate-detail.tsx      ← Client Component principal
        ├── candidate-detail-info.tsx          → campos personales/profesionales
        ├── candidate-detail-links.tsx         → validación de enlaces
        ├── candidate-detail-status-stage.tsx  → selectores + PATCH
        ├── lib/candidates/detail-record.ts    → GET /records/{id}
        ├── lib/candidates/update-record.ts    → PATCH /records/{id}
        └── lib/candidates/explorer-query.ts   → buildExplorerReturnTo / validateExplorerReturnTo
```

### Archivos a crear

| Archivo                                                   | Propósito                                                                     |
| --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `app/candidates/[id]/page.tsx`                            | Server Component + Suspense                                                   |
| `app/candidates/[id]/loading.tsx` (opcional)              | UI de carga inmediata (Suspense boundary)                                     |
| `lib/candidates/detail-record.ts`                         | `fetchRecord(id, signal)` → `GET /records/{id}` + `parseObservedRecordDetail` |
| `lib/candidates/update-record.ts`                         | `updateRecord(id, data, signal)` → `PATCH /records/{id}` con `RecordPatch`    |
| `components/candidates/candidate-detail.tsx`              | Componente principal: carga, renderizado, estados, placeholders               |
| `components/candidates/candidate-detail-info.tsx`         | Bloques de información personal y profesional                                 |
| `components/candidates/candidate-detail-links.tsx`        | Validación y renderizado de enlaces externos                                  |
| `components/candidates/candidate-detail-status-stage.tsx` | Selectores + lógica de actualización                                          |

### Archivos a modificar

| Archivo                                        | Cambio                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------ |
| `components/candidates/candidate-list.tsx`     | Activar botón «Ver detalle» → navega a `/candidates/[id]?returnTo=/?...` |
| `components/candidates/candidate-explorer.tsx` | Posible ajuste menor para pasar navegación al listado                    |

## 2. Decisiones técnicas

### Ruta dinámica

`page.tsx` es Server Component que recibe `params` y lo pasa a `CandidateDetail` envuelto en `<Suspense>`. `loading.tsx` muestra un estado de carga inmediato.

### Obtención de datos

`fetchRecord(id, signal)` usa `request<RecordOut>('GET', 'records/' + id)` y valida con `parseObservedRecordDetail`. Aborta la petición si el componente se desmonta o se inicia un nuevo GET (secuencia protegida con contador monotónico).

### Actualización de estado/etapa

`updateRecord(id, data, signal)` usa `request<RecordOut>('PATCH', 'records/' + id, { body: data })`.

**Concurrencia simplificada**: solo se permite una actualización en curso. Ambos selectores se deshabilitan durante la petición. No se usa `AbortController` para cancelar escrituras porque una cancelación no garantiza que el servidor no haya aplicado el cambio. En su lugar:

- El estado `isUpdating` bloquea ambos selectores hasta que la PATCH finalice (éxito o error).
- Si la PATCH falla de forma ambigua (timeout, 5xx sin cuerpo), se ejecuta `fetchRecord` para reconciliar el estado real del servidor, actualizando los selectores con el valor devuelto.

### Retorno (`returnTo`)

El explorador construye: `?returnTo=${encodeURIComponent('/?' + searchParams.toString())}` usando `buildExplorerReturnTo`. Ejemplo: `/candidates/42?returnTo=%2F%3Fsearch%3Ddev%26status%3Dreceived%26page%3D2`.

El detalle lee `searchParams.returnTo` y lo valida con `validateExplorerReturnTo`. Si es inválido o ausente, la navegación de retorno va a `/`.

### Estados asíncronos

| Estado              | Comportamiento                                                     |
| ------------------- | ------------------------------------------------------------------ |
| Carga inicial       | `<Loading aria-busy="true">` + «Cargando candidatura…»             |
| Error HTTP/red      | `<Feedback type="error">` + botón «Reintentar»                     |
| 404 / no encontrada | `<EmptyState>` + título + botón «Volver al listado»                |
| Parser inválido     | Mismo tratamiento que error                                        |
| PATCH en curso      | Ambos `<select>` deshabilitados; indicador visual de carga         |
| PATCH éxito         | Badges y selectores actualizados; mensaje de éxito transitorio     |
| PATCH error         | Selectores recuperan valor anterior; mensaje de error + reintentar |
| PATCH error ambiguo | Igual que error, pero además se ejecuta GET de reconciliación      |

### Responsive y temas

Layout responsive (columnas simples en móvil, grid en escritorio). Reutiliza temas claro/oscuro/sistema, badges semánticos y componentes UI existentes sin cambios.

### Pruebas (mock fetch)

- `fetchRecord`: válido, 404, error HTTP, error de red, parser inválido.
- `updateRecord`: 200, error HTTP, error ambiguo con reconciliación vía GET.
- Navegación: construcción de `returnTo` desde el listado; validación en el detalle.
- Coherencia listado↔detalle.
- Sin llamadas reales a la API.

## 3. Estrategia de validación

1. **Por tarea**: cada módulo (`detail-record.ts`, `update-record.ts`, cada componente) se prueba unitariamente con mock fetch.
2. **Integración**: navegación listado → detalle → retorno con `returnTo`.
3. **Final**: `npx tsc --noEmit`, `npm run lint`, `npm run build`, verificación responsive y temas.

## 4. Resultado de implementación y traspaso

- La cabecera de `/candidates/[id]` muestra «Detalle de candidatura» y los badges de etapa usan los tonos semánticos del listado.
- Última validación: 17/17 tests, `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check` pasaron. El build mantiene el aviso existente de múltiples lockfiles.
- Aprobación visual general confirmada por el usuario. Para `006-integration-and-validation` quedan pendientes las pruebas de concurrencia, responsive por viewport y accesibilidad con teclado/foco, etiquetas/ARIA y contraste medido.

## 5. Referencias

- [REQUIREMENTS](../../docs/REQUIREMENTS.md), [API-REFERENCE](../../docs/API-REFERENCE.md), [DESIGN](../../docs/DESIGN.md)
- [SPEC 001](../001-foundation/spec.md), [SPEC 002](../002-candidate-explorer/spec.md)
