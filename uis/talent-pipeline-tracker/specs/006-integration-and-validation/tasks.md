# TASKS 006 — Integración y validación

- **Estado:** propuesta; todas las tareas pendientes. No ejecutar hasta aprobación de SPEC/PLAN/TASKS.
- **Referencias:** [SPEC](spec.md) · [PLAN](plan.md) · [REQUIREMENTS](../../docs/REQUIREMENTS.md).

## Checklist

1. [ ] Confirmar alcance, estado inicial y trazabilidad RF-01–RF-13/criterios del hito; recopilar pendientes explícitos de TASKS 001–005, incluidas comprobaciones manuales individuales reservadas a 006. **AC:** 01, 04.
2. [ ] Revisar implementación, contratos, tipos, configuración y tests; mapear listado, búsqueda/filtros/paginación, detalle/PATCH, alta/POST, edición/PUT y notas/GET-POST-DELETE a las SPEC 002–005. **AC:** 01–03.
3. [ ] Verificar integración de flujos y navegación/contexto: cambios de estado/etapa, formularios, notas, retornos, errores, cargas, vacíos, reintentos permitidos, doble envío, concurrencia y resultados asíncronos obsoletos. **AC:** 02.
4. [ ] Contrastar endpoints, cinco métodos HTTP, query, payloads y respuestas contra API-REFERENCE/OpenAPI; usar solo GET si se consulta API real y mocks para todas las pruebas de escritura. Registrar límites de respuestas observadas. **AC:** 03.
5. [ ] Recorrer UI en viewports representativos documentados; comprobar tema claro, oscuro y sistema; teclado/foco, navegación móvil, contraste/semántica y accesibilidad según DESIGN y pendientes 001–005. Registrar cada resultado y evidencia sin asumir cobertura. **AC:** 04.
6. [ ] Revisar `.env.example`, `.env.local` ignorado, ausencia de secretos, tipos y organización/código innecesario; no instalar dependencias ni hacer refactorizaciones no requeridas. **AC:** 04, 05.
7. [ ] Ejecutar suite completa, `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check`; documentar resultados, warnings y bloqueos. **AC:** 05.
8. [ ] Corregir solo defectos comprobados y mínimos dentro del alcance aprobado; repetir controles afectados y enlazar evidencia. Detenerse y solicitar autorización ante ampliación de alcance o refactor necesario. **AC:** 01–05.
9. [ ] Actualizar README.md en inglés y README.es.md en español con instalación/configuración, API, funciones, stack, arquitectura y validación efectivamente realizada. **AC:** 06.
10. [ ] Actualizar Memory Bank y estados/checklists de SDD 001–006 con resultados verificables, límites y pendientes; presentar resumen final para aprobación, sin commit. **AC:** 01–06.

## Registro de evidencia (completar durante la fase aprobada)

- **Trazabilidad RF/criterios:** pendiente.
- **Flujos/API y política GET-only / escrituras mock:** pendiente.
- **Viewports, temas y accesibilidad:** pendiente.
- **Entorno, tipos y calidad:** pendiente.
- **Tests, TypeScript, ESLint, build, diff check:** pendiente.
- **READMEs, Memory Bank y cierre SDD:** pendiente.
- **Limitaciones/pendientes:** pendiente.
