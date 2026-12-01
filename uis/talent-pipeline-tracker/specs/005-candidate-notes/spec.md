# SPEC 005 — Notas de candidatura

- **Estado:** implementado y aprobado visualmente por el desarrollador (2026-12-01); verificaciones y límites en [TASKS](tasks.md).
- **Aplicación:** `uis/talent-pipeline-tracker/`.
- **Dependencias:** `003-candidate-detail`; contrato y observaciones en [`API-REFERENCE.md`](../../docs/API-REFERENCE.md), [`openapi.json`](../../docs/api/openapi.json) y [`DESIGN.md`](../../docs/DESIGN.md).

## Objetivo y alcance

Habilitar consulta, creación y eliminación individual de notas dentro del detalle de candidatura. No se implementa edición de notas ni se exponen en el listado.

## Requisitos

- La sección “Notas internas” del detalle reemplazará el placeholder y consultará `GET /records/{id}/notes`.
- Crear notas con `POST /records/{id}/notes` y body `{ "content": string }`; el contenido no puede estar vacío ni consistir únicamente en espacios. No se inventa máximo de caracteres.
- Eliminar una nota individual mediante `DELETE /records/{id}/notes/{note_id}`, previa confirmación accesible y explícita.
- Mostrar contenido y fecha cuando la respuesta los proporcione. No inventar autor, avatar, categoría ni otra metadata; no ofrecer edición de notas.
- Las notas y su contenido son visibles exclusivamente en el detalle. Tras operación confirmada, actualizar la lista sin recarga completa.
- Mostrar estados de carga, lista vacía, éxito y error; permitir reintentar lecturas fallidas. Si falla la creación, conservar el texto.
- Evitar envíos duplicados y no reintentar automáticamente escrituras. Después de cada creación/eliminación confirmada, consultar nuevamente las notas con GET. Un error de ese GET se comunica como fallo de refresco, no como fallo de escritura y nunca repite el POST/DELETE.
- Si el resultado de POST o DELETE es ambiguo, consultar nuevamente las notas para reconciliar la vista e informar si el resultado no pudo confirmarse; nunca repetir automáticamente la escritura.
- Mantener interfaz en español y reutilizar componentes, tokens, temas y patrones responsive/accesibles del proyecto.

## Criterios de aceptación

- **AC-01:** Notas consultadas y mostradas solo en detalle; loading, vacío, error y reintento visibles.
- **AC-02:** POST envía únicamente `content` válido; bloqueo de doble envío; éxito actualiza la lista; error conserva el texto.
- **AC-03:** DELETE exige confirmación; al confirmar envía el endpoint correcto y actualiza la lista tras respuesta confirmada.
- **AC-04:** POST/DELETE ambiguos no se reenvían; se ejecuta GET de reconciliación y se comunica resultado incierto cuando corresponda.
- **AC-05:** Contenido y fecha disponible se muestran sin atribuir metadata no respaldada; no hay edición de nota.
- **AC-06:** Tests de GET/POST/DELETE usan fetch mock; no se realizan escrituras reales en API compartida.
- **AC-07:** Interfaz coherente con diseño, temas, español, responsive y accesibilidad del proyecto; el desarrollador confirmó la validación visual y aprobó el resultado (2026-12-01). Esta aprobación no atribuye verificaciones específicas de ambos temas, responsive, teclado o lector de pantalla que no fueron reportadas por separado.

## Fuera de alcance

Editar notas, autores/avatares/categorías, notas fuera del detalle, borrado masivo, cambios backend, nuevas dependencias y cualquier escritura real durante pruebas.
