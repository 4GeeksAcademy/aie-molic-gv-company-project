# TASKS 005 — Notas de candidatura

- **Estado:** implementación completada; validación automatizada completada. Verificación visual/manual pendiente.
- **Referencias:** [SPEC](spec.md) · [PLAN](plan.md).

## Checklist

1. [x] Revisar contrato/types/parser existente y acordar integración de la sección funcional en detalle; registrar límites de respuesta observada. **AC:** 01, 05.
2. [x] Implementar carga GET, estados loading/vacío/error/reintento y listado exclusivo en detalle, mostrando contenido y fecha. **AC:** 01, 05.
3. [x] Implementar formulario POST con validación no vacío/no whitespace, prevención de duplicados, feedback y conservación del texto ante fallo. **AC:** 02.
4. [x] Implementar DELETE individual con confirmación accesible, prevención de duplicados y actualización del listado. **AC:** 03.
5. [x] Implementar GET obligatorio después de escritura confirmada y reconciliación ante resultado ambiguo sin reintentar escrituras; cubrir GET/POST/DELETE con fetch mocks. **AC:** 04, 06.
6. [x] Ejecutar suite, TypeScript, ESLint, build y `git diff --check`. **Pendiente manual:** revisar visualmente detalle, ambos temas, responsive y flujo de teclado/lector de pantalla; no se marca AC-07 como validado visualmente. **AC:** 06.

## Resultados comprobados

- `node --test lib/**/*.test.mjs`: 25 tests aprobados, 0 fallidos.
- `npx tsc --noEmit`: correcto.
- `npm run lint`: correcto.
- `npm run build`: correcto; persiste el aviso conocido de raíz Turbopack por múltiples lockfiles.
- `git diff --check`: correcto.
- No se hicieron escrituras reales contra la API. La comprobación manual visual y las verificaciones globales de integración de 006 siguen fuera de esta ejecución.
