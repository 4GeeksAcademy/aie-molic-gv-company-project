# PLAN 002-candidate-explorer — Explorador de candidaturas

- **Estado:** implementado conforme al plan aprobado. `npm run lint`, `npx tsc --noEmit`, 11 Node tests, `npm run build` y `git diff --check` pasaron; el usuario confirmó GET real HTTP 200 y aprobó visualmente claro/oscuro. Ver [TASKS](tasks.md) para evidencia y validaciones granulares pendientes.
- **Fuente normativa:** [SPEC](spec.md).
- **Destino:** `uis/talent-pipeline-tracker/`.
- **Dependencia:** `001-foundation` implementada; la entrega `003-candidate-detail` aún no existe.

## 1. Enfoque

La página `/` pasa de estado informativo de Foundation a un explorador client-interactive que sincroniza filtros/página con la URL y consulta el backend usando el transporte compartido. Separar la lectura/validación API, el estado de URL y la presentación. El primer render de datos puede ocurrir en cliente; la interfaz debe manejar carga/errores sin fixtures. No se introduce cache/store global.

## 2. Reutilización de Foundation

- `lib/api/http.ts`: `request<T>`, `ApiError`, query y configuración base. Verificar `AbortSignal` de `RequestOptions` ya heredado de `RequestInit`; el plan prioriza pasar `signal` a `request` si el transporte lo soporta sin modificar contrato.
- `types/records.ts`: `RecordOut`; `types/api.ts`: `parseObservedRecordList` / `ObservedRecordList`. El parser valida forma de respuesta observada, no campos de notas adicionales.
- `lib/domain/status.ts` y `stage.ts`: valores y mapas de etiquetas; desconocidos se traducen a fallback seguro sin imprimir datos crudos.
- `components/layout/app-shell.tsx`: shell y tema. Revisar el enlace provisional “Candidaturas” a `/candidaturas`: para esta fase su destino funcional será `/` y no se dejará un enlace roto.
- UI: `Button`, `Field`, `Badge`, `Loading`, `Feedback`, `EmptyState`. Añadir variantes solo si son necesarias; evitar duplicar su semántica.
- `app/globals.css`: tokens existentes, sin repintar la identidad visual.

## 3. Arquitectura propuesta

Archivos propuestos relativos a la app; los nombres podrán afinarse tras aprobación, sin ampliar el alcance:

| Ruta                                                                   | Responsabilidad                                                                                                            |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `app/page.tsx`                                                         | Composición de la página de exploración y boundary Suspense requerido por la API Next elegida.                             |
| `components/candidates/candidate-explorer.tsx`                         | Componente client: lee estado URL, inputs, navegación, debounce, petición, estados y render de resultados.                 |
| `components/candidates/candidate-filters.tsx`                          | Búsqueda, estado, etapa y limpiar; controles accesibles y labels existentes.                                               |
| `components/candidates/candidate-list.tsx`                             | Tabla semántica y presentación móvil equivalente; una acción contextual deshabilitada hasta 003.                           |
| `components/candidates/candidate-pagination.tsx`                       | Anterior/siguiente, página actual y resumen cuando metadata validada está disponible.                                      |
| `lib/candidates/list-records.ts`                                       | Función de dominio/API para pedir `GET /records` con query tipada y aplicar parser Foundation. No crear otro fetch client. |
| `lib/candidates/explorer-query.ts`                                     | Parse/serialización normalizada de `search/status/stage/page`; no confiar en input URL externo.                            |
| `lib/candidates/explorer-query.test.mjs` (o formato local compatible)  | Tests puros de parsing/normalización/serialización usando runner disponible, sin instalar paquetes.                        |
| `lib/candidates/list-records.test.mjs` (o mecanismo de test existente) | Tests de request y parser con `fetch` mockeado, sin red.                                                                   |
| `components/layout/app-shell.tsx`                                      | Ajustar destino activo/etiqueta de nav para la ruta raíz o adaptar navegación solo si hace falta.                          |

No se anticipan endpoints nuevos ni modificaciones a `types/`, parser común o configuración. Si el contrato compartido exige cambio, detenerse y pedir revisión antes de ampliar archivo afectado.

## 4. URL y modelo de estado

Query canónica: `search`, `status`, `stage`, `page`; sin query = búsqueda/filtros vacíos y página 1. Eliminar cualquier `limit` de URL, incluido `limit=20`, mediante normalización con `replace`; en cada llamada API enviar explícitamente `limit=20`. Ningún valor externo altera tamaño y no hay selector. No aceptar status/stage fuera de listas compartidas.

- Fuente de verdad persistente: `useSearchParams`; actualizaciones con `useRouter`/`usePathname` (o `Link` donde aplique), sin `window.location` ni reload.
- Búsqueda: debounce aprobado de exactamente 300 ms. Draft local mientras espera; URL es fuente de verdad del estado efectivo. Confirmar actualiza URL/fetch y resetea page=1.
- Filtros/paginación: actualizar URL inmediatamente desde el snapshot más reciente para no perder cambios rápidos; filtros/búsqueda parten de page=1 y paginar conserva los demás parámetros.
- Normalización: eliminar valores vacíos, `page` no entero o menor que 1, status/stage no válidos; normalizar URL con replace sin loop. Query repetida se reduce a una única forma estable.
- Atrás/adelante y limpiar: sincronizar desde params actuales y cancelar debounce pendiente para que un draft anterior no sobrescriba estado restaurado/limpio; Limpiar también elimina inmediatamente los filtros/termino efectivos de URL, cancela el draft y vuelve a página 1. Cancelar o invalidar petición previa.
- Retorno futuro: construir `returnTo` como ruta local `/` más query serializada, validar prefijo/path antes de cualquier uso por SPEC 003. Esta fase no hace Link a detalle ni route stub.
- Next 16: confirmar documentación instalada para `useSearchParams`, `Suspense`, client components y navegación en rutas dinámicas antes de codificar; no asumir comportamiento de versiones previas.

## 5. Flujo API y concurrencia

1. Obtener snapshot normalizado de URL y convertirlo a query API: `search` no vacío, `status`/`stage` válidos, `page` y siempre `limit=20`.
2. Llamar `request<unknown>('/records', { query, signal })` con `async`/`await`.
3. Validar con `parseObservedRecordList`; errores de transporte/parser se traducen a estado error de UX.
4. Antes de commit de resultado, verificar señal/sequence vigente asociada al query actual. No permitir reemplazo por respuesta vieja.
5. Usar `AbortController` y token monotónico de request; actualizar UI solo si URL/query y secuencia siguen vigentes. Abort no se presenta como fallo. Construir cada cambio desde el estado URL más reciente.
6. No reintentar automáticamente. Botón “Reintentar” repite petición con URL actual.
7. Cambios de query muestran indicador/skeleton apropiado y mantienen contexto de filtros. No afirmar que resultados mostrados corresponden a filtros nuevos mientras llega respuesta; marcar región `aria-busy`.

## 6. Diseño y estados

- Encabezado “Candidaturas” y “Nueva candidatura” visible/deshabilitada hasta 004, sin enlace. Controles Buscar, Estado, Etapa y Limpiar filtros.
- Tabla desktop: Candidato (nombre/email), Puesto, Estado, Etapa, Fecha de candidatura (`applied_at`) y “Ver detalle” deshabilitado hasta ruta `/candidates/[id]` de 003. Móvil: tarjetas equivalentes según DESIGN. Omitir notas/contador.
- Formatear `applied_at` válido en español; fecha ausente/inválida usa fallback neutro o se omite, nunca se inventa.
- Metadata: mostrar página actual y total solo tras parse correcto; anterior/siguiente deshabilitados por límites derivados de `page`, `limit`, `total`. Si `total=0`, diferenciar lista realmente vacía frente a filtros aplicados por texto/params.
- Loading inicial: skeleton de tabla/tarjetas con nombre accesible. Actualización: conservar layout/controls con `aria-busy`; evitar spinner como única señal.
- Error: mensaje español, reintento y no eliminar query seleccionada. Error de parser no revela payload.
- Empty global vs no resultados filtrados: mensajes/acción limpiar distintos.
- Éxito: resultados, contador contextual del API si validado, ninguna felicitación ni métricas de contratación.
- Estado/etapa: badges existentes si sus tonos admiten semántica; etiquetas siempre visibles, fallback sin valor técnico.
- Cumplir DESIGN para tabla/tarjetas, badges semánticos con texto y contraste, filtros etiquetados, estados async, responsive, teclado/foco, WCAG 2.2 AA y temas claro/oscuro/sistema. El usuario aprobó visualmente el resultado claro/oscuro; la revisión granular de teclado, viewports, contraste y referencia se mantiene pendiente hasta contar con evidencia.

## 7. Pruebas propuestas

- Unitarias de URL: válidos/ausentes/inválidos, repetidos, escape, eliminar `limit`, conservar query al paginar y resetear page al filtrar.
- Tests de request mock: endpoint/query, `limit=20` siempre, combinaciones y omisión de vacíos; parser válido/inválido; notas no presentadas.
- Comportamiento UI: debounce 300ms; limpieza e historial cancelan debounce; filtros, paginación y accesibilidad/empty/error. No instalar runner.
- Concurrencia: simular respuesta A lenta seguida de B; asegurar que solo B actualiza UI; abort no tratado como error.
- URL: carga directa, recarga, navegación back/forward y query inválida normalizada.
- Verificación futura: typecheck con TS local, `npm run lint`, `npm run build`; no API mutante. Confirmar manejo de Suspense/CSR según Next 16.
- Manual: desktop y móvil, tema claro/oscuro/sistema, teclado/foco, lector de pantalla básico, contraste y visual de referencia cuando esté disponible.

## 8. Riesgos y decisiones aprobadas

1. `ObservedRecordList` requiere número o string ID de acuerdo con modelo; OpenAPI dice string. No afecta listado, pero es relevante al futuro link de detalle.
2. API response envelope no tipada oficialmente: mantener parser y error seguro ante drift.
3. Decisión aprobada: debounce 300 ms; URL gobierna el estado efectivo y el draft solo vive mientras espera.
4. Decisión aprobada: eliminar `limit` de URL y enviar siempre `limit=20` a API.
5. La captura no pudo comprobarse visualmente en este entorno; DESIGN textual gobierna. El usuario aprobó visualmente el resultado en claro/oscuro; comparación específica con la captura y QA granular quedan pendientes.
6. El mock puede producir respuesta tardía o envelope inválido; ninguna UX debe inventar paginación ni ocultar error.

## 9. Definición de terminado

La fase se completa solo cuando AC-01–AC-11 y EXP-13/14 de SPEC tienen evidencia, el listado usa exclusivamente `GET /records`, query state sobrevive navegación/recarga, no hay ruta rota, pruebas y checks reales pasan, el render es accesible/responsive en ambos temas y el diff queda dentro de rutas aprobadas. La implementación fue autorizada; la aprobación visual general y los checks automatizados constan en TASKS. Las verificaciones manuales granulares aún no evidenciadas pasan a `006-integration-and-validation`.

## 10. Traspaso de validación a 006

Quedan sin evidencia individual: pruebas de viewports concretos y ausencia de overflow, teclado/foco y lectores de pantalla, contraste medido por combinación en ambos temas, tema sistema/persistencia/FOUC-hidratación, comparación con capturas, y flujos UI integrados de URL/history/debounce/filtros/paginación/errores/vacíos. El GET real HTTP 200 y la aprobación visual clara/oscura fueron confirmados por el usuario; no sustituyen esas verificaciones granulares. El detalle, escrituras de negocio y cualquier comportamiento de SPEC posteriores siguen fuera de esta fase.
