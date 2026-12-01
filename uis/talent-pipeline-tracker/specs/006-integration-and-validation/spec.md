# SPEC 006 — Integración y validación

- **Estado:** propuesta para aprobación; solo documentación SDD, sin ejecutar validaciones ni modificar código.
- **Aplicación:** `uis/talent-pipeline-tracker/`.
- **Dependencias:** `001-foundation`–`005-candidate-notes`; requisitos del hito en [`REQUIREMENTS.md`](../../docs/REQUIREMENTS.md), contrato en [`API-REFERENCE.md`](../../docs/API-REFERENCE.md), diseño en [`DESIGN.md`](../../docs/DESIGN.md).

## Objetivo y alcance

Contrastar el tracker integrado con los requisitos originales del Hito 3 y preparar su entrega final. Registrar evidencia, fallos y límites reales; no añadir funcionalidades ni declarar superados controles sin verificarlos.

## Requisitos

- Trazar los requisitos funcionales RF-01–RF-13 y los criterios de evaluación del hito de REQUIREMENTS.md hacia UI, flujos y evidencia.
- Revisar pendientes de SPEC 001–005 e integrar listado/búsqueda/filtros/paginación, detalle/PATCH, alta/POST, edición/PUT y notas/POST-DELETE, incluyendo navegación, retorno de contexto, errores, estados asíncronos y concurrencia.
- Contrastar cinco métodos HTTP usados por el producto (GET, POST, PUT, PATCH, DELETE), endpoints, cuerpos y respuestas con API-REFERENCE/OpenAPI. GET puede consultar la API desplegada en modo lectura; pruebas de escrituras serán con mocks y no mutarán datos reales.
- Verificar visual y funcionalmente responsive, accesibilidad, modo claro/oscuro/sistema, navegación, formularios y flujos integrales. Medir o documentar los checks definidos en 001–005; aprobaciones visuales anteriores no sustituyen evidencia específica no reportada.
- Revisar estructura, tipos, configuración, código innecesario, `.env.local` ignorado y `.env.example` disponible sin secretos.
- Ejecutar suite completa, `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check`; anotar resultado y limitaciones.
- Preparar `README.md` en inglés y `README.es.md` en español con descripción, funcionalidades, stack, arquitectura, instalación/configuración, API y pruebas. Actualizar Memory Bank y documentos SDD 001–006 conforme a evidencia.

## Criterios de aceptación

- **AC-01:** Matriz de trazabilidad cubre RF-01–RF-13 y criterios de evaluación de REQUIREMENTS.md, con evidencia o estado explícito pendiente/bloqueado.
- **AC-02:** Flujos de las SPEC 002–005 se comprueban integrados, con navegación/contexto, estados asíncronos, concurrencia y errores; no se inventa comportamiento contractual.
- **AC-03:** Métodos/endpoints GET, POST, PUT, PATCH y DELETE se contrastan con contrato; lecturas reales, si se realizan, son GET; toda escritura de prueba usa mocks.
- **AC-04:** Se registran con evidencia las comprobaciones responsive, accesibilidad, temas claro/oscuro/sistema, `.env.local`/`.env.example`, tipos y organización, sin atribuir resultados no observados.
- **AC-05:** Suite, TypeScript, ESLint, build y `git diff --check` se ejecutan y sus resultados quedan documentados; sin dependencias nuevas ni cambios fuera del proyecto.
- **AC-06:** README inglés/español y Memory Bank reflejan únicamente capacidades, configuración, pruebas, limitaciones y resultados verificados.

## Fuera de alcance

Nuevas funcionalidades, refactorizaciones no necesarias para corregir un defecto de aceptación, cambios backend/contratos, dependencias nuevas, escrituras reales, cambios a otros proyectos del monorepo y commits sin autorización.
