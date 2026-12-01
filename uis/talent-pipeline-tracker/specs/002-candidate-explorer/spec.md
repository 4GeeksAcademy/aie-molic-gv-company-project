# SPEC 002-candidate-explorer — Explorador de candidaturas

- **Estado:** implementada; validaciones automatizadas registradas en [TASKS](tasks.md). El usuario confirmó GET real con HTTP 200 y aprobó visualmente el resultado en modo claro y oscuro. Las comprobaciones manuales granulares no confirmadas quedan para `006-integration-and-validation`.
- **Hito:** 3 — Talent Pipeline Tracker.
- **Aplicación:** `uis/talent-pipeline-tracker/`.
- **Fuentes:** [REQUIREMENTS](../../docs/REQUIREMENTS.md), [API-REFERENCE](../../docs/API-REFERENCE.md), [OpenAPI](../../docs/api/openapi.json), [DESIGN](../../docs/DESIGN.md), [contexto](../../docs/CONTEXT-TALENT-PIPELINE.es.md), [SPEC/PLAN/TASKS 001](../001-foundation/).
- **Idioma:** interfaz en español; valores API y `position` conservan su forma original.

## 1. Propósito

Reemplazar la página base de Foundation por una exploración funcional de las candidaturas disponibles mediante `GET /records`: listado paginado, búsqueda y filtros combinables, URL compartible, estados de petición y acceso futuro al detalle sin exponer una ruta todavía no implementada.

## 2. Alcance

### Incluye

- Ruta raíz `/` como explorador de todas las candidaturas disponibles en la API, sin filtro por vacante.
- Columnas/datos: nombre y email (`full_name`, `email`), puesto original (`position`), estado y etapa con etiquetas españolas, fecha de candidatura (`applied_at`) en formato español, y acción de detalle deshabilitada hasta la entrega 003.
- Acción «Nueva candidatura» en la cabecera del listado deshabilitada hasta la entrega 004; no navegará a una ruta inexistente.
- Búsqueda por nombre/email mediante `search`; filtros `status` y `stage`; combinación entre sí y persistencia al paginar/recargar.
- Paginación fija de 20 candidaturas por página: enviar siempre `limit=20` a la API; no ofrecer selector. Query `limit` externo se elimina durante normalización y nunca altera la petición.
- Sincronización de estado navegable con query string, sin recarga completa; debounce de búsqueda y protección frente a respuestas obsoletas.
- Carga inicial/subsecuente, skeleton, éxito, error con reintento, lista vacía, búsqueda/filtros sin resultados y datos inválidos.
- Adaptación desktop/mobile, accesibilidad de controles/tabla y uso del shell, tema y UI de Foundation.
- Preparación del retorno contextual desde el futuro detalle: se retendrá el contexto de exploración en URL de retorno validada; no se implementará detalle.

### Fuera de alcance

- Ruta o vista funcional de detalle, edición, alta, cambios de estado/etapa, notas o cualquier escritura API.
- Mostrar contenido o extractos de notas, aunque GET incluya `notes`; omitir también `notes_count` en la lista.
- Ordenación, filtros no documentados, selector de vacante, selector de tamaño de página, KPIs, score, selección masiva, Kanban, exportación, datos ficticios, fixtures de producción o nuevos paquetes.
- Enlaces a `/candidates/[id]` mientras esa ruta no exista. Hasta la entrega de detalle, la acción será visualmente identificable pero no navegable/activable; no podrá llevar a 404.

## 3. Hechos y límites de contrato

- OpenAPI declara `GET /records` con `status`, `stage`, `search`, `page` (mínimo 1, default 1) y `limit` (mínimo 1, default 20; documentación indica sin máximo). No declara schema tipado para 200.
- API-REFERENCE registra una respuesta observada `{ total, page, limit, data }`; debe validarse con `parseObservedRecordList` de Foundation y no describirse como garantía formal del servidor.
- `search` cubre `full_name` o `email`; coincidencia parcial, mayúsculas, acentos y ranking no se documentan. La UI no simulará búsqueda cliente ni afirmará una semántica más precisa.
- `applied_at` forma parte de `RecordOut`; presentarlo como fecha española legible. Si el valor no es una fecha válida, no inventarla: usar fallback textual neutro o dejar el dato sin valor visible.
- Foundation provee `request`, `ApiError`, `RecordOut`, parser de lista y constantes/labels. El identificador TS acepta `number | string`, aunque documentación OpenAPI describe string; generar rutas a partir de URL-encoding del ID si el detalle se habilita posteriormente.
- Estado/etapa desconocidos no mostrarán strings crudos: usar “Estado no reconocido” / “Etapa no reconocida”. No inventar asignación de negocio.

## 4. Requisitos funcionales

| ID     | Requisito                                                                                                                                                                                                                                                                                            |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EXP-01 | La ruta `/` solicita y presenta candidaturas desde `GET /records`; no usa datos ficticios ni filtra por vacante.                                                                                                                                                                                     |
| EXP-02 | Cada fila/tarjeta muestra nombre, email, `position` sin traducir, `applied_at` con formato español si es válido, y estado/etapa localizados mediante labels compartidas. Fecha inválida se omite o usa fallback neutro, nunca se inventa. No renderiza `notes`, contenido de notas ni `notes_count`. |
| EXP-03 | La búsqueda envía el valor confirmado por debounce como `search`; no recarga el documento. Debe permitir limpiar el término.                                                                                                                                                                         |
| EXP-04 | Estado y etapa son filtros independientes y combinables que envían valores API de `RECORD_STATUSES` y `RECORD_STAGES`; UI solo muestra etiquetas españolas.                                                                                                                                          |
| EXP-05 | Cambio de búsqueda o filtros reinicia `page` a 1. Paginar conserva los filtros activos; controles de página respetan metadata validada y usan tamaño fijo 20 sin solicitar páginas menores a 1.                                                                                                      |
| EXP-06 | El estado efectivo de filtros/página/término se refleja en query params de la ruta `/` y se restaura al abrir/recargar URL; cambios usan navegación Next sin reload completo. Query inválida se normaliza a valores seguros visibles y no se envía al API.                                           |
| EXP-07 | `limit` es fijo en 20 y se envía explícitamente en cada solicitud. La URL no conserva `limit`: cualquier valor externo, incluso 20, se elimina; no existe selector de tamaño.                                                                                                                        |
| EXP-08 | Cada resultado corresponde al estado de URL más reciente: cambios rápidos no pierden parámetros; cancelar petición previa o descartar respuesta obsoleta mediante secuencia. Cancelar debounce pendiente al limpiar filtros o cambiar contexto por atrás/adelante; abort no es error visible.        |
| EXP-09 | Se ofrece skeleton/carga inicial, carga al actualizar resultados, vista de éxito, error comprensible con reintento, vacío global y vacío por búsqueda/filtros claramente distinguibles.                                                                                                              |
| EXP-10 | Fallos del parser/envelope observado se tratan como error recuperable; no inventar total/páginas ni afirmar éxito. Sin total válido no se presentan controles de paginación basados en números inventados.                                                                                           |
| EXP-11 | El acceso contextual al detalle se representa sin navegar a una ruta inexistente. La navegación futura deberá transportar el estado actual de exploración como retorno interno validado; no aceptar URL externa de retorno.                                                                          |
| EXP-12 | La experiencia mantiene teclado, foco, labels, anuncios de carga/resultados/errores, contraste y reflow conforme a DESIGN y componentes disponibles de Foundation.                                                                                                                                   |
| EXP-13 | La cabecera incluye «Nueva candidatura» deshabilitado hasta 004; «Ver detalle» deshabilitado hasta que 003 cree `/candidates/[id]`. No hay rutas provisionales ni enlaces rotos.                                                                                                                     |
| EXP-14 | La tabla/tarjetas siguen DESIGN: candidato, puesto, estado, etapa, fecha y acciones; badges semánticos con texto, filtros etiquetados, estados asíncronos explícitos, adaptación responsive y temas claro/oscuro/sistema.                                                                            |

## 5. Criterios de aceptación

| ID    | Criterio verificable                                                                                                                                                                          | Requisitos       |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| AC-01 | `/` obtiene datos reales con `GET /records`; filtros enviados son solo los soportados y no existe filtro de vacante ni datos demo.                                                            | EXP-01, 03–05    |
| AC-02 | Nombre/email/puesto/fecha/estado/etapa se muestran; `position` se conserva, fecha válida se formatea en español y fecha inválida no se inventa; labels localizadas y notas/contador omitidos. | EXP-02           |
| AC-03 | Buscar y combinar estado/etapa altera query de API tras debounce, resetea página a 1 y no provoca reload total.                                                                               | EXP-03–06        |
| AC-04 | URL conserva/restaura búsqueda, filtros y página; `limit` se elimina de URL y la petición siempre usa 20; query malformada no genera valores inválidos en API.                                | EXP-05–07        |
| AC-05 | Cambios rápidos no pierden parámetros; debounce se cancela al navegar atrás/adelante o limpiar; respuestas fuera de orden no sobrescriben resultados y abort no genera error visible.         | EXP-08           |
| AC-06 | Carga inicial y de actualización, skeleton, error/reintento, lista vacía y cero resultados filtrados son estados distinguibles y accesibles.                                                  | EXP-09–10, 12    |
| AC-07 | Paginación usa metadata validada, conserva filtros y desactiva límites; nunca inventa total ni permite página < 1.                                                                            | EXP-05, 10       |
| AC-08 | «Ver detalle» permanece deshabilitado hasta 003 y «Nueva candidatura» hasta 004; no hay rutas provisionales/404 y se define retorno interno para detalle futuro.                              | EXP-11, 13       |
| AC-09 | Diseño usa AppShell/tema/Button/Field/Badge/Feedback/EmptyState de Foundation cuando encajen, sin paquete ni copia duplicada de tipos/parser/HTTP/labels.                                     | EXP-12           |
| AC-10 | Lista accesible, responsive y sin overflow; tabla/tarjetas, badges, filtros, estados asíncronos y temas claro/oscuro/sistema conformes a DESIGN.                                              | EXP-12, 14       |
| AC-11 | Pasan typecheck disponible, lint, build y pruebas controladas de listado, URL, debounce, filtros/paginación, parser/error y concurrencia; ninguna escritura API real.                         | Todo lo anterior |

## 6. Riesgos y decisiones abiertas

1. El envelope `{data,total,page,limit}` es observado y el OpenAPI no lo tipa. Esta fase depende de la forma capturada por `parseObservedRecordList`; cambios incompatibles del backend requieren reportar el error, no fallback ficticio.
2. Case-sensitivity, búsqueda parcial y comportamiento con acentos no están confirmados; no son criterio de implementación.
3. El contrato no define ordenación estable ni parámetro de orden; no se incorpora control de orden ni se promete orden entre páginas.
4. `request` hereda `signal` por `RequestInit`; usar `AbortController` y un identificador de solicitud para impedir commit obsoleto. No se requiere cambiar el transporte compartido.
5. La imagen `01-candidate-list-light.png` no pudo ser inspeccionada visualmente por limitación de la herramienta; DESIGN y referencias textuales son guía disponible. El usuario aprobó visualmente la interfaz implementada en modo claro y oscuro; la comparación específica con la captura/referencia sigue pendiente de evidencia en `006-integration-and-validation`.
6. La ruta objetivo de detalle es `/candidates/[id]`; acción bloqueada hasta SPEC 003. «Nueva candidatura» permanece deshabilitada hasta SPEC 004.

## 7. Restricciones de ejecución

La implementación fue autorizada y ejecutada. Se registran resultados reales en TASKS; la aprobación visual general no se interpreta como ejecución de pruebas manuales granulares no confirmadas. No se realizaron escrituras API ni commits y no se inició 003.
