# TASKS 004 — Gestión de candidaturas

- **Estado:** implementación y verificaciones técnicas completadas; formularios de alta y edición validados manualmente y aprobados por el desarrollador (2026-12-01).
- **Referencias:** [SPEC](spec.md) · [PLAN](plan.md).

## Checklist

1. [x] Preparar rutas de alta y edición y conectar navegación desde listado, sidebar y detalle; definir/cumplir retornos contextuales. **Depende de:** aprobación de 004. **AC:** 01, 07.
2. [x] Implementar lectura/precarga para edición y formulario compartido con campos completos de `RecordCreate`, validación de contrato y preservación de valores. `experience_years` es entero y campo vacío no se convierte a cero. **Depende de:** 1. **AC:** 02, 03.
3. [x] Implementar POST de alta y PUT completo de edición, feedback, bloqueo de doble envío, retención de datos al fallar y navegación cliente tras éxito. POST ambiguo no se reintenta automáticamente para evitar duplicados; PUT conserva valores originales y excluye `status`/`stage`. **Depende de:** 2. **AC:** 04–07.
4. [x] Añadir tests fetch mock para POST/PUT y validación; el desarrollador validó manualmente los formularios de alta y edición y aprobó el resultado. **Depende de:** 1–3. **AC:** 08, 09.
5. [x] Ejecutar tests (21 pasaron), TypeScript, ESLint, build y `git diff --check`; validaciones de integración/globales que correspondan se registrarán en `006-integration-and-validation`. **Depende de:** 4. **AC:** 08, 09.

## Decisiones y evidencia

- Tests de API usan `globalThis.fetch` mockeado; ningún test realiza escrituras reales.
- `npm run build` completó correctamente; Next.js mostró advertencia de raíz inferida por múltiples lockfiles.
- Aprobación manual confirmada únicamente para los formularios de alta y edición. No se atribuyen al desarrollador verificaciones específicas de temas, responsive, teclado ni lector de pantalla; cualquier validación global pendiente se tratará en 006.
- `005-candidate-notes` no se inició y permanece fuera de este alcance.
- **Actualización 006 (2026-12-01):** suite integrada 25/25, TypeScript, ESLint, build y diff check pasaron; las escrituras de alta/edición se mantuvieron en mocks. La validación manual ya declarada en 004 se conserva; no se infiere que se hayan probado POST/PUT contra API ni comprobaciones adicionales de tema, responsive o accesibilidad.
