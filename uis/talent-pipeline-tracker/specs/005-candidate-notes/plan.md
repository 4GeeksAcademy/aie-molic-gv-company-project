# PLAN 005 — Notas de candidatura

- **Estado:** implementado y aprobado visualmente por el desarrollador el 2026-12-01; validaciones y pendientes en [TASKS](tasks.md).
- **Base:** Next.js App Router, React, TypeScript y Tailwind existentes.

## Arquitectura y decisiones

- Integrar una sección cliente `CandidateNotes` en `components/candidates/candidate-detail.tsx`; mantener consultas/escrituras limitadas a esa vista.
- Reutilizar `request` (`lib/api/http.ts`), los tipos `NoteOut`/`NoteCreate` y `parseObservedNoteList` existentes. El OpenAPI declara respuestas de notas sin esquema tipado; `data`/`meta`, `id`, `record_id`, `content` y `created_at` son forma observada y no garantía completa del servidor. La fecha solo se representa si existe un valor disponible y válido.
- GET carga notas; fallo ofrece reintento. POST serializa solo `{content}` después de validar `trim().length > 0`; no enviar el contenido recortado salvo que se acuerde: preservar el texto original ingresado.
- POST y DELETE comparten una guarda contra escrituras simultáneas. Ninguna escritura tiene retry automático. Ante fallo de resultado incierto, volver a consultar GET para reconciliar y comunicar que la escritura no pudo confirmarse; no reenviar POST/DELETE. Mantener texto en fallos de POST.
- Después de cada respuesta satisfactoria de escritura, ejecutar obligatoriamente GET. Separar estado de escritura y de refresco: un fallo de GET posterior no se comunica como fallo de escritura ni puede disparar otro POST/DELETE. Evitar que respuestas GET antiguas reemplacen estado más reciente.
- DELETE se inicia solo tras confirmación accesible; fallo ambiguo también se reconcilia mediante GET.
- Confirmación de borrado con botón cancelar y acción destructiva nombrada, gestionando foco según los patrones existentes; usar controles semánticos, feedback anunciable y estilos semánticos en ambos temas.
- No incorporar dependencias ni modificar otros proyectos. No ejecutar escrituras reales.

## Archivos previstos

- Modificar `components/candidates/candidate-detail.tsx` o extraer `components/candidates/candidate-notes.tsx`.
- Añadir helper API específico en `lib/candidates/` solo si encapsular endpoints mejora la separación existente.
- Añadir tests `node:test` con `globalThis.fetch` mock para GET, POST y DELETE, payload inválido, error HTTP, 204, y cardinalidad de una sola escritura; no requieren paquetes nuevos.

## Validación planificada

Verificación automatizada ejecutada: 25 tests nuevos y existentes aprobados; `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check` correctos. El build conserva el aviso de Next sobre raíz inferida por múltiples lockfiles. El desarrollador validó visualmente 005 y aprobó el resultado (2026-12-01); no se registran como realizadas pruebas concretas de tema claro/oscuro, breakpoints, teclado o lector de pantalla porque no se informaron separadamente. Las comprobaciones de integración y validación globales pendientes se deben considerar en 006, sin atribuirlas a esta implementación.
