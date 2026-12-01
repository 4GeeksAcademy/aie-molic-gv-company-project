# TASKS 003-candidate-detail — Detalle de candidatura

- **Estado:** propuesta para revisión.
- **Especificación:** [spec.md](spec.md) | **Plan técnico:** [plan.md](plan.md)
- **Base:** `001-foundation` y `002-candidate-explorer` implementados y aprobados.

## Checklist de tareas

| #       | Tarea                                                                                                                                                                                                                                                                         | Depende de      | AC                  |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------------------- |
| DET-T01 | Crear ruta dinámica `/candidates/[id]/page.tsx` (Server Component + Suspense), `loading.tsx` opcional, esqueleto de `candidate-detail.tsx`                                                                                                                                    | —               | AC-01               |
| DET-T02 | Implementar `detail-record.ts` con `fetchRecord(id, signal)` → `GET /records/{id}` + `parseObservedRecordDetail`. Tests con mock: válido, 404, error HTTP, error red, parser inválido                                                                                         | DET-T01         | AC-01, AC-02        |
| DET-T03 | Crear `candidate-detail-info.tsx` y `candidate-detail-links.tsx`. Renderizar todos los campos de `RecordOut`. Enlaces inválidos/nulos como «No indicado». Organización por bloques según DESIGN                                                                               | DET-T02         | AC-02               |
| DET-T04 | Breadcrumbs («Candidaturas» / «Detalle»), retorno con `returnTo` validado, navegación listado↔detalle con `next/navigation`                                                                                                                                                   | DET-T03         | AC-03, AC-04        |
| DET-T05 | Activar botón «Ver detalle» en `candidate-list.tsx`: navega a `/candidates/[id]?returnTo=/?...` usando `buildExplorerReturnTo`                                                                                                                                                | DET-T04         | AC-04               |
| DET-T06 | Crear `update-record.ts` (PATCH) y `candidate-detail-status-stage.tsx`. Selectores con etiquetas españolas, deshabilitados durante actualización. PATCH exitosa → nuevo valor; error → recuperar anterior + reintentar; error ambiguo → GET de reconciliación. Tests con mock | DET-T03         | AC-05, AC-06, AC-07 |
| DET-T07 | Placeholders: botón «Editar candidatura» deshabilitado, sección «Notas internas» sin funcionalidad                                                                                                                                                                            | DET-T06         | AC-09               |
| DET-T08 | Pruebas automatizadas: get detail, PATCH estados, reconciliación, navegación retorno, coherencia listado↔detalle, estados asíncronos. Cero llamadas API reales                                                                                                                | DET-T02–DET-T07 | AC-01–AC-09, AC-11  |
| DET-T09 | Validación final: `npx tsc --noEmit`, `npm run lint`, `npm run build`. Verificar responsive y temas visualmente                                                                                                                                                               | DET-T08         | AC-10, AC-11        |

## Orden y dependencias

```text
DET-T01 → DET-T02 → DET-T03 → DET-T04 → DET-T05
                           └─→ DET-T06 → DET-T07 → DET-T08 → DET-T09
```

## Notas de integración

- **Fetch mock**: las pruebas de `detail-record.ts` y `update-record.ts` deben mockear `globalThis.fetch`. Sin llamadas reales a la API.
- **Navegación mock**: pruebas de retorno requieren mockear `useRouter` / `useSearchParams` de `next/navigation`.
- **Tipos reutilizados** (sin cambios): `RecordOut`, `RecordPatch`, `parseObservedRecordDetail`, `RECORD_STATUSES`, `RECORD_STAGES`, `buildExplorerReturnTo`, `validateExplorerReturnTo`.
- **No-regresión**: el explorador (`002`) debe seguir funcionando tras modificar `candidate-list.tsx`. Componentes UI compartidos no se modifican. Sin nuevas dependencias.
