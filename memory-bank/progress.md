# Progreso del proyecto

## Hito 3 — 006 Integración y validación (actualizado 2026-12-01)

- REQUIREMENTS.md RF-01–RF-13, criterios de evaluación y referencias API/Design fueron revisados. La UI implementa las rutas para explorar, detalle, alta, edición y notas según el inventario de código y SDD 002–005; esta inspección no equivale a recorrido integral manual.
- Evidencia de lectura real, sin guardar datos personales: `GET /records?page=1&limit=1`, `GET /records/{id}` y `GET /records/{id}/notes` respondieron HTTP 200. El listado expuso el envelope observado y notas en su elemento; ese comportamiento no se eleva a garantía contractual. No se ejecutaron POST/PUT/PATCH/DELETE reales.
- Los tests locales cubren HTTP y lógica de POST, PUT, PATCH y DELETE mediante `fetch` mock. Suite: 25/25; `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check` pasaron. Build emite warning de Next por lockfiles en raíz y app/raíz inferida; no se alteró configuración ni lockfiles.
- `.env.example` versionado contiene solo la URL pública esperada; `git check-ignore -v .env.local` confirma que `.env.local` está ignorado. Barrido limitado de asignaciones habituales tipo secret/password/token no halló coincidencias; no constituye auditoría exhaustiva de secretos.
- Sin defectos comprobados que requirieran cambios de código. README inglés y español se actualizaron. No se añadieron dependencias, commits ni pushes.
- Pendiente de aprobación final: recorridos manuales integrales en navegador; viewports 320/375/768/1024/1280/1440; tema de sistema, persistencia/FOUC; teclado/foco y lector de pantalla; medición de contraste WCAG en ambos temas/estados; comparación visual con Stitch. La aprobación visual previa por hitos se conserva, pero no sustituye estas pruebas específicas. Ver [`TASKS 006`](../uis/talent-pipeline-tracker/specs/006-integration-and-validation/tasks.md).
- La matriz de REQUIREMENTS.md §9 fue trasladada a TASKS 006 con los 10 criterios originales y evidencia/limitación por criterio. Su trazabilidad está completa, pero la demostración UI integrada de varios criterios es parcial: no declarar cumplimiento integral hasta ejecutar los recorridos manuales pendientes.

## Estado actual

### 004 — Gestión de candidaturas (actualizado 2026-12-01)

- Implementadas en `uis/talent-pipeline-tracker/` las rutas de alta `/candidates/new` y edición `/candidates/[id]/edit`, formulario compartido, precarga GET, POST/PUT mediante el cliente existente y enlaces desde listado, sidebar y detalle. `PATCH` de estado/etapa permanece separado.
- Validación: `experience_years` se conserva como texto mientras se edita y solo acepta entero no vacío; PUT forma el `RecordCreate` completo con valores precargados y no incluye `status`/`stage`. POST ambiguo no se reintenta y muestra aviso para evitar duplicados.
- Evidencia: suite Node con mocks pasó (21 tests); `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check` pasaron. Build emite aviso de Next sobre múltiples lockfiles/raíz inferida. Sin escrituras API reales, dependencias nuevas, commits ni pushes.
- El desarrollador confirmó haber validado manualmente los formularios de alta y edición y aprobó el resultado (2026-12-01). No se atribuyen otras verificaciones manuales (temas, responsive, teclado o lector de pantalla) sin confirmación específica.
- Registrar en `006-integration-and-validation` las validaciones de integración/globales aún pertinentes. `005-candidate-notes` no se inició. En esta actualización solo se modificó documentación; no se modificó código fuente ni se realizó commit.

### 005 — Notas de candidatura (actualizado 2026-12-01)

- Implementada en `uis/talent-pipeline-tracker/`: consulta, creación y eliminación de notas dentro del detalle, con validación de contenido, prevención de escrituras simultáneas, confirmación de borrado y GET obligatorio después de escrituras confirmadas. Los fallos ambiguos se reconcilian con GET sin repetir escrituras; se distingue una escritura confirmada de un fallo posterior de refresco.
- Verificación automatizada: `node --test lib/**/*.test.mjs` pasó (25 tests, 0 fallidos); `npx tsc --noEmit`, `npm run lint`, `npm run build` y `git diff --check` pasaron. Build mantiene el aviso de raíz Turbopack inferida por múltiples lockfiles. No se realizaron escrituras reales en la API.
- El desarrollador confirmó haber validado visualmente `005-candidate-notes` y aprobó el resultado (2026-12-01). No se atribuyen pruebas manuales específicas de ambos temas, responsive, teclado o lector de pantalla, al no haberse informado individualmente.
- Considerar en `006-integration-and-validation` la verificación global de integración, accesibilidad y demás validaciones pendientes que correspondan; no se inició 006 ni se declara superada ninguna prueba no realizada. Sin commit en esta actualización.

### Playground interno de utilidades (2026-11-17)

- Implementado con autorización explícita del desarrollador en `uis/backoffice/trackflow-playground/`: Overview, Inventory, Shipments, Carriers, Validations y Reports sobre datos sintéticos efímeros, invocando el paquete real `@repo/trackflow-utils`.
- Validación ejecutada: build local Vite/Tailwind correcto (aviso `caniuse-lite` desactualizado); `npm --prefix packages/trackflow-utils run typecheck` correcto; `npm --prefix packages/trackflow-utils test` correcto (6 archivos, 78 tests). Preview de producción respondió HTTP 200 (`text/html`, 18,399 bytes) y contenía marcadores esperados. Escaneo estático limitado de fuentes no encontró llamadas explícitas a `fetch`, XHR, URLs HTTP(S) ni APIs comunes de persistencia; esto no es una auditoría de tráfico. `git diff --check` no reportó problemas en cambios rastreados.
- El desarrollador confirmó manualmente en navegador que se muestran logo y tarjetas resumen, funcionan navegación, filtros/controles, Inventory, Shipments, Carriers, Validations, Reports y «Restablecer demo». D011 (responsive y accesibilidad/teclado exhaustivos), D012 (cotejo independiente de retornos de cada función) y D013 (cierre integral, incluida auditoría de red) permanecen abiertas; ver límites en [TASKS Playground](../specs/003-domain-models/demo/tasks.md).
- Control estático confirmó que las 19 funciones están importadas e invocadas (19/19), sin que esto constituya cotejo funcional de cada valor devuelto. La SPEC y el PLAN quedaron actualizados como aprobados/implementados dentro del alcance autorizado.
- Documentación de la aplicación: [README](../uis/backoffice/trackflow-playground/README.md); resumen técnico y limitaciones en [Playground](trackflow-playground.md). No hubo commit, push, merge ni PR.

### Hito 003 — utilidades de dominio (2026-11-17)

- `packages/trackflow-utils/` contiene modelos y 19 funciones TypeScript para colecciones, búsqueda, transformaciones y validaciones. `src/index.ts` expone los modelos/tipos y la API funcional.
- Verificación final T028–T032: `npm --prefix packages/trackflow-utils test` pasó (6 archivos, 78 tests); `npm --prefix packages/trackflow-utils run typecheck` pasó con la configuración estricta del paquete. Hay pruebas explícitas de no mutación en todas las familias; revisión estática no encontró I/O ni escrituras a entradas.
- `packages/trackflow-utils/README.md` describe instalación y comandos locales reales. T028–T032 están marcadas completas en [TASKS 003](../specs/003-domain-models/tasks.md); T033 permanece pendiente y no se ha hecho commit, push ni PR.
- Decisiones QA acotadas: QA-02/03/04 (empates en las funciones con decisión específica)/05/06/07/08 aprobadas en los términos registrados en TASKS 003. QA-01, QA-04 (empates de `sortProductsByStock`/`sortCarriersByReliability`), QA-09 y QA-10 permanecen abiertas; las conductas no especificadas (por ejemplo datos runtime malformados y SKU de solo espacios) no se infieren ni se declaran aceptadas.
- **Documentación bilingüe:** convención verificada y aplicada: `specs/003-domain-models/utils/requirements.md` es la versión inglesa y `requirements.es.md` la española. SPEC, PLAN y TASKS enlazan ahora las rutas correctas; no se modificó el contenido de los requisitos ni se restauró ningún archivo obsoleto.

## Estado vigente — 2026-10-26

- **SPEC 001 — Landing:** implementada y aprobada históricamente con limitaciones registradas en el README del website; el historial de TASKS 001 contiene entradas contradictorias y aún debe reconciliarse. La aprobación anterior no acredita automáticamente la entrega actual.
- **SPEC 002 — Formulario:** `application.html` y `validation.js` implementados: cuatro etapas de campos, resumen (quinto paso), validaciones V-01–V-12, validación en tiempo real, reinicio de formulario y envío simulado. La política de privacidad real (DP-01) queda pendiente; no existe backend ni recepción real de solicitudes.
- **Estilos:** restaurados visualmente tras recompilar Tailwind CLI 3.4.17 con la opción obligatoria `-c ./uis/website/tailwind.config.js`. Comando en [README del website](../uis/website/README.md#compilación-de-tailwind-css).
- **Evaluación 4Geeks:** pendientes las pruebas manuales finales de reset/validación en tiempo real y accesibilidad, Lighthouse actualizado de la versión entregable, captura, URL pública del Codespace y descripción/PR. Hay evidencia histórica Lighthouse del 2026-10-25 (móvil 80, escritorio 99), que no sustituye una nueva medición.
- **Documentación:** reorganización propuesta; no considerar cerrada la revisión documental hasta verificar enlaces y aprobar los cambios.

### Historial anterior

Los apartados fechados a continuación reflejan lo observado en su momento. Las referencias a `application.html` y `validation.js` vacíos son **históricas** y no describen el estado actual.

El repositorio parte de una plantilla con documentación y estructura de carpetas, no de una solución operativa de TrackFlow. `CONTEXT.md` sí contiene el briefing de la empresa, aunque el README raíz todavía lo describe como placeholder.

Existe un paquete compartido con tipos TypeScript genéricos, una plantilla de agente vacía y un script de ejemplo Python/pandas. `uis/website/index.html` contiene la landing estática con sus secciones, estilos utilitarios responsive, metadatos y marcado Organization. No hay aplicación backoffice, backend de TrackFlow ni funcionalidades operativas implementadas.

**Actualización 2026-10-25:** la inspección del HTML confirma que la landing ya incluye servicios, cobertura, beneficios, contacto y footer, además de clases responsive, metadatos y JSON-LD. Tras habilitar el puerto 3000 como público, T040 quedó completada: se verificó sin autenticación la URL HTTPS de Codespaces y recibieron `200` la landing, CSS, JavaScript, las cuatro imágenes WebP, los seis logos SVG y `/application.html` (vacío, 0 bytes). La URL y las implicaciones de exposición temporal constan en el README de la website. [TASKS 001](../specs/001-website/tasks.md) marca ahora T001–T040 y T046 completadas; las auditorías finales aún están pendientes. El mismo documento conserva notas anteriores que contradicen el estado de la implementación (por ejemplo, detenerse en T021 y T036 abierta), por lo que se debe reconciliar antes de declarar aceptado el hito. El formulario no pertenece a este alcance y permanece pendiente de SPEC 002.

**Auditoría conjunta T041+T042, sesión posterior del 2026-10-25:** Chrome/Windows permitió revisar DOM, contenido visual, logo, cuatro enlaces y tres CTA en escritorio/móvil sobre la web local. Los seis accesos por CTA respondieron `200`; formulario y validación siguen vacíos e intactos, sin carga automática desde la landing. LinkedIn se activó; email/teléfonos se cotejaron sin lanzar protocolos. La URL pública de Codespaces devuelve ahora `404`, por lo que las tareas permanecen abiertas; se registró además `/favicon.ico` con `404` para investigar en T047. Evidencia y límites en [Evaluación de la web](../uis/website/README.md). No se modificó la aplicación ni se acepta el hito.

**T043–T045 (2026-10-25):** T043 se marca completada por instrucción expresa del desarrollador tras informar del zoom real 200 % sin verificar; cinco anchos y ambas orientaciones móviles comprobados localmente. T044 sigue parcial: teclado/foco/resize, árbol accesible y contraste normal muestreado correctos; pendientes lector real, activación sin JS, recorrido inverso completo y estados de contraste/foco. T045 sigue parcial: metadatos/JSON-LD cotejados y Schema Markup Validator con 0 errores/advertencias; validación HTML completa pendiente. Evidencias en [Evaluación](../uis/website/README.md). Sin cambios de aplicación ni aceptación global.

El motor de recomendación de transportistas aparece en `company-choice.md` como propuesta personal. Se considera **fase futura**, no tarea inmediata.

## Estado de la documentación

### Reorganización propuesta, pendiente de revisión (2026-10-26)

Se ha preparado una reorganización general de la documentación del monorepo para preparar la entrega a 4Geeks:

- **`uis/README.md` (EN + ES):** Simplificado de ~140 líneas a un índice conciso (~15 líneas) que enlaza a `uis/website/README.md`. Se eliminó la duplicación de instrucciones de setup (Python server, Tailwind, Ports, Codespaces) que estaban copiadas idénticamente en ambos archivos. Nota histórica añadida.
- **`uis/website/README.md`:** Reestructurado completamente con:
  - Visión general y tabla de contenidos
  - Descripción de ambas páginas (landing + formulario multipaso con 5 etapas)
  - Tabla de tecnologías con versiones
  - **Sección de compilación de Tailwind con advertencia explícita del uso de `-c`**
  - Estructura del proyecto (tree)
  - Comandos (compilar, servir, Codespaces)
  - **Sección de entrega a 4Geeks** con artefactos requeridos y plantilla de PR
  - Evaluación completa consolidada (T050, matriz CA, T041–T049)
  - Tabla de documentación relacionada
- **`.agents/rules/trackflow-development.md`:** Añadida subsección "Compilación de Tailwind CSS" que documenta el comando autorizado con la bandera `-c` y la advertencia de no ejecutar sin configuración explícita.

Próximos pasos en documentación:

- Crear `uis/website/docs/audits/lighthouse/` para capturas de auditoría.
- Verificar que los README raíz (`docs/README.md`, `README.md`) no necesitan actualización.

## Siguientes pasos inmediatos

**Prioridad para la entrega actual:** verificar reset y validación en tiempo real en navegador, auditar Lighthouse de nuevo, guardar evidencia y verificar URL pública/PR. Las tareas históricas siguientes siguen registradas para reconciliación documental, sin impedir describir la implementación actual.

1. Reconciliar las casillas de estado, evidencias y notas finales de [TASKS 001](../specs/001-website/tasks.md), que no describen un estado coherente.
2. Restablecer la disponibilidad pública de revisión y completar los pendientes de T041+T042, T044–T045 y T047–T050. T043 queda cerrada con la limitación aceptada del zoom. T040 y T046 figuran completadas históricamente, pero la URL de T040 ya no está disponible en la última comprobación.
3. No declarar el hito aceptado hasta que las auditorías y sus evidencias estén cerradas y el estado de T036 quede consistente. No añadir un formulario funcional a SPEC 001.
4. Crear el directorio `uis/website/docs/audits/lighthouse/` para almacenar capturas de auditoría de la entrega a 4Geeks.

`AGENTS.md`, las reglas y las skills del repositorio ya existen. La foto original `last-mile.webp` contiene borde negro e icono incrustado; no se ha retocado.

## Decisiones e información pendientes

- Confirmar el alcance operativo posterior a la landing, sin adelantar el recomendador.
- Confirmar los datos disponibles, sus responsables, calidad, permisos y posibles integraciones; el repositorio no contiene conjuntos de datos operativos de TrackFlow.
- Para una futura fase del recomendador, acordar señales y criterios de evaluación, restricciones por país/cliente, explicación esperada y si la decisión será una recomendación humana o podrá iniciar acciones tras aprobación.
- Confirmar la arquitectura de futuras aplicaciones y servicios; la landing usa el stack limitado de techContext. FastAPI sigue como recomendación, no como decisión adoptada.
- Resolver la contradicción del briefing: la introducción de `CONTEXT.md` identifica a Thomas Harry como CEO, mientras que la sección de dirección ejecutiva identifica a Daniel Espinoza. Pendiente de confirmar; `CONTEXT.md` permanece sin cambios.

## Criterio para actualizar este archivo

Actualizar el estado solo cuando exista evidencia verificable en el repositorio. Mantener las propuestas, las decisiones confirmadas y las tareas futuras en categorías separadas; no marcar una funcionalidad como implementada por el hecho de que aparezca en el briefing o en un README de plantilla.
