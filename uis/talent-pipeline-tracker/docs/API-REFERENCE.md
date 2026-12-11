# Referencia de API — Talent Tracker

- **Base URL:** `https://playground.4geeks.com/tracker/api/v1`
- **Documentación Swagger UI:** <https://playground.4geeks.com/tracker/api/v1/docs>
- **OpenAPI original consultado:** [`api/openapi.json`](./api/openapi.json), servido por `/tracker/api/v1/openapi.json`.
- **OpenAPI:** 3.1.0; título `Talent Tracker API`; versión `1.0.0`.
- **Fecha de consulta:** 2026-11-30.
- **Métodos efectivamente invocados durante el análisis:** únicamente `GET` de listado, detalle y notas. No se ejecutaron operaciones de escritura.

Esta referencia distingue lo declarado por OpenAPI de las respuestas observadas. La especificación omite esquemas de algunas respuestas y no debe completarse por inferencia.

**Decisiones de producto aprobadas (no son ampliaciones del contrato API):** mostrar todas las candidaturas disponibles en el listado, sin filtrar por vacante; conservar literalmente los valores originales recibidos, incluido `position`; usar `PATCH` exclusivamente para cambios de `status` y/o `stage`; usar `PUT` para editar los demás datos de candidatura enviando el body completo conforme a `RecordCreate`; y mostrar el contenido de notas únicamente en el detalle. Estas decisiones no convierten comportamientos observados en garantías del servidor.

## 1. Endpoints

| Método   | Ruta                            | Función                                                                | Solicitud / respuesta declarada                                                          |
| -------- | ------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `GET`    | `/records`                      | Lista registros; filtra, busca y pagina.                               | Query opcional. `200` schema vacío/no tipado; `422` `HTTPValidationError`.               |
| `POST`   | `/records`                      | Crea registro.                                                         | Body JSON requerido `RecordCreate`. `201` `RecordOut`; `422` validación. **No llamado.** |
| `GET`    | `/records/{id}`                 | Obtiene registro.                                                      | `id` requerido en path. `200` schema vacío/no tipado; `422`.                             |
| `PUT`    | `/records/{id}`                 | Reemplaza registro.                                                    | Body JSON requerido `RecordCreate`. `200` `RecordOut`; `422`. **No llamado.**            |
| `PATCH`  | `/records/{id}`                 | Schema `RecordPatch`; la aplicación lo reserva a `status` y/o `stage`. | Body JSON requerido. `200` `RecordOut`; `422`. **No llamado.**                           |
| `DELETE` | `/records/{id}`                 | Elimina registro.                                                      | `204` sin cuerpo declarado; `422`. **No llamado.**                                       |
| `GET`    | `/records/{id}/notes`           | Lista notas del registro.                                              | `200` schema vacío/no tipado; `422`.                                                     |
| `POST`   | `/records/{id}/notes`           | Añade nota.                                                            | Body JSON `NoteCreate`; `201` schema vacío/no tipado; `422`. **No llamado.**             |
| `DELETE` | `/records/{id}/notes/{note_id}` | Elimina nota.                                                          | `204` sin cuerpo declarado; `422`. **No llamado.**                                       |

Los parámetros de path requeridos son `id` (identificador de registro) y `note_id` (identificador de nota), ambos `string` según OpenAPI.

## 2. Listado, filtros y paginación

**Contrato OpenAPI:** `GET /records` acepta:

| Parámetro | Tipo      | Requerido | Restricciones/documentación                                                                                                       |
| --------- | --------- | --------: | --------------------------------------------------------------------------------------------------------------------------------- |
| `status`  | `string`  |        No | Descripción enumera `received`, `in_progress`, `selected`, `discarded`; el schema no usa `enum`.                                  |
| `stage`   | `string`  |        No | Descripción enumera `pending`, `review`, `personal_interview`, `technical_interview`, `offer_presented`; el schema no usa `enum`. |
| `search`  | `string`  |        No | Busca en `full_name` o `email`; estrategia de coincidencia no documentada.                                                        |
| `page`    | `integer` |        No | Mínimo 1, default 1.                                                                                                              |
| `limit`   | `integer` |        No | Mínimo 1, default 20; descripción indica “no max limit”.                                                                          |

Consulta de solo lectura ejecutada:

```http
GET https://playground.4geeks.com/tracker/api/v1/records?page=1&limit=1
```

Respuesta observada (valores anonimizados/reducidos para documentar la estructura; no usar estos datos como fixtures):

```json
{
  "total": 100,
  "page": 1,
  "limit": 1,
  "data": [
    {
      "id": "<string>",
      "full_name": "<string>",
      "email": "<email>",
      "phone": "<string>",
      "position": "<string>",
      "linkedin_url": "<string|null>",
      "cv_url": "<string|null>",
      "status": "in_progress",
      "stage": "review",
      "experience_years": 6,
      "applied_at": "2026-02-28T20:04:32.114Z",
      "updated_at": "2026-03-27T20:04:32.114Z",
      "notes": [
        {
          "id": "<string>",
          "record_id": "<string>",
          "content": "<string>",
          "created_at": "<timestamp>"
        }
      ],
      "notes_count": 1
    }
  ]
}
```

**Comportamiento observado en una respuesta GET, no contrato garantizado:** la respuesta de lista observada incluía `notes` con contenido aunque el schema `RecordOut` no lo contempla. El criterio del producto especifica que las notas sean visibles solo en detalle; por tanto, la UI no mostrará ni incluirá contenido de `notes` en la vista de lista. OpenAPI tampoco tipa el envelope de lista y no confirma si incluir notas es estable.

## 3. Modelos de solicitud

### `RecordCreate`

`Content-Type: application/json`. Campos obligatorios marcados `required` por el schema:

```json
{
  "full_name": "<string requerido>",
  "email": "<email requerido>",
  "phone": "<string requerido>",
  "position": "<string requerido>",
  "experience_years": 0,
  "linkedin_url": null,
  "cv_url": null
}
```

`linkedin_url` y `cv_url` son opcionales y aceptan string o `null`; los otros cinco campos son requeridos. `email` tiene `format: email`. No se declara `additionalProperties: false`, ni restricciones adicionales para teléfono, URL, texto o años.

### `RecordPatch`

**Contrato OpenAPI:** el objeto admite propiedades opcionales `status` y `stage` (string o null). **Decisión de producto:** la aplicación usará `PATCH` exclusivamente para modificar uno o ambos de esos campos; no empleará este endpoint para otros datos.

Objeto con propiedades opcionales que aceptan string o `null`:

```json
{ "status": "in_progress", "stage": "review" }
```

El schema no declara enum, y aunque la descripción de los filtros enumera valores admitidos, no se puede inferir validación del PATCH solo de esta documentación. Propiedad requerida: el body como objeto sí está marcado requerido para la operación; sus propiedades son opcionales.

### `NoteCreate`

```json
{ "content": "<string no vacío>" }
```

`content` es requerido y tiene `minLength: 1`. No hay máximo documentado.

## 4. Modelos de respuesta declarados y respuestas observadas

### `RecordOut` (contrato OpenAPI)

Campos requeridos: `id`, `full_name`, `email`, `phone`, `position`, `linkedin_url`, `cv_url`, `status`, `stage`, `experience_years`, `notes_count`, `applied_at`, `updated_at`. `linkedin_url` y `cv_url` admiten `null`. `notes_count` es integer. Timestamps son `string` en OpenAPI, sin formato declarado.

### `GET /records/{id}` (comportamiento observado en lectura GET)

Ejemplo estructural observado; se omiten valores identificables:

```json
{
  "id": "<string>",
  "full_name": "<string>",
  "email": "<email>",
  "phone": "<string>",
  "position": "<string>",
  "linkedin_url": "<string|null>",
  "cv_url": "<string|null>",
  "status": "in_progress",
  "stage": "review",
  "experience_years": 6,
  "notes_count": 1,
  "applied_at": "2026-02-28T20:04:32.114Z",
  "updated_at": "2026-03-27T20:04:32.114Z"
}
```

El detalle observado no incluyó contenido de notas; su endpoint separado sí lo devuelve.

### `GET /records/{id}/notes` (comportamiento observado en lectura GET)

```json
{
  "data": [
    {
      "id": "<string>",
      "record_id": "<string>",
      "content": "<string>",
      "created_at": "<timestamp>"
    }
  ],
  "meta": { "total": 1 }
}
```

El OpenAPI no define esquema tipado para este response (`schema: {}`); estructura anterior es observada con un registro existente, no garantía completa de contrato.

## 5. Estados y etapas de negocio

Los valores se encuentran en las descripciones de parámetros del OpenAPI y en el briefing específico. La especificación no los declara como enums de propiedades `RecordOut`, `RecordPatch` o `RecordCreate`.

| Campo    | Valor API             | Etiqueta en UI (briefing ES) |
| -------- | --------------------- | ---------------------------- |
| `status` | `received`            | Recibida                     |
| `status` | `in_progress`         | En proceso                   |
| `status` | `selected`            | Seleccionada                 |
| `status` | `discarded`           | Descartada                   |
| `stage`  | `pending`             | Pendiente de revisión        |
| `stage`  | `review`              | En revisión                  |
| `stage`  | `personal_interview`  | Entrevista personal          |
| `stage`  | `technical_interview` | Entrevista técnica           |
| `stage`  | `offer_presented`     | Oferta presentada            |

Las etiquetas en español y el conjunto de valores empleados por la aplicación proceden del contexto TrackFlow, no de enums declarados en los esquemas OpenAPI. Los valores técnicos originales deben mantenerse en payloads. Solo se traducen las etiquetas visibles de `status`/`stage`; `position` y el resto de los campos de texto se preservan sin traducción ni normalización.

## 6. Códigos de respuesta y errores

OpenAPI documenta:

- `200`: lecturas/detalle y actualizaciones `PUT`/`PATCH` exitosas.
- `201`: creación de registro y nota.
- `204`: eliminación de registro/nota, sin cuerpo declarado.
- `422`: `HTTPValidationError` en operaciones con parámetros/body. Schema: `{ "detail": [{ "loc": [string|integer], "msg": string, "type": string }] }`.

No documenta explícitamente `400`, `401`, `403`, `404`, `409`, `429` ni `5xx`; no significa que no puedan ocurrir en infraestructura/ejecución. No se ejecutaron solicitudes inválidas ni operaciones no-GET para confirmar códigos reales.

## 7. Autenticación, restricciones y transporte

- El documento OpenAPI no declara `security`, esquemas de autenticación ni credenciales.
- No se verificó acceso sin restricciones fuera de GET públicos realizados; autenticación, autorización, rate limiting y CORS quedan sin confirmar.
- El servidor declarado en OpenAPI es relativo: `/tracker/api/v1`; se construyó la base URL pública indicada por la documentación.
- No se documentan cabeceras especiales.

## 8. Qué no ofrece la documentación

- No se documenta ordenación configurable, filtrado adicional ni paginación distinta de `page`/`limit`.
- No se documenta búsqueda parcial, normalización, sensibilidad a mayúsculas o ranking.
- No se documentan esquemas de respuesta completos para listado, notas, creación de nota.
- No se documentan edición de notas, creación/borrado masivo ni restauración.
- No se documentan límites de contenido o formato para notas, teléfono, CV/LinkedIn.
- No se documenta asignación de vacante, departamento, localización, entrevistador o permisos.
- El contrato de `PUT` requiere `RecordCreate` completo; la aplicación lo utilizará para editar y tendrá que enviar los campos requeridos `full_name`, `email`, `phone`, `position`, `experience_years`. No se ejecutó PUT para confirmar el comportamiento del servidor.
- La decisión de mostrar todas las candidaturas disponibles no implica que la API ofrezca un filtro de vacante: no hay parámetro de vacante documentado.

## 9. Seguridad del análisis

Se consultaron `GET /records?page=1&limit=1`, el detalle de ese registro devuelto y su endpoint de notas. No se realizaron `POST`, `PUT`, `PATCH` ni `DELETE`; no se modificaron datos del backend.
