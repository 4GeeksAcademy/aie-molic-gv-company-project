# TASKS 001-foundation — Fundamentos de TrackFlow Talent

- **Estado:** Fase 001-foundation completada e implementación aprobada por el usuario, incluida la validación visual general. No iniciar 002-candidate-explorer hasta nueva autorización.
- **Especificación:** [spec.md](spec.md)
- **Plan técnico:** [plan.md](plan.md)
- **Convención:** IDs estables `FND-Txx`; tareas secuenciales con dependencias explícitas. Implementar solo después de aprobación de SPEC/PLAN/TASKS.

## 1. Restricciones de ejecución

- Trabajar exclusivamente en `uis/talent-pipeline-tracker/` y en las rutas de la sección 3 que sean aprobadas.
- Antes de escribir código, leer las guías pertinentes de Next 16 instaladas bajo `node_modules/next/dist/docs/` desde el directorio de la app.
- No instalar paquetes, cambiar versiones, modificar API/backend, hacer llamadas mutantes, alterar otros proyectos ni realizar commits.
- No implementar explorer, detalle, formularios de candidatura, notas ni operaciones funcionales posteriores.
- `.env.example` es obligatorio y versionable con excepción mínima en `.gitignore`; mantener `.env.local` y otros archivos sensibles ignorados.
- Pruebas de API con `fetch` mockeado/local; nunca crear/modificar/eliminar datos del backend compartido.

## 2. Tareas

| ID      | Tarea                                           | Dependencias     | Requisitos / aceptación              | Archivos previstos                                                           | Criterio de cierre                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------- | ----------------------------------------------- | ---------------- | ------------------------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FND-T01 | Confirmar baseline y guías Next 16              | —                | RNF-01, AC-08                        | Sin cambios iniciales; consulta `node_modules/next/dist/docs/`               | Registrar guías relevantes y estado de Git/dependencias; confirmar que el árbol preexistente no se modifica accidentalmente. **Completada:** guías locales `03-layouts-and-pages`, `05-server-and-client-components`, `11-css`, `13-fonts`, `14-metadata-and-og-images`; baseline `tsc --noEmit` OK; no cambios iniciales de código/deps (solo SPEC/PLAN/TASKS preexistentes).                                                           |
| FND-T02 | Configurar entorno público de API               | FND-T01          | FND-02, RNF-03, AC-02                | `lib/config/env.ts`; `.env.example`; excepción mínima `.gitignore`           | **Completada.** `.env.example` contiene exactamente `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`; `git check-ignore -v` confirmó que el ejemplo no se ignora y `.env.local` sí. Sin secretos añadidos.                                                                                                                                                                                                             |
| FND-T03 | Crear tipos de dominio y etiquetas              | FND-T01          | FND-03–FND-05, AC-03, AC-04          | `types/records.ts`, `types/notes.ts`, `types/api.ts`; `lib/domain/*`         | **Completada.** Tipos strict, valores/labels y parsers implementados; `tsc --noEmit` pasó en la validación final. Las respuestas GET observadas se distinguen del contrato oficial.                                                                                                                                                                                                                                                      |
| FND-T04 | Implementar cliente fetch base                  | FND-T02          | FND-06, FND-07, RNF-04, RNF-05       | `lib/api/http.ts`                                                            | **Completada.** Conserva el prefijo `/tracker/api/v1`, codifica query y maneja JSON, vacío/204, HTTP, red y JSON inválido; validado mediante las pruebas controladas de FND-T05.                                                                                                                                                                                                                                                         |
| FND-T05 | Verificar transporte con respuestas controladas | FND-T03, FND-T04 | AC-05, AC-09                         | Pruebas específicas con mocks de `fetch`, tooling nativo/disponible          | **Completada.** `node --test lib/api/http.test.mjs`: 4/4 pruebas pasaron, cubriendo prefijo/query, JSON, vacío/204 y errores HTTP/red/JSON. `fetch` fue simulado; sin red real ni escrituras al backend compartido.                                                                                                                                                                                                                      |
| FND-T06 | Definir tokens y estilos globales               | FND-T01          | FND-08, FND-12, RNF-06, RNF-07       | `app/globals.css`                                                            | **Completada.** Tokens y estilos de foundation implementados; el usuario aprobó la validación visual general. Medición de contraste por tema/estado queda para 006.                                                                                                                                                                                                                                                                      |
| FND-T07 | Actualizar layout y metadatos base              | FND-T01, FND-T06 | FND-10, FND-12, AC-07                | `app/layout.tsx`                                                             | **Completada.** Layout y metadatos implementados; `npm run build` pasó. Comprobaciones específicas de consola/hidratación en navegador quedan para 006.                                                                                                                                                                                                                                                                                  |
| FND-T08 | Construir navegación y shell responsive         | FND-T07          | FND-10, FND-12, AC-07                | `components/layout/*`; `app/page.tsx`                                        | **Completada.** Shell base y placeholders honestos implementados; aprobación visual general registrada. Resultados individuales de viewports y recorrido de teclado/foco quedan para 006.                                                                                                                                                                                                                                                |
| FND-T09 | Implementar selector de tema persistente        | FND-T06, FND-T07 | FND-08, FND-09, AC-06                | `components/layout/theme-*` o módulo equivalente                             | **Completada como entregable de foundation.** Selector claro/oscuro/sistema y persistencia implementados; no se afirma una verificación manual individual de recarga, cambio del sistema, FOUC o hidratación. Registrar esas comprobaciones en 006.                                                                                                                                                                                      |
| FND-T10 | Crear controles UI compartidos                  | FND-T06          | FND-11, FND-12, AC-07                | `components/ui/*`                                                            | **Completada.** Controles base de foundation implementados; comprobaciones manuales granulares de teclado/contraste se trasladan a 006.                                                                                                                                                                                                                                                                                                  |
| FND-T11 | Integrar logotipo local aprobado                | FND-T07          | FND-10, AC-07                        | SVG originales copiados a `public/` desde `uis/website/`, componentes layout | **Completada.** SVG locales copiados sin alteración y previamente comparados byte a byte; aprobación visual general de foundation registrada. No se afirma una comparación individual documentada con cada captura Stitch; mantenerla en 006.                                                                                                                                                                                            |
| FND-T12 | Validar compilación, lint y responsive          | FND-T02–FND-T11  | RNF-01, RNF-02, RNF-06–RNF-08, AC-08 | Sin cambios por defecto; cualquier corrección limitada a rutas aprobadas     | **Completada para esta fase.** En la validación técnica final pasaron `tsc --noEmit`, `npm run lint` y `npm run build`; el build prerenderizó `/` y `/_not-found` y mostró el aviso conocido de dos lockfiles. El usuario aprueba el resultado de la validación visual general. No se atribuyen resultados a pruebas manuales individuales no confirmadas; registrar esas comprobaciones pendientes para 006-integration-and-validation. |
| FND-T13 | Revisar scope y trazabilidad de entrega         | FND-T12          | AC-01–AC-09                          | Solo archivos de foundation aprobados                                        | **Completada.** Entrega limitada a foundation dentro de `uis/talent-pipeline-tracker/`, sin cambios de dependencias/lockfiles ni escrituras API; trazabilidad AC→tareas mantenida. Pendientes manuales no confirmados se trasladan a 006-integration-and-validation. No se inicia 002-candidate-explorer.                                                                                                                                |

## 3. Inventario de archivos previsto

### Evidencia posterior de integración (Hito 3 / SPEC 006)

Suite final de la aplicación: 25/25 tests; TypeScript, ESLint, build y diff check pasaron. GET list/detail/notes devolvieron HTTP 200 y las escrituras se cubrieron con mocks. La validación 006 no sustituye los checks manuales pendientes ya enumerados en FND-T06–FND-T12: contraste por tema/estado, consola/hidratación, viewports, teclado/foco, tema de sistema/FOUC y comparación visual. La fase foundation conserva su estado de implementación aprobado; no se declaran esas verificaciones individuales como superadas.

Solo cuando la SPEC y el plan reciban aprobación, candidatos a creación/modificación:

```text
uis/talent-pipeline-tracker/
├── .env.example                         # Crear, sin secretos
├── .gitignore                            # Ajuste mínimo: excepción .env.example
├── app/
│   ├── layout.tsx                       # Modificar: español, metadata, shell
│   ├── page.tsx                         # Modificar: punto de entrada neutral
│   ├── globals.css                      # Modificar: tokens Tailwind 4
├── components/
│   ├── layout/                          # Crear: shell, navegación, tema
│   └── ui/                              # Crear: controles compartidos
├── types/
│   ├── records.ts                       # Crear: tipos de candidaturas
│   ├── notes.ts                         # Crear: tipos de notas
│   └── api.ts                           # Crear: respuestas/transportes observados
└── lib/
    ├── api/http.ts                      # Crear: transporte
    ├── config/env.ts                    # Crear: configuración pública
    └── domain/                           # Crear: valores/constantes y etiquetas
```

Las pruebas de transporte usan mocks de `fetch` y herramientas nativas/disponibles. No se autoriza `package.json`, lockfiles o instalación de runner como parte de esta propuesta. `.gitignore` recibe solo la excepción mínima para versionar `.env.example`; no cambiar otras reglas.

## 4. Matriz de trazabilidad AC → tareas

| Criterio SPEC                                                | Tareas que lo satisfacen                             |
| ------------------------------------------------------------ | ---------------------------------------------------- |
| AC-01 — separación de módulos y sin pantallas posteriores    | FND-T03, FND-T04, FND-T07, FND-T08, FND-T10, FND-T13 |
| AC-02 — configuración pública y `.env.local` ignorado        | FND-T02, FND-T12, FND-T13                            |
| AC-03 — tipos y límites de contrato                          | FND-T03, FND-T05, FND-T12                            |
| AC-04 — labels y no mostrar crudos                           | FND-T03, FND-T10, FND-T12                            |
| AC-05 — transporte y manejo de errores/respuestas            | FND-T04, FND-T05, FND-T12                            |
| AC-06 — tema, persistencia e hidratación                     | FND-T06, FND-T07, FND-T09, FND-T12                   |
| AC-07 — shell/componentes accesibles y sin pantallas futuras | FND-T06–FND-T11, FND-T12                             |
| AC-08 — typecheck/lint/build y validación registrada         | FND-T01, FND-T12, FND-T13                            |
| AC-09 — sin escritura API real                               | FND-T05, FND-T12, FND-T13                            |

## 5. Orden de entrega y bloqueos

Ruta crítica: `FND-T01 → FND-T02/T03/T06 → FND-T04/T07 → FND-T05/T08/T09/T10/T11 → FND-T12 → FND-T13`.

Bloqueos que deben escalarse antes de ampliar alcance:

- Si documentación Next 16 contradice el patrón de tema/layout propuesto, actualizar PLAN y solicitar aprobación antes de workaround.
- Respuestas GET documentadas en API-REFERENCE se pueden modelar como observadas y validar localmente; no presentarlas como contrato oficial ni inventar campos.
- Si no hay ejecutable TypeScript o runner de tests disponible, no permitir descarga de `npx` ni instalar paquetes; reportar limitación y solicitar decisión.
- Copiar únicamente SVG originales necesarios desde `uis/website/` a `public/`; no alterar la web corporativa ni los SVG fuente.
- Si build requiere cambios a `next.config.ts`, dependencias, datos API o alcance de producto, detener tarea y pedir autorización.

## 5.1 Evidencia de cierre y traspaso a 006

- **Aprobación visual:** el usuario confirmó que realizó la validación visual de `001-foundation` y aprobó el resultado, sin especificar resultados individuales por viewport, teclado, contraste, tema o fidelidad Stitch.
- **Verificaciones técnicas registradas:** `tsc --noEmit` pasó; `npm run lint` pasó; `npm run build` pasó y prerenderizó `/` y `/_not-found`; `node --test lib/api/http.test.mjs` pasó 4/4 con `fetch` simulado; `git check-ignore -v` confirmó `.env.example` versionable y `.env.local` ignorado.
- **Observación de build:** Next detectó lockfiles en la raíz y en la app, seleccionó el lockfile raíz como workspace root y emitió un aviso; el build concluyó correctamente. No se modificaron lockfiles ni configuración para suprimirlo.
- **Verificaciones a mantener para `006-integration-and-validation`:** registrar individualmente, cuando se ejecuten, viewports 320/375/768/1024/1280/1440, operación de teclado/foco del menú móvil, contraste medido en ambos temas y estados, persistencia de preferencia, FOUC/hidratación en navegador y fidelidad frente a Stitch. La aprobación visual general no se toma como evidencia de cada comprobación específica.
- La siguiente fase `002-candidate-explorer` no se inicia con este cierre; requiere la revisión/autorización correspondiente.

## 6. Definición de terminado

La implementación futura de esta SPEC solo se considerará lista cuando todas las tareas no bloqueadas estén cerradas, los criterios AC-01–AC-09 estén comprobados con evidencia, lint/build/typecheck hayan sido ejecutados y sus resultados informados, la interfaz de base funcione en ambos temas y tamaños, no existan escrituras API reales ni cambios fuera de alcance, y las limitaciones de contrato OpenAPI estén documentadas. Esta definición no implica que el usuario haya autorizado empezar la implementación.
