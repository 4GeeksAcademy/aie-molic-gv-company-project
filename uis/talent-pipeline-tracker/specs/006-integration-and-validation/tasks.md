# TASKS 006 — Integración y validación

- **Estado:** documentación y checks automatizados cerrados; cumplimiento integral del hito parcialmente verificado. Quedan recorridos UI manuales y criterios de accesibilidad sin evidencia.
- **Referencias:** [SPEC](spec.md) · [PLAN](plan.md) · [REQUIREMENTS](../../docs/REQUIREMENTS.md).

## Checklist

1. [x] Confirmar alcance, estado inicial y trazabilidad RF-01–RF-13/criterios del hito; recopilar pendientes explícitos de TASKS 001–005. **AC:** 01, 04. — REQUIREMENTS.md revisado; se conservaron pendientes manuales de 001, 002 y 003; 004–005 solo con evidencia ya registrada.
2. [x] Revisar implementación, contratos, tipos, configuración y tests; mapear listado, búsqueda/filtros/paginación, detalle/PATCH, alta/POST, edición/PUT y notas/GET-POST-DELETE a SPEC 002–005. **AC:** 01–03. — Inventario de rutas/helpers/tests y contrato API-REFERENCE/OpenAPI revisado.
3. [ ] Verificar integración de flujos y navegación/contexto: cambios de estado/etapa, formularios, notas, retornos, errores, cargas, vacíos, reintentos, doble envío, concurrencia y resultados asíncronos obsoletos. **AC:** 02. — Cobertura unitaria confirmada por tests; no se hizo recorrido manual de UI/end-to-end, pendiente.
4. [x] Contrastar endpoints y cinco métodos HTTP; GET real solo lectura y mocks en pruebas de escritura. **AC:** 03. — GET list/detail/notes devolvieron HTTP 200. Tests existentes verifican POST, PUT, PATCH, DELETE con fetch mock; ninguna escritura real. Respuestas de lista/notas parcialmente observadas, no garantías OpenAPI.
5. [ ] Recorrer UI por viewports, temas, teclado/foco, contraste/semántica y accesibilidad; registrar evidencia. **AC:** 04. — Pendiente: no se ejecutó navegador/lector ni medición de contraste; aprobaciones visuales anteriores se mantienen como evidencia previa, no sustituyen este recorrido.
6. [x] Revisar `.env.example`, `.env.local`, archivos versionados y señales de secretos; revisar tipos/organización. **AC:** 04, 05. — `.env.example` versionado con URL pública esperada; `git check-ignore -v .env.local` confirma ignorado; barrido acotado de asignaciones comunes secret/password/token no encontró coincidencias. No es una auditoría exhaustiva de secretos.
7. [x] Ejecutar suite, TypeScript, ESLint, build y `git diff --check`. **AC:** 05. — 25/25 tests, `npx tsc --noEmit`, `npm run lint`, `npm run build` y diff check pasaron. Build advierte sobre múltiples lockfiles y raíz inferida.
8. [x] Corregir defectos comprobados mínimos dentro del alcance. **AC:** 01–05. — No se detectaron defectos automatizados que justificaran corrección; no se modificó código.
9. [x] Actualizar README inglés/español con instalación/configuración, API, funciones, stack, arquitectura y validación real. **AC:** 06. — `README.md` y `README.es.md` describen setup, API, checks y enlace a evidencia/pedientes.
10. [x] Actualizar Memory Bank y estados/checklists SDD 001–006 con evidencia, límites y pendientes; presentar resumen sin commit. **AC:** 01–06. — Memory Bank actualizado; 001–005 conservan sus estados y checks granulares abiertos; 006 registra ejecución parcial y pendientes manuales. Sin commit/push.

## Registro de evidencia (completar durante la fase aprobada)

### Criterios originales de evaluación del Hito 3

La matriz original está en [`REQUIREMENTS.md` §9](../../docs/REQUIREMENTS.md). Se conserva el alcance original, sin sumar criterios visuales como si fueran rúbrica del briefing.

| Criterio original                                                  | Requisitos   | Cierre/evidencia disponible                                                                                                                                 |
| ------------------------------------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ver candidaturas con nombre, puesto, estado y etapa; mostrar todas | RF-01, RF-11 | Implementado según inventario de UI/tipos y SDD 002; tests y GET list HTTP 200. Recorrido integrado/manual pendiente.                                       |
| Filtrar por estado y etapa                                         | RF-02        | Implementado según explorer y tests de query; prueba manual UI integrada pendiente.                                                                         |
| Buscar por nombre o email sin recarga                              | RF-03        | Implementado según explorer/query; tests existentes; comportamiento contractual de búsqueda parcial/case sensitivity no definido por API. Manual pendiente. |
| Abrir detalle y cambiar estado/etapa                               | RF-04, RF-05 | Rutas/helpers y tests mock de GET/PATCH existentes; GET detalle HTTP 200. PATCH real prohibido; flujo integrado manual pendiente.                           |
| Añadir y eliminar notas                                            | RF-06, RF-07 | Helpers/tests mock existentes para POST/DELETE; GET notas HTTP 200. Ninguna escritura real; prueba integrada manual pendiente.                              |
| Registrar candidaturas de otros canales                            | RF-08, RF-12 | Formulario/POST mock y tests registrados en SDD 004. Alta real no probada en esta fase.                                                                     |
| Corregir datos de candidaturas                                     | RF-09        | Edición/PUT mock y tests registrados en SDD 004. PUT real no probado en esta fase.                                                                          |
| Mostrar etiquetas localizadas, nunca códigos crudos                | RF-11        | Mapeo/types/UI revisados; sin auditoría visual manual exhaustiva de todos los estados/etapas.                                                               |
| Notas solo dentro del detalle                                      | RF-10        | Arquitectura de componente/detail y list sin notas, además de tests unitarios existentes; inspección UI completa pendiente.                                 |
| Estados de carga, éxito, error y ausencia de resultados            | RF-13        | Estados y pruebas unitarias documentados en SPEC 002–005; no se recorrieron manualmente todos los flujos end-to-end.                                        |

**Resultado:** la trazabilidad de alcance está completa; la demostración funcional es parcial: automatización y lecturas GET verificadas, pero no sustituye validación integrada de UI ni operaciones de escritura reales (que no se autorizan). Los criterios ajenos al briefing, como viewport específico, medición WCAG o comparación Stitch, permanecen como QA complementario pendiente según DESIGN/SDD.

- **Trazabilidad RF/criterios:** REQUIREMENTS.md RF-01–RF-13 y tabla de evaluación revisadas; GET/list/detail/notes, pruebas de escritura mock y checks automatizados cubren evidencia parcial. Integración UI manual pendiente.
- **Flujos/API y política GET-only / escrituras mock:** GET `/records?page=1&limit=1`, GET detalle y GET notas: HTTP 200. Tests mock cubren POST, PUT, PATCH, DELETE; ninguna escritura API real.
- **Viewports, temas y accesibilidad:** pendientes de verificación manual específica (incluidos viewports 320/375/768/1024/1280/1440, sistema/FOUC, teclado/foco, contraste y lector).
- **Entorno, tipos y calidad:** `.env.example` correcto/versionado; `.env.local` ignorado; barrido textual limitado sin coincidencias; TypeScript/lint sin errores.
- **Tests, TypeScript, ESLint, build, diff check:** 25/25; tsc OK; lint OK; build OK con warning de lockfiles; diff check repetido al final después de editar documentación.
- **READMEs, Memory Bank y cierre SDD:** README bilingüe y Memory Bank actualizados; evidencias anotadas en 006; 001–005 mantienen estados previos y pendientes específicos.
- **Limitaciones/pendientes:** falta prueba manual visual/accesibilidad/integración end-to-end; lecturas reales no prueban escritura; revisión de secretos acotada. Los criterios originales tienen trazabilidad completa, pero parte de su evidencia funcional sigue siendo indirecta o unitaria.
