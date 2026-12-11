# Requisitos — Talent Pipeline Tracker

- **Hito:** 3 — Talent Pipeline Tracker de 4Geeks para TrackFlow.
- **Estado:** análisis inicial aprobado; diseño visual pendiente antes de crear SPEC/PLAN/TASKS.
- **Contexto funcional:** [`CONTEXT-TALENT-PIPELINE.md`](./CONTEXT-TALENT-PIPELINE.md) y su traducción [`CONTEXT-TALENT-PIPELINE.es.md`](./CONTEXT-TALENT-PIPELINE.es.md).
- **Contrato externo:** [`API-REFERENCE.md`](./API-REFERENCE.md) y especificación OpenAPI consultada: [`api/openapi.json`](./api/openapi.json).

## 1. Problema y objetivo

People & Talent gestiona más de cien candidaturas para el puesto de **Executive Assistant / Asistente de Dirección** en la sede de Zaragoza en una hoja de cálculo compartida, con riesgo de sobrescritura y pérdida de notas. El backend del Talent Tracker está desplegado por 4Geeks. El objetivo del producto es proporcionar una interfaz interna para consultar y mantener candidaturas y notas a través de esa API, reduciendo la dependencia de Excel sin reinterpretar el contrato central.

El contexto empresarial general describe operaciones de TrackFlow en Zaragoza y Los Ángeles y una transformación digital que afecta a la operación diaria. Para este hito, el alcance es People & Talent; no se deben incorporar funciones logísticas de otros departamentos.

## 2. Usuarios y proceso

- **Usuaria solicitante/stakeholder:** Ana Whitfield, Head of Warehouse Operations en el contexto del hito; solicita resolver la gestión del proceso de selección. El equipo usuario concreto con permisos sobre People & Talent no está descrito.
- **Personas usuarias:** miembros que gestionan candidaturas y anotaciones de llamadas/entrevistas; roles, permisos y autenticación no están especificados.
- **Vacante activa:** Asistente de Dirección, TrackFlow, sede de Zaragoza.
- **Perfil indicado:** experiencia en asistencia ejecutiva, gestión de agenda y viajes, inglés profesional y dominio de herramientas ofimáticas.
- La aplicación debe mostrar **todas las candidaturas disponibles en la API**, como pide el enunciado. No se aplicará un filtro por vacante ni se asumirá que los registros corresponden únicamente a la vacante activa.
- La API no documenta asignación de vacante, ubicación, evaluación de perfil ni reglas de selección. Se conservará el texto original `position` recibido; no se traducirá ni se reescribirá en la UI.

## 3. Requisitos funcionales derivados del briefing

| ID    | Requisito                                                                                                                                                                                                                                                                    |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RF-01 | Mostrar todas las candidaturas disponibles en la API en una vista general con nombre, puesto, estado y etapa. No añadir restricciones por vacante no respaldadas por requisitos.                                                                                             |
| RF-02 | Filtrar candidatos por `status` y `stage`.                                                                                                                                                                                                                                   |
| RF-03 | Buscar por nombre completo o email, sin recargar la página. La API expone `search`; comportamiento exacto de búsqueda parcial/case sensitivity no está documentado.                                                                                                          |
| RF-04 | Abrir el detalle de un candidato.                                                                                                                                                                                                                                            |
| RF-05 | Actualizar exclusivamente `status` y/o `stage` mediante `PATCH` desde el detalle, con los valores definidos por el contexto TrackFlow.                                                                                                                                       |
| RF-06 | Añadir notas tras llamadas y entrevistas.                                                                                                                                                                                                                                    |
| RF-07 | Eliminar notas que ya no se necesitan.                                                                                                                                                                                                                                       |
| RF-08 | Registrar candidatos de otros canales mediante los campos aceptados por la API.                                                                                                                                                                                              |
| RF-09 | Editar una candidatura mediante `PUT`, enviando un body que respete el esquema documentado `RecordCreate`, incluidos todos sus campos requeridos. `PATCH` queda reservado exclusivamente a `status` y `stage`.                                                               |
| RF-10 | Las notas solo deben ser visibles dentro de la vista de detalle del candidato (criterio específico del contexto). La lista no debe exponer contenido de notas.                                                                                                               |
| RF-11 | Utilizar los valores de `status` y `stage` definidos en el contexto de TrackFlow y mostrar sus correspondientes etiquetas en español, nunca los identificadores crudos.                                                                                                      |
| RF-12 | El formulario de registro debe incluir todos los campos requeridos por `RecordCreate`.                                                                                                                                                                                       |
| RF-13 | Representar claramente estados de carga, éxito y error al interactuar con la API, además de ausencia de resultados cuando corresponda. Cada especificación con operaciones asíncronas definirá sus estados para cada flujo; los textos y recuperación se precisarán en ella. |

## 4. Dominio y contrato de datos

### Candidatura (`Record`)

Campos confirmados por OpenAPI:

- `id`: `string`.
- `full_name`: `string`, nombre completo.
- `email`: `string`, formato `email`.
- `phone`: `string`.
- `position`: `string`.
- `linkedin_url`: `string | null`.
- `cv_url`: `string | null`.
- `status`: `string` en respuesta (valores enumerados en el briefing; el esquema OpenAPI no impone enum).
- `stage`: `string` en respuesta (valores enumerados en el briefing; el esquema OpenAPI no impone enum).
- `experience_years`: `number`.
- `notes_count`: `integer`.
- `applied_at`, `updated_at`: `string` en el esquema; los ejemplos observados usan timestamps ISO 8601 UTC.

Campos requeridos para creación, según `RecordCreate`: `full_name`, `email`, `phone`, `position`, `experience_years`. `linkedin_url` y `cv_url` son opcionales/admiten `null`. No se documentan límites de longitud ni mínimos/máximos para años de experiencia.

`RecordOut` requiere todos los campos anteriores de salida, con `id`, estado/etapa y timestamps administrados por el backend.

### Nota (`Note`)

- `NoteCreate` contiene `content: string`, obligatorio con `minLength: 1`.
- Las respuestas observadas de notas incluyen `id`, `record_id`, `content`, `created_at`; el OpenAPI no define esquemas de respuesta tipados para estas operaciones.
- No se documentan longitud máxima, autor, edición de notas ni reglas de borrado adicionales.

### Estado y etapa

Valores de negocio declarados en el contexto del hito:

- `status`: `received` → Recibida; `in_progress` → En proceso; `selected` → Seleccionada; `discarded` → Descartada.
- `stage`: `pending` → Pendiente de revisión; `review` → En revisión; `personal_interview` → Entrevista personal; `technical_interview` → Entrevista técnica; `offer_presented` → Oferta presentada.

OpenAPI presenta ambos como `string`, sin `enum`; los valores permitidos proceden del briefing y no de validación explícita del esquema. Mantener las etiquetas traducidas únicamente en UI, conservando exactamente los valores originales recibidos/enviados por API. Esto incluye `position` y los demás campos de texto: no traducirlos, normalizarlos ni sustituirlos por valores derivados del contexto.

## 5. Requisitos técnicos confirmados y restricciones

- Aplicación existente en `uis/talent-pipeline-tracker/`, con Next.js App Router, React, TypeScript y Tailwind CSS, según la solicitud y los manifiestos presentes.
- Toda petición asíncrona debe usar `async`/`await`.
- No usar librerías externas de gestión de estado.
- No instalar dependencias, no modificar código fuente en esta fase y no tocar otros proyectos del monorepo.
- Integrar con la API REST central publicada en `https://playground.4geeks.com/tracker/api/v1`; no se ha confirmado backend propio ni adaptación de datos.
- No ejecutar operaciones que creen, modifiquen o eliminen registros durante el análisis.
- No implementar autenticación (no solicitada) ni asumir mecanismos, roles, persistencia local, sincronización en tiempo real o control de concurrencia que no estén documentados. El OpenAPI no declara seguridad; no afirmar por ello que la infraestructura carece de restricciones.
- El OpenAPI servido no declara mecanismos de seguridad; esto no prueba que no haya restricciones externas al esquema (proxy, rate limit, disponibilidad/CORS).
- Mantener las notas únicamente en detalle y no exponer identificadores API en etiquetas de interfaz.
- No hacer commits ni operaciones Git.

## 6. Restricciones de alcance

**Incluye para especificación futura:** listado de todas las candidaturas disponibles en API, filtrado, búsqueda, detalle, actualización de estado/etapa, edición, alta, notas y estados de carga/éxito/error en cada flujo asíncrono afectado.

**No incluido o no autorizado por estas fuentes:** borrado de candidaturas (la API lo documenta, pero el producto no lo solicita); autenticación/gestión de usuarios; exportación; adjuntos o carga de CV; evaluación automatizada; entrevistas/calendario; métricas/analítica; notificaciones; multitenancy; cambios al backend; automatización de decisiones de selección. El alta y la edición sí están incluidas conforme a RF-08/RF-09.

El borrado de una candidatura existe en el API, pero no está solicitado en el briefing del producto. No debe añadirse a la UI sin aprobación explícita. Aunque el contexto describe una vacante activa, por decisión aprobada se muestran todas las candidaturas disponibles en la API y no se restringe por puesto/vacante. `position` se conserva literalmente como viene de la API.

## 7. Preguntas y riesgos pendientes

1. ¿Está el listado ordenado de forma estable? ¿Qué UX debe ofrecerse para páginas de resultados y cambios simultáneos?
2. El listado OpenAPI declara `data`/`total` no tipados y una consulta GET devolvió `total`, `page`, `limit`, `data`; el detalle devuelve objeto y la colección de notas devuelve `data`/`meta`. Confirmar estabilidad de contratos de respuesta.
3. ¿Hay límite de tasa, CORS, disponibilidad, privacidad o política de datos personales aplicable? No declarado por OpenAPI.
4. ¿Deben admitirse borrado accidental/restauración o confirmación al eliminar una nota? Reglas de confirmación no están documentadas.
5. El contexto denomina la vacante `Executive Assistant` en inglés y «Asistente de Dirección» en español. Se conserva el `position` original devuelto por API; no se resuelve la diferencia mediante transformación de datos.

## 8. División SDD aprobada

La especificación SDD se dividirá en seis entregas incrementales. Cada especificación que incluya operaciones asíncronas debe definir sus propios estados de carga, éxito y error; no se relegan a la fase de integración final.

1. `001-foundation` — estructura base de la app, convenciones, configuración e integración transversal aprobada.
2. `002-candidate-explorer` — listado completo de candidaturas, paginación, búsqueda, filtros y estados de petición/resultado de la exploración.
3. `003-candidate-detail` — detalle de candidatura, lectura de notas solo en esta vista y cambios de estado/etapa por `PATCH`; incluye estados de carga/éxito/error.
4. `004-candidate-management` — alta con `RecordCreate` y edición mediante `PUT` respetando el mismo esquema y sus campos obligatorios; incluye estados de carga/éxito/error.
5. `005-candidate-notes` — crear/eliminar notas con los endpoints documentados, dentro del detalle; incluye estados de carga/éxito/error.
6. `006-integration-and-validation` — verificación integrada de criterios del hito, consistencia visual/interacción y validación de flujos completos; no pospone ni sustituye los estados asíncronos definidos en las especificaciones anteriores.

Los nombres de carpetas indicados son la división aprobada; los archivos SPEC, PLAN y TASKS aún no se generan hasta definir el diseño visual.

## 9. Cobertura de criterios de evaluación del hito

La matriz vincula cada criterio explícito del briefing a requisitos documentados; no declara funcionalidades implementadas.

| Criterio del hito                                   | Cobertura                                                                               |
| --------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Ver candidaturas con nombre, puesto, estado y etapa | RF-01 y RF-11; datos `full_name`, `position`, `status`, `stage`.                        |
| Mostrar todas las candidaturas disponibles          | RF-01; paginación de API documentada en `API-REFERENCE.md`; sin filtro de vacante.      |
| Filtrar por estado y etapa                          | RF-02; parámetros `status` y `stage`.                                                   |
| Buscar por nombre o email sin recarga               | RF-03; parámetro `search`; comportamiento no especificado queda explícitamente abierto. |
| Abrir detalle y cambiar estado/etapa                | RF-04/RF-05; detalle GET y PATCH limitado a esos campos.                                |
| Añadir notas de llamadas/entrevistas y eliminarlas  | RF-06/RF-07; operaciones de notas documentadas.                                         |
| Registrar candidatos de otros canales               | RF-08/RF-12; `RecordCreate` con todos los campos requeridos.                            |
| Corregir datos de candidatos                        | RF-09; `PUT` con esquema `RecordCreate`; `PATCH` no se usa para otros datos.            |
| Nunca mostrar valores crudos de estado/etapa        | RF-11 y tabla de etiquetas §4.                                                          |
| Notas solo en detalle                               | RF-10, incluido el caso observado de la lista con notas.                                |
| Carga/éxito/error en operaciones asíncronas         | RF-13, §8 y cobertura obligatoria en cada SPEC con operaciones asíncronas.              |

La cobertura es completa frente a los criterios expresos del briefing/contexto recibido. El contexto no proporciona una rúbrica adicional con métricas visuales, responsive o accesibilidad; esos criterios deberán cotejarse cuando se defina y apruebe el diseño visual, sin inventar requisitos de evaluación.
