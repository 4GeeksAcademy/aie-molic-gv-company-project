# TASKS 005 — Notas de candidatura

- **Estado:** propuesta; pendiente de aprobación antes de implementar.
- **Referencias:** [SPEC](spec.md) · [PLAN](plan.md).

## Checklist

1. [ ] Revisar contrato/types/parser existente y acordar integración de la sección funcional en detalle; registrar límites de respuesta observada. **Depende de:** aprobación de 005. **AC:** 01, 05.
2. [ ] Implementar carga GET, estados loading/vacío/error/reintento y listado exclusivo en detalle, mostrando solo contenido y fecha disponibles. **Depende de:** 1. **AC:** 01, 05, 07.
3. [ ] Implementar formulario POST con validación no vacío/no whitespace, prevención de duplicados, feedback y conservación del texto ante fallo. **Depende de:** 2. **AC:** 02.
4. [ ] Implementar DELETE individual con confirmación accesible, prevención de duplicados y actualización del listado. **Depende de:** 2. **AC:** 03.
5. [ ] Implementar reconciliación GET ante resultados ambiguos de POST/DELETE sin reintentar escrituras; cubrir GET/POST/DELETE y errores con fetch mocks. **Depende de:** 3–4. **AC:** 04, 06.
6. [ ] Ejecutar suite, TypeScript, ESLint, build y `git diff --check`; verificar UI con evidencia disponible y registrar validaciones globales pendientes para 006. **Depende de:** 1–5. **AC:** 06, 07.
