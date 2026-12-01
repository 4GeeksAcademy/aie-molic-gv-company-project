# TASKS 002-candidate-explorer — Explorador de candidaturas

- **Estado:** implementación funcional completada; checks automatizados repetidos y pasados. El usuario confirma GET real HTTP 200 y aprueba visualmente claro/oscuro. EXP-T11 y EXP-T12 permanecen abiertos por evidencias manuales/integradas pendientes para `006-integration-and-validation`.
- **Especificación:** [spec.md](spec.md)
- **Plan técnico:** [plan.md](plan.md)
- **Base:** `001-foundation` implementada; Next.js App Router 16, React, TypeScript strict, Tailwind 4.

## 1. Restricciones de ejecución

- Implementación futura exclusivamente en app y rutas autorizadas por PLAN; no editar otras apps, backend, Memory Bank ni specs posteriores.
- Antes de escribir código, leer las guías Next 16 instaladas pertinentes a `useSearchParams`, client components, Suspense y navegación App Router.
- No instalar dependencias, modificar lockfiles, introducir store global ni ejecutar POST/PUT/PATCH/DELETE. No fixtures de datos como respuesta de producto.
- Reutilizar transporte, parser/tipos, dominio, shell, tema y UI Foundation; evitar copiar lógica. Cualquier necesidad de cambiar módulos compartidos se debe revisar y aprobar antes.
- No crear la ruta detalle ni enlazar a una ruta que produzca 404. No modificar estado del servidor.
- Ejecutar validaciones que realmente existan y registrar resultados sin asumirlos. No hacer commit.

## 2. Tareas

| ID      | Tarea                                      | Dependencias     | Requisitos / AC                    | Archivos previstos                                                                        | Criterio de cierre                                                                                                                                                                                                                              |
| ------- | ------------------------------------------ | ---------------- | ---------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EXP-T01 | Confirmar baseline y documentación Next 16 | —                | EXP-06/08, AC-04/05                | Sin cambios                                                                               | Registrar guías locales aplicables, scripts/harnesses existentes y estado Git limpio; verificar APIs de URL/Suspense de versión instalada.                                                                                                      |
| EXP-T02 | Definir y probar estado de URL             | EXP-T01          | EXP-05–08, AC-03/04/05/07          | `lib/candidates/explorer-query.ts`, prueba local compatible                               | Parsing/serialización estable; eliminar limit URL, API fija 20, page=1 por defecto, preservar filtros al paginar y cambios atómicos desde URL reciente; historial/limpieza cancela debounce.                                                    |
| EXP-T03 | Implementar función GET tipada y validada  | EXP-T01          | EXP-01/07/10, AC-01/04/07          | `lib/candidates/list-records.ts`                                                          | Usa `request` y `parseObservedRecordList`; envía siempre `limit=20` y query soportada; errores HTTP/red/parser se propagan; no se asume schema oficial.                                                                                         |
| EXP-T04 | Construir filtros accesibles               | EXP-T02          | EXP-03/04/06/08/12, AC-03/04/05/10 | `components/candidates/candidate-filters.tsx`                                             | Input etiquetado, debounce exacto 300ms; cambios/limpieza/historial no pisan estado URL, cancelar draft pendiente donde proceda, selects localizados, reset page=1 y accesibilidad.                                                             |
| EXP-T05 | Crear lista desktop y móvil                | EXP-T03          | EXP-02/11/12/13/14, AC-02/08/10    | `components/candidates/candidate-list.tsx`                                                | Tabla/tarjetas incluyen `applied_at` en fecha española válida (fallback neutro si inválida), badges legibles y campos de DESIGN; omite notas y valores crudos; Ver detalle deshabilitado hasta 003.                                             |
| EXP-T06 | Implementar paginación                     | EXP-T02, EXP-T03 | EXP-05/07/10, AC-03/04/07          | `components/candidates/candidate-pagination.tsx`                                          | Anterior/siguiente conservan filtros y usan siempre 20 por página; URL no retiene limit; bounds solo de metadata validada, accesibles, página mínima 1.                                                                                         |
| EXP-T07 | Integrar petición y estados del explorador | EXP-T02–EXP-T06  | EXP-01/08–10, AC-01/05/06          | `components/candidates/candidate-explorer.tsx`                                            | Carga, éxito, error/reintento, vacío global/filtrado, parser inválido y actualización. Petición obsoleta cancelada/ignorada; no hay error falso por abort; URL efectiva gobierna resultados.                                                    |
| EXP-T08 | Conectar página raíz y navegación          | EXP-T07          | EXP-01/06/11/13/14, AC-01/04/08/09 | `app/page.tsx`; `components/layout/app-shell.tsx` solo si hace falta                      | `/` muestra explorador; “Nueva candidatura” visible deshabilitada hasta 004; nav apunta a raíz; Suspense correcto; sin rutas stub/enlaces 404.                                                                                                  |
| EXP-T09 | Preservar contexto para detalle futuro     | EXP-T02, EXP-T08 | EXP-11, AC-08                      | Helper de retorno en `lib/candidates/explorer-query.ts`; solo UI deshabilitada si procede | Se construye/valida retorno local con filtros y página para uso futuro, sin navegar todavía. No se acepta destino externo ni se implementa detalle.                                                                                             |
| EXP-T10 | Probar query, API y carreras               | EXP-T02–EXP-T07  | AC-01, AC-03–07, AC-11             | Tests locales compatibles de `lib/candidates/*`; mocks `fetch`                            | Tests deterministas de normalización, query, parser válido/inválido, notes ignoradas, debounce y respuestas fuera de orden/cancelación. Cero solicitudes de escritura/red real.                                                                 |
| EXP-T11 | Revisar responsive y accesibilidad         | EXP-T04–EXP-T08  | EXP-12/14, AC-06/10                | Ajustes limitados a componentes EXP aprobados                                             | Verificar tabla, badges, filtros, estados async, responsive desktop/tablet/móvil y temas claro/oscuro/sistema; teclado/foco/labels/aria-busy/contraste. Registrar comprobaciones manuales reales; no afirmar QA visual previo.                  |
| EXP-T12 | Validar herramientas y alcance             | EXP-T01–EXP-T11  | AC-09/11                           | Solo rutas autorizadas, por defecto                                                       | Ejecutar typecheck disponible, `npm run lint`, `npm run build` y pruebas sin instalar paquetes. Revisar diff y `git diff --check`; ninguna escritura API ni archivo ajeno. Si falta runner/herramienta, documentar limitación y pedir decisión. |

## 3. Orden y dependencias

Ruta crítica: `EXP-T01 → EXP-T02/EXP-T03 → EXP-T04/EXP-T05/EXP-T06 → EXP-T07 → EXP-T08/EXP-T09 → EXP-T10/EXP-T11 → EXP-T12`.

Si `request` no acepta `signal` pese a `RequestOptions` basado en `RequestInit`, primero probar secuencia de request local que descarte respuestas viejas. No alterar cliente base sin aprobación expresa; el objetivo de no mostrar respuesta obsoleta permanece obligatorio.

## 4. Matriz de trazabilidad AC → tareas

| Criterio SPEC                                    | Tareas                                      |
| ------------------------------------------------ | ------------------------------------------- |
| AC-01 — listado real y filtros API permitidos    | EXP-T03, EXP-T07, EXP-T08, EXP-T10          |
| AC-02 — campos visibles y notas excluidas        | EXP-T05, EXP-T10                            |
| AC-03 — filtro combinado, debounce, reset página | EXP-T02, EXP-T04, EXP-T06, EXP-T10          |
| AC-04 — URL, restauración, history y validación  | EXP-T02, EXP-T04, EXP-T07, EXP-T08, EXP-T10 |
| AC-05 — concurrencia y cancelación               | EXP-T07, EXP-T10                            |
| AC-06 — estados asíncronos/vacíos accesibles     | EXP-T07, EXP-T11                            |
| AC-07 — paginación basada en envelope validado   | EXP-T02, EXP-T03, EXP-T06, EXP-T10          |
| AC-08 — no 404 y retorno futuro                  | EXP-T05, EXP-T08, EXP-T09                   |
| AC-09 — reuse sin duplicación                    | EXP-T01, EXP-T03, EXP-T05, EXP-T08, EXP-T12 |
| AC-10 — responsive/a11y                          | EXP-T04, EXP-T05, EXP-T06, EXP-T07, EXP-T11 |
| AC-11 — pruebas y checks, sin mutaciones         | EXP-T01, EXP-T10, EXP-T11, EXP-T12          |

## 5. Archivos previstos

```text
uis/talent-pipeline-tracker/
├── app/page.tsx                                 # Modificar: página raíz de explorer
├── components/layout/app-shell.tsx               # Solo si hace falta: navegación a ruta real
├── components/candidates/
│   ├── candidate-explorer.tsx                    # Crear: estado/peticiones/URL
│   ├── candidate-filters.tsx                     # Crear: búsqueda y filtros
│   ├── candidate-list.tsx                        # Crear: tabla/tarjetas sin notas
│   └── candidate-pagination.tsx                  # Crear: navegación de páginas
└── lib/candidates/
    ├── explorer-query.ts                         # Crear: parsing y serialización URL
    ├── list-records.ts                           # Crear: GET /records y parser existente
    └── *.test.mjs o tests compatibles existentes  # Crear solo con herramientas ya presentes
```

No previstos por defecto: `package.json`, lockfiles, `next.config.ts`, parser/types compartidos, tema global, Foundation UI, documentación externa o archivos fuera de la app.

## 7. Checklist individual de seguimiento

Mantener estos IDs sin renombrar; marcar `[x]` solo al completar y conservar las dependencias y trazabilidad indicadas en la tabla de tareas.

- [x] EXP-T01 — Baseline/Next 16 · depende de — · AC-04/05 — guías locales Next 16 y APIs Suspense/URL revisadas; scripts/harness inspeccionados.
- [x] EXP-T02 — Estado URL · depende de EXP-T01 · AC-03/04/05/07 — parser, serializador, normalización y retorno interno cubiertos por tests locales.
- [x] EXP-T03 — GET y parser · depende de EXP-T01 · AC-01/04/07 — GET con `limit=20`, signal y parser observado; tests unitarios usan el parser compartido. GET reales de listado/búsqueda/estado/etapa/combinación/página devolvieron HTTP 200 y envelopes compatibles; solo se registraron estructura/cantidades, sin datos personales.
- [x] EXP-T04 — Filtros · depende de EXP-T02 · AC-03/04/05/10 — filtros etiquetados/localizados y debounce 300 ms; test con reloj controlado demuestra el umbral exacto y cancelación/reprogramación. Filtros adaptados por breakpoints y con controles de ancho completo; aprobación visual general clara/oscura confirmada por el usuario. QA de interacción granular sigue pendiente.
- [x] EXP-T05 — Lista responsive · depende de EXP-T03 · AC-02/08/10 — tabla desktop y tarjetas móvil, fecha/badges semánticos claros/oscuros, sin notas y detalle deshabilitado; contenedor de tabla acota scroll horizontal. Aprobación visual general clara/oscura confirmada por el usuario; no equivale a QA granular de cada viewport.
- [x] EXP-T06 — Paginación · depende de EXP-T02, EXP-T03 · AC-03/04/07 — anterior/siguiente y metadata parseada, conserva estado URL y tamaño API fijo.
- [x] EXP-T07 — Petición y estados · depende de EXP-T02–EXP-T06 · AC-01/05/06 — carga/error/reintento/vacíos y protección AbortController/secuencia implementados; test determinista de promesas fuera de orden confirma que una respuesta antigua no sustituye el resultado actual. Races visuales pendientes QA manual.
- [x] EXP-T08 — Página y navegación · depende de EXP-T07 · AC-01/04/08/09 — `/` integrado con Suspense y navegación al listado real; alta/detalle siguen sin ruta y acciones deshabilitadas.
- [x] EXP-T09 — Retorno futuro · depende de EXP-T02, EXP-T08 · AC-08 — helper valida URL interna y normaliza filtros/página; no se implementa navegación detalle.
- [x] EXP-T10 — Pruebas de query/API/carreras · depende de EXP-T02–EXP-T07 · AC-01/03–07/11 — 11 tests pasan; cubren query/URL, parser compartido con mock de transporte, GET `limit=20`/signal, debounce 300 ms cancelable y resolución fuera de orden. GET real fueron solo lecturas; harness de datos personales no imprime ni guarda registros.
- [ ] EXP-T11 — Responsive/accesibilidad/diseño · depende de EXP-T04–EXP-T08 · AC-06/10 — el usuario aprobó visualmente el resultado de 002 en modo claro y oscuro. Implementados breakpoints, tabla/tarjetas y badges semánticos. No hay evidencia individual de viewports concretos, teclado/foco, etiquetas/aria-busy en ejecución, lector de pantalla, contraste medido ni comparación con captura; registrar esos resultados en `006-integration-and-validation` antes de marcar cerrada.
- [ ] EXP-T12 — Validación/alcance · depende de EXP-T01–EXP-T11 · AC-09/11 — en esta ejecución pasan `npm run lint`, `npx tsc --noEmit`, 11 tests (`node --test lib/api/http.test.mjs lib/candidates/*.test.mjs`), `npm run build` y `git diff --check`; build muestra el aviso conocido de múltiples lockfiles. La solicitud del usuario confirma inspección DevTools de GET real a 4Geeks con HTTP 200, sin aquí registrar combinaciones/fixtures ni inferir pruebas adicionales. No se cierra la tarea hasta resolver evidencia manual pendiente de EXP-T11 y verificar alcance final.

### Traspaso de comprobaciones pendientes a `006-integration-and-validation`

**Actualización 006 (2026-12-01):** suite final 25/25, TypeScript, ESLint, build y diff check pasaron; GET reales limitados a list/detail/notes respondieron HTTP 200. No cambia el estado de EXP-T11 ni permite cerrar EXP-T12: siguen faltando evidencias manuales enumeradas abajo y la revisión integrada final.

- Verificar y registrar viewport por viewport (incluidos 320/375/768/1024/1280/1440 px) que no hay overflow de página y que los filtros/cards/tabla son utilizables.
- Ejecutar teclado/foco para filtros, botones, paginación y controles de navegación; confirmar labels, estados accesibles y `aria-busy` con lector de pantalla o inspección semántica apropiada.
- Medir contraste WCAG 2.2 AA para texto, badges, foco/controles y estados pertinentes en claro y oscuro; la aprobación visual no es una medición.
- Revisar tema sistema, persistencia de preferencia, hidratación/FOUC y cambio de tema en navegador.
- Comparar con referencias visuales disponibles; registrar limitación si la captura de diseño no está disponible.
- En integración, verificar flujos completos de URL/query, back/forward, debounce/cancelación, filtros combinados/paginación, errores, parser inválido y estados vacíos; la evidencia unitaria existente no sustituye las comprobaciones UI end-to-end/manuales ausentes.
- Conservar evidencia segura de DevTools: usuario confirmó GET real con HTTP 200; no guardar ni registrar payloads con datos personales.

La matriz AC → tareas anterior es la trazabilidad normativa. El checklist no añade AC nuevos ni cambia dependencias; solo permite marcar individualmente el avance de cada ID.

## 8. Definición de terminado

Todas las tareas aplicables cerradas; AC-01–AC-11 y EXP-13/14 demostrados; rutas de archivos dentro de aprobación; typecheck/lint/build/tests registrados; visual y teclado revisados; query URL mantiene el contexto y ninguna ruta rota; errores/envelope inválido se presentan con honestidad; ningún dato de nota aparece en lista; ninguna escritura o llamada mutante al backend; ninguna dependencia nueva. La autorización de implementación fue concedida explícitamente por el usuario. Si cambia un supuesto contractual o se necesita ampliar scope, parar y solicitar revisión.
