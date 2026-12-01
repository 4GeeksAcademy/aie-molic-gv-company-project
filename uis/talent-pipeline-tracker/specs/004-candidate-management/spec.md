# SPEC 004 — Gestión de candidaturas

- **Estado:** implementada y aprobada por el desarrollador tras validación manual de los formularios de alta y edición.
- **Aplicación:** `uis/talent-pipeline-tracker/`.
- **Dependencias:** `002-candidate-explorer`, `003-candidate-detail`; contrato `RecordCreate` / `RecordOut` en `docs/api/openapi.json` y `types/records.ts`.

## Objetivo y alcance

Permitir registrar candidaturas con `POST /records` y editar una candidatura existente con `PUT /records/{id}` desde un formulario compartido, preservando validación, datos ante error y navegación contextual. Estados y etapas siguen siendo responsabilidad exclusiva de `PATCH` en el detalle. La interfaz estará en español y respetará el diseño, temas, responsive y accesibilidad definidos en `docs/DESIGN.md`.

## Requisitos

- El formulario común tendrá los campos de `RecordCreate`: obligatorios `full_name`, `email`, `phone`, `position`, `experience_years`; opcionales `linkedin_url` y `cv_url`, que aceptan `null`. No se añadirán límites o validaciones de dominio no declarados.
- `/candidates/new` presentará el formulario vacío y enviará POST JSON `RecordCreate`; `/candidates/[id]/edit` cargará el registro y precargará esos mismos campos.
- La edición enviará PUT con todos los campos requeridos por `RecordCreate`, manteniendo valores originales no modificados. No usará PATCH para el perfil ni incluirá `status`/`stage` en el payload de perfil.
- La validación local comprobará campos obligatorios y formato email; opcionales vacíos se representarán como `null` en el payload. Los textos recibidos, incluidos `position`, no se traducen ni normalizan.
- `experience_years` se mantiene como texto durante la edición y debe ser un entero; un valor vacío o fraccionario es inválido y nunca se convierte automáticamente en cero.
- «Nueva candidatura» desde listado y navegación lateral abrirá el alta; «Editar candidatura» desde detalle abrirá edición. El formulario tendrá cancelar con retorno contextual: listado desde alta y detalle desde edición, preservando `returnTo` del listado cuando exista.
- Estados de carga inicial, envío, éxito y error serán visibles y accesibles. Se impedirán envíos duplicados; ante error se conservarán los valores y se permitirá corregir/reintentar.
- Ante fallo ambiguo de POST no se reenvía automáticamente: se informa que el resultado no pudo confirmarse y que se debe verificar antes de crear otra candidatura para evitar duplicados.
- Tras éxito confirmado, se reflejará la respuesta de API mediante navegación cliente, sin recarga completa. Alta permitirá volver al listado o abrir detalle; edición retornará al detalle actualizado.

## Criterios de aceptación

- **AC-01:** Enlaces de alta/edición activos y rutas correctas; cancelación retorna al contexto esperado.
- **AC-02:** El mismo formulario sirve alta vacía y edición precargada con datos de GET.
- **AC-03:** Campos de `RecordCreate`, requeridos/opcionales y validaciones acordes al contrato; errores asociados y valores preservados.
- **AC-04:** Alta envía POST con body `RecordCreate` completo y usa `RecordOut` de respuesta para continuar sin reload.
- **AC-05:** Edición envía PUT con body completo `RecordCreate`, incluidos valores existentes no editados; excluye `status`/`stage` y no usa PATCH.
- **AC-06:** Carga, envío, éxito y error tienen feedback; no hay doble envío; fallo conserva datos y habilita reintento.
- **AC-07:** El retorno contextual y navegación funcionan sin recarga completa.
- **AC-08:** Interfaz en español y coherente con diseño corporativo, temas, responsive y patrones de accesibilidad de la aplicación.
- **AC-09:** Tests POST/PUT usan fetch mock; suite, TypeScript, ESLint y build pasan sin escrituras reales a API compartida.

## Fuera de alcance

Notas (SPEC 005), cambios de `status`/`stage` fuera del PATCH existente en detalle, eliminación de candidaturas, autenticación, nuevos campos/endpoints, cambios backend, carga de archivos CV, dependencias nuevas, escrituras reales durante pruebas y cualquier implementación de código antes de aprobar esta SPEC.

## Cierre y seguimiento

- El desarrollador confirmó la validación manual de los formularios de alta y edición y aprobó el resultado (2026-12-01).
- Para `006-integration-and-validation` se dejan las validaciones de integración/globales que correspondan a esa fase. Esta aprobación no afirma verificaciones manuales adicionales (por ejemplo, ambos temas, responsive, teclado o lector de pantalla), salvo que se documenten allí con evidencia específica.
- `005-candidate-notes` permanece fuera de alcance y no se inició.
