# SPEC 001-foundation — Fundamentos de TrackFlow Talent

- **Estado:** aprobada e implementada como fase `001-foundation`; el usuario aprobó el resultado de la validación visual. Las verificaciones manuales granulares no confirmadas se reservan para `006-integration-and-validation`. Este estado no autoriza iniciar `002-candidate-explorer`.
- **Hito:** 3 — Talent Pipeline Tracker.
- **Aplicación:** `uis/talent-pipeline-tracker/`.
- **Idioma de interfaz:** español. Los nombres de campos, valores API y rutas técnicas se conservan literalmente.
- **Fuentes:** [REQUIREMENTS](../../docs/REQUIREMENTS.md), [API-REFERENCE](../../docs/API-REFERENCE.md), [OpenAPI](../../docs/api/openapi.json), [DESIGN](../../docs/DESIGN.md), [contexto del hito](../../docs/CONTEXT-TALENT-PIPELINE.es.md), [referencia visual](../../docs/references/00-design-system.md), instrucciones de aplicación y precedentes SDD del repositorio.

## 1. Propósito y límites

Establecer la base técnica y visual común sobre la que podrán construirse las especificaciones posteriores: configuración de entorno, organización modular, contratos TypeScript para las entidades confirmadas, cliente HTTP de solo lectura/escritura genérico respecto de los recursos aprobados, sistema de temas, layout compartido, componentes visuales base, accesibilidad transversal y procedimientos de validación.

Esta fundación no implementa ni especifica una experiencia funcional completa de listado, búsqueda, filtros, paginación, detalle, formularios de alta/edición, cambios de estado/etapa o gestión de notas. Esas vistas y flujos pertenecen a `002-candidate-explorer` hasta `005-candidate-notes`. No se crean carpetas ni documentos de esas especificaciones en esta entrega.

### Incluido

- Configurar la aplicación existente Next.js App Router, React, TypeScript y Tailwind CSS según el estado real del proyecto.
- Definir una estructura modular mínima para `app/`, `components/layout/`, `components/ui/`, `types/`, `lib/api/`, `lib/config/` y `lib/domain/`, sin añadir librerías.
- Configurar `NEXT_PUBLIC_API_URL`, documentar `.env.example` y mantener `.env.local` excluido del control de versiones.
- Tipar campos/modelos confirmados y respuestas GET verificadas documentadas, distinguiendo contrato OpenAPI de estructuras observadas y validándolas antes de uso.
- Definir un cliente `fetch` con `async`/`await`, URL y query seguras, comprobación de `response.ok`, manejo explícito de errores y cuerpos vacíos.
- Consolidar tokens visuales, tema claro/oscuro/sistema, selector, persistencia local y estrategia de hidratación compatible con App Router.
- Crear layout global con navegación lateral, cabecera/breadcrumbs, responsive y elementos visuales compartidos, sin poblar funcionalidades posteriores.
- Establecer criterios de accesibilidad y validación para implementación futura.

### Fuera de alcance

- Listado/explorador funcional, búsqueda, filtros, paginación o datos de candidaturas visibles.
- Vista de detalle, actualización de `status`/`stage`, formularios de alta/edición y operaciones de notas.
- Acciones masivas, Kanban, métricas, asignaciones, autenticación, roles, backend propio, nuevas integraciones o datos no definidos.
- Ejecutar solicitudes mutantes o de prueba contra el backend compartido; instalar dependencias; cambiar contratos/API; editar otras aplicaciones; commits.

## 2. Fuentes, precedencia y hechos observados

1. Los requisitos aprobados del Hito 3 y el contrato OpenAPI/API prevalecen sobre ilustraciones o textos de Stitch.
2. `DESIGN.md` está aprobado como referencia visual del proyecto: marca TrackFlow, paleta semántica, Inter, temas claro/oscuro/sistema, sidebar, responsive y objetivo WCAG 2.2 AA. Las capturas Stitch permanecen intactas; su fidelidad visual se comprobará manualmente durante implementación.
3. El proyecto actual declara Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3 con `@tailwindcss/turbopack`, TypeScript 5 y ESLint 9. `tsconfig.json` ya configura `strict: true` y alias `@/*`. Scripts actuales: `dev`, `build`, `start`, `lint`; no hay script `typecheck`.
4. `app/layout.tsx`, `app/page.tsx` y `app/globals.css` son la plantilla inicial de Next (Geist, texto inglés y estilos de ejemplo). `next.config.ts` ya habilita `cacheComponents`, `partialPrefetching` y la regla Turbopack CSS. La implementación futura debe evaluar estos ajustes contra las guías locales de Next 16, sin asumir APIs de otras versiones.
5. `.gitignore` excluye `.env*`, incluyendo `.env.local`. Se autoriza y requiere una excepción mínima para versionar `.env.example`; cualquier otro archivo sensible de entorno seguirá ignorado.
6. `.env.example` es obligatorio y contiene literalmente `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`.
7. OpenAPI `3.1.0` declara servidor relativo `/tracker/api/v1`; la base absoluta aprobada por API-REFERENCE es `https://playground.4geeks.com/tracker/api/v1`. Algunas respuestas GET no tienen esquema OpenAPI completo; se permite modelar respuestas verificadas y documentadas en API-REFERENCE, identificándolas como observadas y validándolas antes de uso.
8. Las capturas Stitch no se alteran y su fidelidad visual se revisará manualmente durante implementación.

## 3. Requisitos funcionales de foundation

| ID     | Requisito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FND-01 | La aplicación conservará App Router y esta arquitectura modular sencilla: `app/` rutas/layouts; `components/layout/` estructura compartida y navegación; `components/ui/` componentes reutilizables; `types/` tipos de candidaturas, notas, solicitudes y respuestas; `lib/api/` comunicación HTTP; `lib/config/` configuración; `lib/domain/` constantes, valores y etiquetas españolas. Cada responsabilidad tendrá una única fuente; no se duplicarán tipos entre `types/` y `lib/domain/`. |
| FND-02 | La URL base se configurará mediante `NEXT_PUBLIC_API_URL`. Será obligatorio versionar `.env.example` con `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`; `.env.local` y los demás archivos sensibles seguirán ignorados, con excepción mínima de `.env.example`. No habrá secretos en variables `NEXT_PUBLIC_*`.                                                                                                                                                           |
| FND-03 | `types/` contendrá los tipos TypeScript de candidatura: `RecordOut` con `id`, `full_name`, `email`, `phone`, `position`, `linkedin_url`, `cv_url`, `status`, `stage`, `experience_years`, `notes_count`, `applied_at`, `updated_at`; y `RecordCreate` (cinco campos requeridos, URLs opcionales/null) y `RecordPatch` (solo `status`/`stage` según decisión de producto).                                                                                                                      |
| FND-04 | Se definirán tipos de valor para los estados y etapas del briefing y un mapeo de etiquetas españolas. La interfaz no mostrará los identificadores crudos; `position` y demás textos conservarán el valor API sin traducir ni normalizar. Como OpenAPI los declara `string`, el tratamiento de valores desconocidos debe evitar etiquetas o semántica inventadas.                                                                                                                               |
| FND-05 | `types/` contendrá `NoteCreate.content: string` no vacío y tipos de respuesta. Para respuestas incompletamente definidas por OpenAPI podrán usarse las estructuras GET verificadas y documentadas en API-REFERENCE; se identificarán expresamente como observadas, no como esquemas oficiales, y se validarán antes de utilizarlas. No inventar campos ni bloquear su uso por falta de esquema OpenAPI completo.                                                                               |
| FND-06 | El cliente HTTP común en `lib/api/` utilizará `fetch` y `async`/`await`; construirá URLs conservando el prefijo `/tracker/api/v1` incluso si una ruta endpoint comienza por `/`; codificará query parameters y manejará JSON satisfactorio, `204`/cuerpo vacío, error HTTP, red y JSON inválido.                                                                                                                                                                                               |
| FND-07 | La capa de transporte no decidirá comportamientos de UX de flujos específicos. Las vistas posteriores serán responsables de estados de carga, éxito, error, vacío y recuperación conforme a RF-13; los errores del cliente permitirán esa presentación.                                                                                                                                                                                                                                        |
| FND-08 | Los tokens y componentes comunes reflejarán el diseño aprobado: Inter, paleta semántica corporativa, superficies, bordes, foco y estados; claro, oscuro y sistema; selector accesible y preferencia persistida localmente. El tema no se enviará a la API.                                                                                                                                                                                                                                     |
| FND-09 | La aplicación evitará flash de tema y errores de hidratación en App Router. La estrategia concreta (por ejemplo, inicialización compatible con servidor/cliente) deberá documentarse y probarse contra Next 16 instalado; no se impone una librería externa.                                                                                                                                                                                                                                   |
| FND-10 | El layout raíz de App Router incluirá navegación limitada a «Candidaturas» y «Nueva candidatura», cabecera con contexto/breadcrumbs y selector de tema, área principal responsive y regiones para feedback accesible. No se crearán route groups innecesarios. Los enlaces a funcionalidades no implementadas no causarán 404: usarán estados provisionales honestos o controles temporalmente deshabilitados. No incluirá perfil autenticado, notificaciones ni métricas.                     |
| FND-11 | Componentes visuales reutilizables incluirán, como mínimo, botón, campo/form control base, badge de estado/etapa, indicador de carga, mensaje de error/éxito y estado vacío genérico. Su inclusión no implica construir las pantallas de exploración/detalle/formularios.                                                                                                                                                                                                                      |
| FND-12 | Todos los elementos compartidos deberán admitir teclado, foco visible, nombres accesibles, contraste objetivo WCAG 2.2 AA y reflujo responsive, con texto/íconos además de color para comunicar estados.                                                                                                                                                                                                                                                                                       |

## 4. Requisitos no funcionales y restricciones

- **RNF-01 — Compatibilidad del stack:** no migrar Next, React, Tailwind ni TypeScript ni introducir dependencias. Respetar Tailwind 4 y su configuración actual. Antes de escribir código, leer documentación instalada relevante en `node_modules/next/dist/docs/` desde la app.
- **RNF-02 — Tipado:** mantener `strict` y comprobar tipos. Si no existe script `typecheck`, el plan podrá proponer el comando de verificación sin modificar manifest en esta fase; cualquier script nuevo requerirá revisión explícita.
- **RNF-03 — Seguridad de configuración:** no almacenar credenciales en `NEXT_PUBLIC_*`; esas variables son públicas. `.env.example` no contiene secretos y `.env.local` no se versiona.
- **RNF-04 — Transporte:** sin Axios ni librerías de estado; no registrar payloads sensibles ni mostrar trazas al usuario. No reintentar automáticamente operaciones mutantes desde la capa base.
- **RNF-05 — Separación:** componentes UI no construyen endpoints ni duplican contratos. El módulo API no contiene lógica de presentación ni asume que respuestas `schema: {}` tienen una forma garantizada.
- **RNF-06 — Visual y responsive:** tokens desde `DESIGN.md`; layouts adaptables para escritorio, tablet y móvil, sin overflow global, controles operables por teclado y objetivos táctiles legibles.
- **RNF-07 — Accesibilidad:** objetivo WCAG 2.2 AA, 4.5:1 texto normal y 3:1 texto grande/componentes pertinentes, con contraste medido en ambos temas y estados.
- **RNF-08 — Cambios autorizados:** el alcance de implementación futuro se limita a rutas/archivos enumerados por PLAN/TASKS aprobados; no incluye API, otros proyectos ni nuevas dependencias.

## 5. Criterios de aceptación documental y futura implementación

| ID    | Criterio verificable                                                                                                                                                                                                                                                                             | Trazabilidad                  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| AC-01 | La estructura App Router y módulos comunes separa UI, dominio, configuración y transporte; no crea funcionalidades de otras SPEC.                                                                                                                                                                | FND-01, RNF-05                |
| AC-02 | `.env.example` existe y contiene exactamente `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`; `.gitignore` permite ese archivo y mantiene ignorados `.env.local` y los demás archivos sensibles; no hay secretos en variables públicas.                                       | FND-02, RNF-03                |
| AC-03 | Los tipos de `types/` corresponden a campos/nulabilidad confirmados de `RecordOut`, `RecordCreate`, `RecordPatch` y `NoteCreate`; las respuestas GET observadas están etiquetadas como tales y se validan antes de usarse.                                                                       | FND-03–FND-05                 |
| AC-04 | Las etiquetas para los cuatro estados y cinco etapas coinciden literalmente con el briefing; los valores técnicos no se renderizan como texto de interfaz.                                                                                                                                       | FND-04                        |
| AC-05 | Pruebas con mocks nativos/disponibles comprueban que la composición conserva `/tracker/api/v1` aunque el endpoint empiece por `/`, codifica query parameters y cubre JSON válido, error HTTP, error de red, JSON inválido y respuesta vacía/204; no hay llamadas mutantes al backend compartido. | FND-06, FND-07, RNF-04        |
| AC-06 | Tema claro, oscuro y sistema se selecciona, conserva localmente la preferencia, sobrevive a recarga y no genera flash/hidratación defectuosa en rutas base; no hay dependencia externa nueva.                                                                                                    | FND-08, FND-09                |
| AC-07 | Layout raíz y componentes comunes usan español, tokens del diseño aprobado, navegación responsive, teclado, foco y semántica accesible; enlaces no implementados no generan 404 y no se muestran flujos propios de fases futuras.                                                                | FND-10–FND-12                 |
| AC-08 | Pasan TypeScript, ESLint y build con la configuración disponible; la verificación de entorno/tema/responsive queda registrada con resultados, no asumida.                                                                                                                                        | RNF-01, RNF-02, RNF-06–RNF-08 |
| AC-09 | Las pruebas HTTP usan `fetch` mockeado o respuestas locales controladas y no crean, editan, cambian estado, agregan ni eliminan registros reales.                                                                                                                                                | FND-06, RNF-04                |

## 6. Dependencias, riesgos y decisiones diferidas

- Next 16 introduce cambios incompatibles; la estrategia de layout, metadatos, tema e hidratación debe revisarse en sus docs instaladas antes de implementar.
- Algunas respuestas OpenAPI carecen de esquema completo; las respuestas GET verificadas y recogidas en API-REFERENCE pueden tiparse como observadas, con validación runtime antes de uso y sin presentarlas como contrato oficial.
- `NEXT_PUBLIC_API_URL` se incorpora al bundle cliente; no puede contener secretos ni credenciales.
- La aplicación no tiene hoy script de typecheck ni `.env.example`; la creación de archivos se propone en PLAN, no se ejecuta aquí.
- La fidelidad visual de capturas Stitch se verificará manualmente durante implementación; las capturas permanecerán intactas.
- Dependencia externa API disponible y CORS/autenticación/rate limits no están plenamente caracterizados. No se añade autenticación ni se declara que no existan controles fuera del OpenAPI.
- Tema persistido localmente es preferencia de interfaz solamente, no datos de dominio.
- **Cierre de fase:** TypeScript (`tsc --noEmit`), ESLint (`npm run lint`), build (`npm run build`), cuatro pruebas HTTP con `fetch` simulado y comprobación de ignore para `.env.example`/`.env.local` pasaron según el registro de [TASKS](tasks.md). El build emitió un aviso por múltiples lockfiles, pero terminó correctamente.
- **Pendiente para `006-integration-and-validation`:** pruebas manuales con resultados individualizados para viewports concretos, teclado/foco del menú móvil, contraste medido en ambos temas/estados, persistencia y FOUC/hidratación en navegador, y fidelidad Stitch. La aprobación visual general del usuario no sustituye esos registros específicos.

## 7. Trazabilidad con requisitos del hito

`FND-03–FND-07` establecen los tipos, validación y transporte que habilitan RF-01–RF-13, sin implementar esos flujos. `FND-04` cubre RF-11; `FND-05` cubre los tipos base de RF-06/RF-07; `FND-06–FND-07` habilitan RF-13. `FND-08–FND-12` dan soporte visual y accesible a todas las fases posteriores. Las vistas y operaciones funcionales permanecen asignadas a las SPEC 002–005.
