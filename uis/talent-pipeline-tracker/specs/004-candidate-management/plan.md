# PLAN 004 — Gestión de candidaturas

- **Estado:** propuesta para aprobación; no se ha implementado código.
- **Base:** Next.js App Router, React, TypeScript y Tailwind existentes en `uis/talent-pipeline-tracker/`.

## Arquitectura

Crear rutas App Router para `/candidates/new` y `/candidates/[id]/edit`, con un formulario cliente compartido que recibe modo y contexto. En edición, obtener el registro existente con `fetchRecord` y el parser ya usados por el detalle; inicializar campos desde la respuesta. En submit construir el body tipado `RecordCreate`: POST en alta y PUT en edición mediante el cliente `request` existente. La respuesta se validará como `RecordOut` usando el parser existente antes de navegar con `next/navigation`.

El retorno de edición será el detalle del ID conservando un `returnTo` válido para regresar luego al listado; el retorno de alta será el listado, con contexto solo si el flujo de entrada lo proporciona y `validateExplorerReturnTo` lo acepta. El botón cancelar no envía datos. Los estados de formulario y el bloqueo de doble envío son locales; errores no limpian los campos.

## Archivos afectados previstos

- Crear `app/candidates/new/page.tsx` y `app/candidates/[id]/edit/page.tsx` (y boundaries de carga si el patrón existente lo requiere).
- Crear componente compartido en `components/candidates/` para formulario/validación; reutilizar componentes `ui`, estilos y parser existentes.
- Crear módulos API de creación y sustitución completa en `lib/candidates/`, reutilizando `request`, `ApiError`, `RecordCreate`, `RecordOut`, `fetchRecord` y `parseObservedRecordDetail`.
- Modificar `candidate-list.tsx`, `app-shell.tsx`/navegación lateral y `candidate-detail.tsx` para activar enlaces y pasar contexto.
- Añadir tests `node:test` de API con `globalThis.fetch` mockeado y pruebas de validación/contexto usando infraestructura existente; sin paquetes nuevos.
- Actualizar exclusivamente SPEC/PLAN/TASKS de 004 durante esta fase; revisar alcance antes de tocar archivos compartidos.

## Decisiones técnicas

- Usar `RecordCreate` como contrato de payload tanto en POST como en PUT; incluir los cinco campos requeridos. Para campos opcionales vacíos enviar `null`, no omitirlos en el objeto formado por el formulario.
- No inferir mínimos/máximos de `experience_years`, restricciones de teléfono/URL ni límites de texto: solo requeridos y formato email declarado.
- PUT debe ser reemplazo completo según OpenAPI; conservar todos los campos de formulario precargados aunque no hayan cambiado. No incluir `id`, timestamps, contadores, notas, `status` ni `stage`.
- En edición cargar la respuesta de detalle; si GET falla o el payload es inválido, mostrar error con reintento y no presentar formulario vacío como si fuera editable.
- Validar `returnTo` con helper existente; no aceptar destinos externos. Navegar tras éxito confirmado usando respuesta validada, sin `window.location`/reload.
- No ejecutar POST/PUT real. Las pruebas capturan URL, método y body con fetch mock, restaurándolo después de cada caso.

## Validación

Probar payload POST/PUT exacto, valores opcionales, precarga y preservación de campos no modificados, errores de red/HTTP y respuesta inválida, protección contra doble envío y retorno contextual. Ejecutar el comando de pruebas existente (`node --test lib/api/*.test.mjs lib/candidates/*.test.mjs`), `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check`. Verificar manualmente vistas y flujos en ambos temas, responsive y accesibilidad según AC; no marcar como ejecutado antes de obtener evidencia.
