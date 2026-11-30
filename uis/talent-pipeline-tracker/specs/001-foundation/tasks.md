# TASKS 001-foundation — Fundamentos de TrackFlow Talent

- **Estado:** propuesta de ejecución actualizada con decisiones aprobadas; pendiente de aprobación final y sin tareas implementadas.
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

| ID      | Tarea                                           | Dependencias     | Requisitos / aceptación              | Archivos previstos                                                                             | Criterio de cierre                                                                                                                                                                                                                |
| ------- | ----------------------------------------------- | ---------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FND-T01 | Confirmar baseline y guías Next 16              | —                | RNF-01, AC-08                        | Sin cambios iniciales; consulta `node_modules/next/dist/docs/`                                 | Registrar guías relevantes y estado de Git/dependencias; confirmar que el árbol preexistente no se modifica accidentalmente. No editar código hasta acabar.                                                                       |
| FND-T02 | Configurar entorno público de API               | FND-T01          | FND-02, RNF-03, AC-02                | `lib/config/env.ts`; `.env.example`; excepción mínima `.gitignore`                             | `.env.example` contiene exactamente `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`; `.env.local` y demás archivos sensibles siguen ignorados; sin secretos públicos.                                          |
| FND-T03 | Crear tipos de dominio y etiquetas              | FND-T01          | FND-03–FND-05, AC-03, AC-04          | `types/records.ts`, `types/notes.ts`, `types/api.ts`; `lib/domain/*`                           | Entidades/requests/responses en `types/`, constantes/labels en `lib/domain/`; respuestas GET verificadas marcadas como observadas y validadas antes de uso.                                                                      |
| FND-T04 | Implementar cliente fetch base                  | FND-T02          | FND-06, FND-07, RNF-04, RNF-05       | `lib/api/http.ts`                                                                              | URL preserva prefijo `/tracker/api/v1` aunque endpoint comience `/`; codifica query/path; `async`/`await`; maneja JSON, vacío/204, HTTP, red y JSON inválido.                                                                      |
| FND-T05 | Verificar transporte con respuestas controladas | FND-T03, FND-T04 | AC-05, AC-09                         | Pruebas específicas con mocks de `fetch`, tooling nativo/disponible                            | Cubrir prefijo con endpoint `/`, query encoding, éxito JSON, vacío/204, HTTP no-ok, error de red y parseo inválido; sin framework nuevo, red real ni escrituras al backend compartido.                                              |
| FND-T06 | Definir tokens y estilos globales               | FND-T01          | FND-08, FND-12, RNF-06, RNF-07       | `app/globals.css`                                                                              | Tailwind 4 `@import "tailwindcss"` conservado; tokens claros/oscuros desde DESIGN; Inter con estrategia compatible aprobada; foco visible, reduced-motion y sin directivas/configuración Tailwind 3.                              |
| FND-T07 | Actualizar layout y metadatos base              | FND-T01, FND-T06 | FND-10, FND-12, AC-07                | `app/layout.tsx`                                                                              | `lang="es"`, metadatos TrackFlow Talent, landmarks y layout raíz; sin route group innecesario, Geist remoto ni texto starter; build/hidratación sin warnings nuevos.                                                               |
| FND-T08 | Construir navegación y shell responsive         | FND-T07          | FND-10, FND-12, AC-07                | `components/layout/*`; `app/page.tsx`                                                         | Sidebar/header/breadcrumb/main y navegación aprobada; mobile drawer operable; rutas pendientes usan placeholder honesto o control deshabilitado, nunca 404 ni datos ficticios.                                                     |
| FND-T09 | Implementar selector de tema persistente        | FND-T06, FND-T07 | FND-08, FND-09, AC-06                | `components/layout/theme-*` o módulo equivalente mínimo                                        | Claro/oscuro/sistema, almacenamiento local de preferencia explícita, fallback al sistema; verificación recarga/FOUC/hidratación; sin paquete nuevo y sin estado en API.                                                           |
| FND-T10 | Crear controles UI compartidos                  | FND-T06          | FND-11, FND-12, AC-07                | `components/ui/*`                                                                              | Button, Field base, Badge, Loading, Feedback y EmptyState con semántica/props accesibles; sin controles o lógica de flujos posteriores; mensajes de estado no dependen solo del color.                                            |
| FND-T11 | Integrar logotipo local aprobado                | FND-T07          | FND-10, AC-07                        | SVG originales copiados a `public/` desde `uis/website/`, componentes layout                   | Copiar los SVG necesarios sin alterarlos ni modificar la web corporativa; dimensiones proporcionales y texto alternativo; revisar manualmente fidelidad a Stitch.                                                                  |
| FND-T12 | Validar compilación, lint y responsive          | FND-T02–FND-T11  | RNF-01, RNF-02, RNF-06–RNF-08, AC-08 | Sin cambios por defecto; cualquier corrección limitada a rutas aprobadas                       | Ejecutar typecheck usando binario ya instalado sin descargas, `npm run lint`, `npm run build`; probar viewports, teclado y contraste en ambos temas; registrar resultados reales y bloqueos sin aplicar workarounds no aprobados. |
| FND-T13 | Revisar scope y trazabilidad de entrega         | FND-T12          | AC-01–AC-09                          | Solo archivos de foundation aprobados                                                          | Confirmar cada AC enlazado a una tarea; diff no incluye otras apps, locks o dependencias; cliente no genera escritura real; lista de limitaciones/pendientes actualizada.                                                         |

## 3. Inventario de archivos previsto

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

## 6. Definición de terminado

La implementación futura de esta SPEC solo se considerará lista cuando todas las tareas no bloqueadas estén cerradas, los criterios AC-01–AC-09 estén comprobados con evidencia, lint/build/typecheck hayan sido ejecutados y sus resultados informados, la interfaz de base funcione en ambos temas y tamaños, no existan escrituras API reales ni cambios fuera de alcance, y las limitaciones de contrato OpenAPI estén documentadas. Esta definición no implica que el usuario haya autorizado empezar la implementación.
