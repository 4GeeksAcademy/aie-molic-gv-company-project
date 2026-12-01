# TASKS 003-candidate-detail — Detalle de candidatura

- **Estado:** implementación y checks técnicos completados; aprobación visual manual general confirmada por el usuario. Las comprobaciones específicas pendientes se traspasan a `006-integration-and-validation`.
- **Especificación:** [spec.md](spec.md) | **Plan técnico:** [plan.md](plan.md)
- **Base:** `001-foundation` y `002-candidate-explorer` implementados y aprobados.

## Checklist de tareas

| #       | Tarea                                                                                                                                                                                    | Depende de      | AC                  |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------------------- |
| DET-T01 | [x] Crear ruta dinámica `/candidates/[id]/page.tsx` (Server Component + Suspense), `loading.tsx` opcional, esqueleto de `candidate-detail.tsx`                                           | —               | AC-01               |
| DET-T02 | [x] Implementar `detail-record.ts` con `fetchRecord(id, signal)` → `GET /records/{id}` + parser. Tests GET: ID codificado, señal, 404 y payload inválido                                 | DET-T01         | AC-01, AC-02        |
| DET-T03 | [x] Crear componentes de información y enlaces, presentar campos y enlaces seguros                                                                                                       | DET-T02         | AC-02               |
| DET-T04 | [x] Breadcrumbs, retorno validado y navegación cliente                                                                                                                                   | DET-T03         | AC-03, AC-04        |
| DET-T05 | [x] Activar «Ver detalle» preservando filtros, búsqueda y página                                                                                                                         | DET-T04         | AC-04               |
| DET-T06 | [x] PATCH de campo único, selectores bloqueados, feedback y reconciliación GET. Tests de payload status/stage, rechazo mult campo, error HTTP y GET posterior a fallo ambiguo            | DET-T03         | AC-05, AC-06, AC-07 |
| DET-T07 | [x] Placeholders de edición y notas internas                                                                                                                                             | DET-T06         | AC-09               |
| DET-T08 | [x] Suite automatizada: 17/17 tests pasan; returnTo normalizado conserva filtros/página                                                                                                  | DET-T02–DET-T07 | AC-01–AC-09, AC-11  |
| DET-T09 | [x] TypeScript, ESLint, build y `git diff --check` pasan; aprobación visual general del usuario registrada. Concurrencia, responsive granular y accesibilidad quedan pendientes para 006 | DET-T08         | AC-10, AC-11        |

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
- **Traspaso a `006-integration-and-validation` (pendiente, no verificado):** bloqueo de actualizaciones concurrentes; revisión responsive por viewports acordados; comprobaciones de accesibilidad (teclado/foco, etiquetas/ARIA y contraste medido). La aprobación visual general no acredita estas comprobaciones granulares.
- **Resultado técnico:** última ejecución, 17/17 tests, TypeScript, ESLint, build y `git diff --check` pasaron. El build muestra el aviso no bloqueante existente por múltiples lockfiles.
- **Actualización 006 (2026-12-01):** suite integrada 25/25, TypeScript, ESLint, build y diff check pasaron; GET real de detalle HTTP 200 y escrituras solo mock. Concurrencia visual, responsive granular y accesibilidad continúan pendientes; no se marcan DET-T09 ni los traspasos manuales como verificados por este resultado.
