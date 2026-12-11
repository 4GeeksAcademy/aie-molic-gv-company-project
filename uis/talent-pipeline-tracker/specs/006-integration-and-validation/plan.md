# PLAN 006 — Integración y validación

- **Estado:** checks técnicos y documentación de evidencia completados; queda pendiente la validación manual de integración, responsive y accesibilidad antes de declarar cierre integral.
- **Base:** aplicación existente Next.js App Router, React, TypeScript y Tailwind; no añadir dependencias.

## Estrategia

1. Establecer inventario de RF/AC y pendientes consignados en SPEC/TASKS 001–005; guardar estado inicial de Git y evitar perder cambios preexistentes.
2. Inspeccionar rutas, componentes, helpers API, tipos, tests, configuración y READMEs. Contrastar cada flujo, método y payload con REQUIREMENTS, API-REFERENCE y OpenAPI, diferenciando esquemas oficiales de respuestas observadas.
3. Ejecutar revisión integrada mediante tests existentes y nuevos mocks, pruebas controladas de interfaz y, si el entorno/API permite, GET de solo lectura. No realizar POST/PUT/PATCH/DELETE contra API real. Documentar explícitamente cualquier bloqueo de API o navegador.
4. Realizar recorridos manuales en lista, búsqueda/filtros/paginación, detalle, alta, edición y notas; observar navegación y `returnTo`, teclado/foco, estados loading/success/error/empty, recuperación, concurrencia y respuestas obsoletas. Registrar viewports, temas y controles de accesibilidad realmente probados; no inferir aprobación por cobertura automatizada.
5. Verificar .env: `.env.example` existente y correcto, `.env.local` ignorado y ausencia de secretos. Revisar tipos, organización y código redundante; modificar solo correcciones mínimas dentro del alcance si aparece defecto verificable, solicitar aprobación si requiere cambiar comportamiento o ampliar alcance.
6. Ejecutar suite completa, `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check`; registrar salidas, incluidas advertencias. No suprimir warnings ajenos salvo autorización/corrección necesaria.
7. Actualizar README.md (inglés) y README.es.md (español), Memory Bank y estados/checklists SDD según resultados reales. Preparar resumen de cierre con evidencias y pendientes; no hacer commit.

## Riesgos y decisiones

- La API puede no estar disponible o tener datos cambiantes; GET solo verifica lectura y no demuestra escrituras. Los resultados de escritura se cubren con fetch mocks.
- OpenAPI deja respuestas de lista/notas parcial o totalmente observadas; reportar diferencias sin convertir observaciones en contrato oficial.
- Aprobaciones visuales previas son generales para sus entregas; no cuentan como evidencia específica de teclado, contraste, viewport, tema o lector de pantalla si no se registró el check.
- No hay rúbrica visual adicional en REQUIREMENTS.md; usar DESIGN.md y criterios ya aprobados, sin inventar requisitos de evaluación.
- Si aparece una funcionalidad no solicitada o se requiere refactor amplio, dejarla como issue/pendiente y pedir autorización; no introducir mejoras oportunistas.
- La verificación no implica aprobación final del producto. El desarrollador revisa evidencia y aprueba el cierre después de presentarla.

## Archivos previstos

- Solo en `uis/talent-pipeline-tracker/`: `README.md`, `README.es.md`, documentos `specs/001`–`006` estrictamente necesarios para registrar evidencia, además de correcciones mínimas de código/tests autorizadas por esta SPEC si la implementación falla un criterio. La revisión inicial no cambia código.
- `memory-bank/progress.md` del repositorio: actualizar al concluir, con evidencia comprobada y pendientes claramente separados.
- No modificar otros proyectos, dependencias, lockfiles o backend.
