# TASKS 005 — Notas de candidatura

- **Estado:** implementación completada y aprobada visualmente por el desarrollador (2026-12-01); validación automatizada completada.
- **Referencias:** [SPEC](spec.md) · [PLAN](plan.md).

## Checklist

1. [x] Revisar contrato/types/parser existente y acordar integración de la sección funcional en detalle; registrar límites de respuesta observada. **AC:** 01, 05.
2. [x] Implementar carga GET, estados loading/vacío/error/reintento y listado exclusivo en detalle, mostrando contenido y fecha. **AC:** 01, 05.
3. [x] Implementar formulario POST con validación no vacío/no whitespace, prevención de duplicados, feedback y conservación del texto ante fallo. **AC:** 02.
4. [x] Implementar DELETE individual con confirmación accesible, prevención de duplicados y actualización del listado. **AC:** 03.
5. [x] Implementar GET obligatorio después de escritura confirmada y reconciliación ante resultado ambiguo sin reintentar escrituras; cubrir GET/POST/DELETE con fetch mocks. **AC:** 04, 06.
6. [x] Ejecutar suite, TypeScript, ESLint, build y `git diff --check`. El desarrollador confirmó la validación visual de 005 y aprobó el resultado (2026-12-01). **AC:** 06, 07 (aprobación visual comunicada; no equivale a evidencias detalladas de cada modalidad).

## Resultados comprobados

- `node --test lib/**/*.test.mjs`: 25 tests aprobados, 0 fallidos.
- `npx tsc --noEmit`: correcto.
- `npm run lint`: correcto.
- `npm run build`: correcto; persiste el aviso conocido de raíz Turbopack por múltiples lockfiles.
- `git diff --check`: correcto.
- Aprobación visual: el desarrollador indica que validó visualmente 005-candidate-notes y aprueba el resultado (2026-12-01). No se atribuyen verificaciones específicas de ambos temas, responsive, teclado o lector de pantalla.
- No se hicieron escrituras reales contra la API. La revisión integral de integración, accesibilidad y cualquier otra comprobación global no ejecutada permanece pendiente para considerar en `006-integration-and-validation`; esta nota no inicia 006 ni declara esos checks superados.
- **Actualización 006 (2026-12-01):** suite integrada 25/25, TypeScript, ESLint, build y diff check pasaron; GET real de notas HTTP 200; POST/DELETE solo con mocks. La verificación manual integrada y accesibilidad específica permanecen pendientes.
