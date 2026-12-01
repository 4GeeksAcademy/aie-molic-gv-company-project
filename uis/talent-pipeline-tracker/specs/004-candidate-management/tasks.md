# TASKS 004 — Gestión de candidaturas

- **Estado:** propuesta; pendiente de aprobación antes de implementar.
- **Referencias:** [SPEC](spec.md) · [PLAN](plan.md).

## Checklist

1. [ ] Preparar rutas de alta y edición y conectar navegación desde listado, sidebar y detalle; definir/cumplir retornos contextuales. **Depende de:** aprobación de 004. **AC:** 01, 07.
2. [ ] Implementar lectura/precarga para edición y formulario compartido con campos completos de `RecordCreate`, validación de contrato y preservación de valores. **Depende de:** 1. **AC:** 02, 03.
3. [ ] Implementar POST de alta y PUT completo de edición, feedback de carga/éxito/error, bloqueo de doble envío y retención de datos al fallar; navegación cliente tras éxito. **Depende de:** 2. **AC:** 04, 05, 06, 07.
4. [ ] Añadir tests fetch mock para POST/PUT, validación y retornos; verificar tema, responsive y accesibilidad de la UI según el nivel de evidencia disponible. **Depende de:** 1–3. **AC:** 08, 09.
5. [ ] Ejecutar y registrar tests, TypeScript, ESLint, build y `git diff --check`; revisar visualmente y actualizar estados de este checklist. **Depende de:** 4. **AC:** 08, 09.
