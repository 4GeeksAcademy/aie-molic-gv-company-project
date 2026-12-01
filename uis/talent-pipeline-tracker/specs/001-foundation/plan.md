# PLAN 001-foundation — Fundamentos de TrackFlow Talent

- **Estado:** plan aprobado y ejecutado para `001-foundation`; fase cerrada tras la aprobación visual del usuario y las verificaciones técnicas registradas. Ver [TASKS](tasks.md) para evidencia y pendientes de validación granular trasladados a `006-integration-and-validation`.
- **Fuente normativa:** [SPEC](spec.md).
- **Destino:** `uis/talent-pipeline-tracker/`.
- **Autorización:** la implementación de esta fase fue autorizada y está cerrada. No autoriza iniciar `002-candidate-explorer`, instalar paquetes, realizar llamadas API mutantes ni modificar archivos fuera del alcance aprobado.

## 1. Resumen y comprobación de entrada

La aplicación ya existe como Next.js App Router. La entrega implementará bases de configuración y estructura, contratos TS y transporte compartido, tema/layout y componentes base, preservando las versiones/dependencias actuales. No migrará a otra versión de Tailwind ni agregará bibliotecas.

### Línea base observada

| Elemento            | Estado observado                                                                                             | Consecuencia prevista                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `package.json`      | Next 16.4.6, React 19.3.0, Tailwind 4.3.3, TS 5, ESLint 9; scripts `dev`, `build`, `start`, `lint`.          | Conservar versiones y scripts; verificar TypeScript con mecanismo disponible sin agregar dependencias.                       |
| `app/`              | `layout.tsx`, `page.tsx`, `globals.css` son la plantilla inicial Next; idioma inglés/Geist y contenido demo. | Sustituir solo los archivos de app autorizados en implementación.                                                            |
| `next.config.ts`    | `cacheComponents: true`, `partialPrefetching: true`, regla CSS de Turbopack.                                 | Preservar configuración; confirmar compatibilidad según docs Next instaladas antes de modificar cualquier opción.            |
| `tsconfig.json`     | `strict: true`, `moduleResolution: bundler`, alias `@/*`.                                                    | Reutilizar alias y strict; no relajar opciones.                                                                              |
| `eslint.config.mjs` | Configuración Next Core Web Vitals y TypeScript.                                                             | Ejecutar `npm run lint` sin añadir reglas/dependencias en esta fase.                                                         |
| `.gitignore`        | Ignora `.env*`, incluyendo `.env.local`.                                                                     | Aplicar excepción mínima `!.env.example`; mantener ignorados `.env.local` y otros archivos de entorno sensibles.             |
| OpenAPI             | Esquemas de entrada/salida de candidaturas; algunas respuestas GET no tienen schema completo.                | Modelos GET pueden basarse en respuestas verificadas de API-REFERENCE, marcados como observados y validados antes de usarse. |
| Diseño              | `DESIGN.md` aprobado; capturas Stitch existentes y sin modificar.                                            | Seguir el diseño y verificar visualmente la fidelidad a capturas durante implementación.                                     |

## 2. Decisiones técnicas propuestas

| ID   | Decisión                                                                                                                                                                                                                                                        | Motivo / límite                                                                                                                                  |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| P-01 | Conservar Next App Router, React, TS y Tailwind tal como están.                                                                                                                                                                                                 | Stack observado y autorizado por producto; sin actualización ni paquete nuevo.                                                                   |
| P-02 | Arquitectura aprobada: `app/` rutas/layouts; `components/layout/` shell/navegación; `components/ui/` UI reutilizable; `types/` tipos de entidades/requests/responses; `lib/api/` HTTP; `lib/config/` configuración; `lib/domain/` constantes, valores y labels. | Una sola fuente para cada tipo y responsabilidad; no colocar tipos duplicados en `lib/domain/`.                                                  |
| P-03 | `NEXT_PUBLIC_API_URL` y `.env.example` son obligatorios; el ejemplo contiene `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`. Ajustar `.gitignore` con excepción mínima para `.env.example`.                                                 | `NEXT_PUBLIC_*` no lleva secretos; `.env.local` y demás archivos sensibles siguen ignorados.                                                     |
| P-04 | Un cliente pequeño sobre `fetch`, `async`/`await`; utilidades para query y parseo; error de transporte común con status/mensaje seguro; no automatizar reintentos de mutaciones.                                                                                | Cubrir estados HTTP y facilitar UX posterior. No incluir reglas de negocio o manejo de formularios.                                              |
| P-05 | Mantener todos los modelos TypeScript bajo `types/`; constantes, unions de dominio y etiquetas bajo `lib/domain/`.                                                                                                                                              | Evitar duplicación; valores incoming desconocidos se manejan sin exponer identificadores crudos.                                                 |
| P-06 | Crear modelos de respuesta observados para las estructuras GET verificadas en API-REFERENCE, claramente diferenciados de esquemas oficiales; validarlos antes de uso mediante parsers locales sencillos.                                                        | No inventar campos. La carencia de schema completo no bloquea los GET documentados ni convierte las observaciones en contrato oficial.           |
| P-07 | Tokens CSS semánticos en `app/globals.css` compatibles con Tailwind 4 `@theme`; modos claro/oscuro por atributo/clase raíz.                                                                                                                                     | Configuración Tailwind actual usa `@import "tailwindcss"`; no reintroducir directivas Tailwind 3 ni `tailwind.config.js`.                        |
| P-08 | Selector Claro/Oscuro/Sistema, persistencia en `localStorage`, elección inicial del sistema operativo. Implementar mediante solución propia mínima y estrategia de inicialización SSR/client aprobada por docs Next 16.                                         | No dependencia externa. Evitar lectura de storage durante render server o divergencias de hidratación.                                           |
| P-09 | Usar inicialmente solo layout raíz de App Router; `RootLayout` declara `lang="es"`, metadatos, CSS global y shell. No crear route groups innecesarios.                                                                                                          | Mantiene estructura sencilla; no incluir perfiles/auth ni métricas.                                                                              |
| P-10 | Componentes compartidos presentacionales con props accesibles; sin store global.                                                                                                                                                                                | El estado de cada futura vista se mantiene local/servidor según su SPEC; no anticipar decisiones de data fetching.                               |
| P-11 | Pruebas específicas del cliente HTTP con mocks de `fetch`, usando herramientas nativas/disponibles en el proyecto; sin framework nuevo ni escrituras en API compartida.                                                                                         | Cubrir composición con endpoint que empieza `/` preservando `/tracker/api/v1`, query encoding, HTTP error, red, JSON inválido y respuesta vacía. |
| P-12 | Usar `npm run lint`, `npm run build` y TypeScript compiler invocado con la instalación existente si está disponible (`npx tsc --noEmit` solo si no provoca descarga).                                                                                           | No cambiar package scripts durante documentación ni descargar ejecutables.                                                                       |

## 3. Arquitectura y archivos futuros

Rutas propuestas relativas a `uis/talent-pipeline-tracker/`:

| Ruta                                                 | Responsabilidad                                                                                           | Tratamiento futuro                                                                                  |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `app/layout.tsx`                                     | Metadatos, `lang="es"`, proveedores/estructura global imprescindibles.                                    | Modificar, conservando convenciones verificadas de Next 16.                                         |
| `app/page.tsx`                                       | Entrada temporal/base de la app, navegación a módulos aún no implementados.                               | Reemplazar plantilla por un estado inicial neutro de foundation; no implementar explorer.           |
| `app/globals.css`                                    | `@import "tailwindcss"`, tokens claro/oscuro, tipografía Inter/fallback, foco y estilos globales mínimos. | Modificar usando Tailwind 4, evitando CSS de componentes duplicado.                                 |
| `components/layout/*`                                | Sidebar/nav, header/breadcrumb, selector de tema, skip link.                                              | Crear componentes pequeños y semánticos.                                                            |
| `components/ui/*`                                    | Button, Field base, Badge, Loading, Feedback, EmptyState.                                                 | Presentacionales; sin dependencia o lógica de dominio innecesaria.                                  |
| `lib/config/env.ts`                                  | Lectura/validación de `NEXT_PUBLIC_API_URL`.                                                              | Crear; fallback y error de configuración explícitos.                                                |
| `types/records.ts`, `types/notes.ts`, `types/api.ts` | Entidades, inputs/responses y tipos de transporte/dominio API.                                            | Tipos en una única ubicación; respuestas observadas identificadas y validadas.                      |
| `lib/domain/status.ts`, `lib/domain/stage.ts`        | Valores, constantes y etiquetas españolas.                                                                | Crear; no replicar tipos de entidad aquí.                                                           |
| `lib/api/http.ts`                                    | Composición URL/query, fetch, parseo y error común.                                                       | Crear; sin endpoint-specific UX, reintentos mutantes o escritura real durante pruebas.              |
| `.env.example`                                       | URL base exacta de ejemplo sin secreto.                                                                   | Obligatorio; versionable mediante excepción mínima de ignore.                                       |
| `.gitignore`                                         | Protección de variables locales.                                                                          | Añadir solo excepción `!.env.example`; confirmar `.env.local` y otros archivos sensibles ignorados. |

No se enumeran rutas funcionales posteriores ni se crea documentación fuera de `specs/001-foundation/` en esta fase documental.

## 4. Estrategia de tema e hidratación

1. Definir tokens semánticos del DESIGN: canvas, surface, surface-raised, nav, texto, borde, marca, feedback y foco, con valores light/dark.
2. El modo `system` resolverá `prefers-color-scheme`; la preferencia explícita `light`/`dark` se guardará localmente.
3. No acceder a `window`/`localStorage` durante renderizado de servidor. Consultar docs Next 16 y aplicar mecanismo compatible para evitar flash y mismatch, verificándolo manualmente; no usar `suppressHydrationWarning` como solución automática sin justificar.
4. El selector tendrá nombre accesible, estado seleccionado, teclado y funcionamiento sin cargar APIs. Cambiar tema no requiere navegación ni alterar datos.
5. Verificar recarga, preferencia de sistema, cambio de preferencia explícita, ausencia de FOUC visible e hidratación limpia en build y navegador.

## 5. Estrategia API y límites del contrato

- `.env.example` debe contener exactamente `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`. El constructor URL debe conservar `/tracker/api/v1` aunque endpoint inicie con `/` (evitar semántica de `new URL('/records', base)` que elimina el path base). Codificar path/query de forma segura.
- Función base recibe URL/método/headers/body opcional y devuelve resultado tipado. Distinguir respuestas oficiales de tipos basados en GET observado; validar estructuras observadas antes de uso. No inventar campos ni detener integración GET por falta de schema formal. Manejar `204` y cuerpo vacío antes de intentar JSON.
- Si `response.ok` es falso, construir error HTTP conservando status y texto seguro; no asumir que error body siempre es JSON ni exponer stack.
- Capturar errores de red y JSON malformado por separado o normalizarlos con causa interna, sin comunicar éxito falso.
- No introducir Axios ni capa global de cache/store. No realizar requests de escritura durante pruebas; pruebas usan mocks de `fetch`.
- `RecordOut` tiene los campos confirmados en SPEC. `RecordCreate` requiere `full_name`, `email`, `phone`, `position`, `experience_years`; `linkedin_url`/`cv_url` son opcionales/null. `RecordPatch` se limita por decisión de producto a status/stage.
- `NoteCreate.content` es no vacío. Modelar las respuestas GET verificadas en API-REFERENCE como observadas y validadas, no como esquemas oficiales; `notes` observado en respuesta de lista no se muestra en listado.
- Estados conocidos y etiquetas: `received`/Recibida, `in_progress`/En proceso, `selected`/Seleccionada, `discarded`/Descartada. Etapas: `pending`/Pendiente de revisión, `review`/En revisión, `personal_interview`/Entrevista personal, `technical_interview`/Entrevista técnica, `offer_presented`/Oferta presentada. Valores técnicos nunca se usan como etiqueta visible.

## 6. Diseño del layout y componentes

- **Shell:** sidebar TrackFlow, cabecera compacta, breadcrumb con último elemento no enlazado, selector de tema y main fluido.
- **Navegación:** Candidaturas y Nueva candidatura son entradas de producto aprobadas; hasta que existan las rutas, mostrar estado provisional honesto o controles deshabilitados accesiblemente. Ningún enlace navegará a una ruta inexistente/404 ni mostrará registros ficticios. Sin login, perfil, organización, notificaciones o conteos KPI.
- **Responsive:** escritorio con sidebar; tablet/móvil con drawer accesible. En modo drawer, gestionar Escape, cierre al navegar y foco de retorno; evitar trapping salvo que se implemente como diálogo modal conforme a patrón accesible.
- **Shared UI:** botón primario/secundario/destructivo con acciones solo cuando existan; campo con label persistente; badge con texto; Loading/Feedback/EmptyState reutilizables. Estados genéricos no deben insinuar que ya hay fetch activo.
- **Visual:** Inter; paleta/Tokens de DESIGN.md; no trasladar del Stitch match score, recruiter assignment, KPIs, auditoría, login, acciones de mensajes/entrevista, Kanban o bulk operations.
- **Logo:** copiar SVG originales necesarios desde `uis/website/` a `public/` de Talent Pipeline Tracker, preservando contenido y proporciones; no alterar archivos ni el proyecto corporativo. Comprobar manualmente fidelidad contra capturas Stitch durante implementación.
- **Accesibilidad:** `lang="es"`, landmarks, skip link, foco visible, targets cómodos, texto alternativo, teclado y contraste de ambos temas. No depender solo del color.

## 7. Secuencia de implementación propuesta

1. Revisar documentación instalada de Next 16 relevante a App Router, layout, metadata, CSS/Tailwind, client components e hidratación; verificar Node/dependencias existentes y baseline Git.
2. Crear `.env.example` obligatorio y ajustar `.gitignore` con excepción mínima; mantener secretos locales ignorados.
3. Crear tipos únicos en `types/`, valores/labels en `lib/domain/`, configuración en `lib/config/` y cliente HTTP en `lib/api/`, con pruebas de mocks sin red real.
4. Definir tokens Tailwind 4 y layout raíz; reemplazar plantilla inglesa/Geist por base española/Inter, integrando SVG originales copiados a `public/`.
5. Implementar selector de tema y navegación responsive con placeholders/deshabilitados para rutas pendientes; probar teclado/hidratación/FOUC y fidelidad visual manual a capturas.
6. Añadir componentes UI comunes de foundation, evitando contenido de funcionalidades posteriores.
7. Ejecutar typecheck, lint, build; probar tema y viewport; registrar resultados. Si el build exige cambio de configuración Next, detenerse y revisar docs/solicitar aprobación en vez de aplicar un workaround especulativo.

## 8. Validación planificada

| Área             | Método futuro                                                                      | Condición                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Configuración    | Revisar `.env.example`, `.gitignore`, variables en build y ausencia de secretos.   | URL configurable documentada; `.env.local` ignorado; ningún secreto en bundle.                 |
| Tipos            | `tsc --noEmit` con binario ya instalado (sin descarga) o mecanismo local aprobado. | Tipos strict sin errores; validar que scripts actuales no se alteraron.                        |
| Lint             | `npm run lint` desde app.                                                          | Sin errores ESLint nuevos.                                                                     |
| Build            | `npm run build` desde app.                                                         | Compilación Next 16 correcta; sin asumir resultado antes de ejecutar.                          |
| Cliente HTTP     | Tests con mocks de `fetch` usando herramientas nativas/disponibles.                | Prefijo con endpoint `/`, query encoding, error HTTP/red/JSON inválido/vacío; cero escrituras. |
| Tema/hidratación | Navegador local: claro/oscuro/sistema, persistencia, recarga y consola.            | Sin FOUC perceptible/mismatch atribuible al tema.                                              |
| Responsive       | Viewports 320, 375, 768, 1024, 1280 y 1440 px; orientación móvil.                  | Shell utilizable, sin overflow de página ni controles cortados.                                |
| Accesibilidad    | Recorrido teclado, foco, nombres, contraste medido en ambos temas.                 | Criterios FND-12; no se considera aprobada por inspección estática únicamente.                 |
| API              | Solo mocks/respuestas controladas.                                                 | No POST/PUT/PATCH/DELETE ni escrituras contra el backend compartido.                           |

## 9. Verificaciones de implementación pendientes / traspaso a 006

Las comprobaciones técnicas de TypeScript, ESLint, build y transporte HTTP, además de la configuración del entorno, están registradas como pasadas en [TASKS](tasks.md). El usuario aprobó la validación visual general. Para no inferir resultados que no fueron confirmados por separado, `006-integration-and-validation` deberá registrar individualmente:

1. Viewports 320, 375, 768, 1024, 1280 y 1440 px; overflow y orientación móvil.
2. Recorrido de teclado, Escape/cierre del menú móvil, foco de apertura y retorno.
3. Contraste medido en ambos temas y estados de UI.
4. Persistencia tras recarga, cambio de preferencia del sistema, FOUC y consola/hidratación en navegador.
5. Fidelidad visual frente a Stitch, sin modificar las capturas.

La aprobación visual general de `001-foundation` queda registrada; no se presenta como evidencia de cada punto anterior. No iniciar la siguiente fase funcional antes de su autorización.
