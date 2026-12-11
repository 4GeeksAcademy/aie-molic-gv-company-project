# Diseño visual — TrackFlow Talent Pipeline Tracker

- **Estado:** aprobado como referencia visual del proyecto; las capturas Stitch se conservarán intactas y su fidelidad se comprobará manualmente durante la implementación.
- **Ámbito:** interfaz interna de gestión de candidaturas. No describe funcionalidades implementadas.
- **Fuentes:** briefings bilingües del Hito 3, [`REQUIREMENTS.md`](./REQUIREMENTS.md), [`API-REFERENCE.md`](./API-REFERENCE.md), [`api/openapi.json`](./api/openapi.json), y referencias Stitch de [`references/`](./references/).
- **Stack objetivo confirmado por la solicitud:** Next.js App Router, React, TypeScript y Tailwind CSS. Este documento no autoriza dependencias nuevas ni modificaciones de código.

## 1. Principios de diseño

1. **Marca corporativa reconocible:** conservar la identidad visual de TrackFlow existente en `uis/website/` y sus variantes de logotipo.
2. **Operación legible:** priorizar candidaturas, filtros y acciones realmente respaldadas por el briefing y la API.
3. **Fidelidad al dominio/API:** no inferir score, idoneidad, asignaciones o métricas; mostrar etiquetas españolas de `status`/`stage` pero mantener intactos los valores enviados y recibidos.
4. **Densidad controlada:** facilitar lectura rápida de más de cien registros sin sacrificar espacios, foco ni legibilidad móvil.
5. **Accesibilidad y estados explícitos:** toda interacción comunica su resultado con texto y estructura, no solo con color.

## 2. Identidad visual de TrackFlow Talent

### Marca y logotipo

La identidad corporativa existente se toma de la web TrackFlow de `uis/website/`: azul marino profundo, azul corporativo, acentos cian/turquesa y marca tipográfica TrackFlow. Se reutilizará el SVG local existente más adecuado al fondo: `assets/logos/trackflow-horizontal-dark.svg` en superficies claras y `assets/logos/trackflow-horizontal-light.svg` en cabeceras oscuras. El símbolo solo (`trackflow-symbol-*`) puede usarse en el rail compacto o favicon. No recrear, recolorear ni rasterizar los originales. Incorporar la variante aprobada como recurso local de la aplicación, respetando sus proporciones y texto alternativo; el uso no implica dependencias remotas.

La aplicación se identifica como **TrackFlow Talent** y el nombre de producto puede acompañar el logotipo en texto. No debe añadirse como si fuera un logo oficial separado.

### Paleta y tokens semánticos

Se armonizan tokens estructurales del diseño Stitch con la marca de la web. Los colores neutros cálidos y el sistema alternativo más azul/lavanda de la referencia de diseño quedan subordinados a la identidad ya publicada. La tabla define tokens semánticos para ambas apariencias; badges de negocio tienen su asignación propia más abajo.

| Token                 | Claro     | Oscuro    | Uso                                                                          |
| --------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| `canvas`              | `#F6F5F1` | `#0B1120` | Fondo general, compatible con el marfil corporativo y la base oscura Stitch. |
| `surface`             | `#FFFFFF` | `#152238` | Paneles, tabla, formularios y diálogos.                                      |
| `surface-raised`      | `#F0F3F7` | `#1E2F4D` | Hover, selección y elementos elevados.                                       |
| `nav`                 | `#03142E` | `#03142E` | Navegación de marca persistente.                                             |
| `text-primary`        | `#03142E` | `#F1F5F9` | Texto y encabezados principales.                                             |
| `text-secondary`      | `#526578` | `#B7C4D5` | Metadatos y ayuda.                                                           |
| `border`              | `#D7DEE7` | `#2F4568` | Bordes y separadores.                                                        |
| `brand-primary`       | `#0758BD` | `#2F7DE1` | Acción principal, enlaces y selección activa.                                |
| `brand-primary-hover` | `#06295D` | `#4B8CE8` | Hover de acción principal.                                                   |
| `brand-accent`        | `#00CFFF` | `#06C4DC` | Indicador de foco/selección; acento con moderación.                          |
| `success`             | `#137547` | `#6EE7B7` | Confirmación de operación, acompañada de texto/icono.                        |
| `warning`             | `#9A5B00` | `#FCD34D` | Aviso no bloqueante.                                                         |
| `danger`              | `#B42318` | `#FCA5A5` | Error y acción destructiva; siempre con texto.                               |
| `focus-ring`          | `#0758BD` | `#00CFFF` | Anillo visible de foco con offset.                                           |

No usar acentos turquesa como color de grandes bloques ni como única distinción de estado. Las combinaciones finales de tokens deberán verificarse con medición de contraste antes de implementar; este documento define la intención, no declara una auditoría WCAG ejecutada.

### Badges semánticos de estado y etapa

El badge muestra siempre la etiqueta española exacta del contexto, nunca el valor crudo API. Un punto/icono puede complementar el texto, no sustituirlo. Se usan bordes y fondos de baja saturación compatibles con ambos temas.

| Dominio | Valor API             | Texto visible         | Tratamiento claro                 | Tratamiento oscuro                 |
| ------- | --------------------- | --------------------- | --------------------------------- | ---------------------------------- |
| Estado  | `received`            | Recibida              | Azul pálido / texto azul oscuro   | Azul profundo / texto azul claro   |
| Estado  | `in_progress`         | En proceso            | Ámbar pálido / texto ámbar oscuro | Ámbar oscuro / texto ámbar claro   |
| Estado  | `selected`            | Seleccionada          | Verde pálido / texto verde oscuro | Verde profundo / texto verde claro |
| Estado  | `discarded`           | Descartada            | Gris pálido / texto gris oscuro   | Gris profundo / texto gris claro   |
| Etapa   | `pending`             | Pendiente de revisión | Neutro frío                       | Neutro profundo                    |
| Etapa   | `review`              | En revisión           | Azul pálido                       | Azul profundo                      |
| Etapa   | `personal_interview`  | Entrevista personal   | Violeta tenue                     | Violeta profundo                   |
| Etapa   | `technical_interview` | Entrevista técnica    | Cian tenue                        | Cian profundo                      |
| Etapa   | `offer_presented`     | Oferta presentada     | Verde pálido                      | Verde profundo                     |

El color ayuda a escanear, pero texto legible, forma y etiqueta permanecen disponibles. No se representa `discarded` como “archivado” ni se renombran estados. Valores futuros/desconocidos se presentan como **Estado no reconocido**/**Etapa no reconocida**, sin imprimir identificadores técnicos, y sin asignar semántica inventada.

### Tipografía y jerarquía

- **Familia:** Inter para toda la interfaz: coincide con el sistema Stitch de Talent y mantiene continuidad con la tipografía de interfaz de la web corporativa. No cargar una fuente nueva ni cambiar la política de fuentes existente sin revisión de configuración.
- **Título de pantalla:** 24–32 px, semibold/bold, line-height 1.25.
- **Título de sección/panel:** 18–20 px, semibold, line-height 1.4.
- **Nombre en fila/detalle:** 15–18 px, semibold.
- **Texto de interfaz:** 14–16 px, regular, line-height 1.45–1.6.
- **Metadatos/ayuda:** mínimo 12 px; no usar tamaño pequeño para instrucciones o errores esenciales.
- Cifras alineadas con figuras tabulares cuando estén disponibles; no enfatizar cifras de KPI que no pertenezcan al alcance.

### Espaciado, bordes, sombras e iconografía

- Escala base de 4 px: 4, 8, 12, 16, 24, 32 px. Márgenes principales de 24 px en escritorio y 16 px en móvil.
- Controles de 8 px de radio; paneles y tarjetas de 12 px; diálogos hasta 16 px. Evitar cápsulas excepto indicadores compactos cuando mejoren la lectura.
- Bordes de 1 px en paneles/campos; sombra discreta solo para menú emergente, diálogo y superficie flotante. La estructura se expresa principalmente con fondos y bordes.
- Iconografía lineal, consistente y acompañada de etiqueta en acciones importantes. No codificar acciones solo con icono; proporcionar nombre accesible y foco.

## 3. Sistema de temas

- Todo el producto y todas las vistas están disponibles en **modo claro y oscuro**, aunque Stitch solo muestre algunas combinaciones.
- Selector persistente **Claro / Oscuro / Sistema** en la cabecera, con nombre accesible y estado seleccionado perceptible. “Sistema” sigue la preferencia del sistema operativo.
- Persistir la elección del usuario en almacenamiento local del navegador cuando se implemente; la preferencia no forma parte del modelo de API ni se sincroniza con el servidor. Si no existe selección, usar la preferencia del sistema.
- Evitar destello al cargar: el tema inicial debe aplicarse antes de mostrar la interfaz, según mecanismo compatible con App Router a definir durante SPEC/implementación. No se elige aquí biblioteca.
- Mantener tokens semánticos para canvas, superficies, textos, bordes, acciones, éxito, aviso, error y foco; no invertir colores de forma mecánica.
- Contraste objetivo WCAG 2.2 AA: 4.5:1 para texto normal, 3:1 para texto grande y componentes/estados gráficos relevantes. Verificar ambos temas y estados hover/focus/disabled, incluidos badges y feedback.

## 4. Layout general

### Navegación lateral

- Escritorio: sidebar de marca fija de aproximadamente 240 px, reducible a rail de iconos solo si se conservan etiquetas accesibles. Fondo azul marino, logotipo claro y estado activo indicado por texto, forma y acento.
- Navegación limitada a vistas incluidas: **Candidaturas** (listado), **Nueva candidatura** (alta). El detalle y edición se abren desde una candidatura; no son módulos inventados del menú.
- Sin avatar, usuario conectado, rol, organización seleccionable ni acción de cerrar sesión: no hay autenticación/gestión de usuarios en alcance.
- Tablet/móvil: menú lateral en drawer/modal accesible, activable desde botón “Menú”; al navegar se cierra y el foco vuelve al contenido apropiado.

### Cabecera, breadcrumbs y contenido

- Cabecera compacta con título de contexto, breadcrumb (por ejemplo, `Candidaturas / Detalle de candidatura`) y selector de tema. No mostrar notificaciones, perfil autenticado ni métricas operativas.
- Área principal fluida, máximo aproximado de 1440 px, con margen 24 px escritorio y 16 px móvil. Contenido con encabezado, acciones primarias y paneles de lectura.
- Breadcrumbs son enlaces excepto el último elemento, que identifica la vista actual; no duplicar navegación como control de acción.
- La navegación entre vistas usa enlaces/acciones coherentes con App Router; los filtros y búsqueda no deben requerir recarga completa según requisito.

## 5. Diseño de pantallas

### Listado de candidaturas

- Encabezado “Candidaturas” y acción primaria “Nueva candidatura”. No incluir tarjetas KPI, totales de contratación o embudos salvo el total/paginación devueltos por la API y mostrados como información de listado.
- Barra de herramientas con búsqueda por nombre/email, selector de estado, selector de etapa y acción para limpiar filtros. Estados/etapas muestran etiquetas españolas; valores `status`/`stage` se envían sin cambios.
- Tabla con columnas esenciales: **Candidato**, **Puesto**, **Estado**, **Etapa** y acción **Ver detalle**. “Candidato” muestra `full_name` y email como dato secundario; no hace falta agregar datos no requeridos. `position` se muestra exactamente como API.
- La lista puede incluir `notes_count` si se considera útil y proviene de la respuesta, pero nunca muestra contenido, extractos ni previews de notas. La decisión visual base es omitir incluso el contador para mantener el listado limpio y no exponer una zona de notas fuera de detalle.
- Paginación basada en `page`, `limit`, `total` solo si aparecen realmente en respuesta; controles anterior/siguiente, página actual y tamaño de página solo dentro del soporte API (no asumir máximo). Mantener filtros al paginar.
- No usar Kanban como vista por defecto: el contrato y criterio piden un listado; vista tabla prioriza escaneabilidad y paginación sin acciones de arrastre no documentadas.

### Detalle de candidatura

- Encabezado con nombre, breadcrumb, puesto original, email y acciones “Editar candidatura” y retorno al listado.
- Panel de datos de candidatura: email, teléfono, puesto, años de experiencia, URL de LinkedIn/CV cuando existan, fecha de aplicación/actualización si están presentes y estados/etapas con etiqueta española.
- Selectores de estado y etapa en el detalle con guardado explícito; una actualización usa `PATCH` solo con `status`/`stage`. Feedback visible mientras guarda, al guardar correctamente o al fallar; en error se conserva el valor previo o se permite reintentar sin comunicar éxito falso.
- Sección “Notas internas” integrada en el detalle: lista cronológica solo con los datos que el endpoint entregue; formulario para agregar contenido; eliminación individual con diálogo de confirmación y feedback/error. No inventar autor, avatar, tipo de entrevista, etiquetas de llamada, edición ni orden si API no los da.
- No mostrar auditoría, evaluación ni historial de cambios. `updated_at` no se convierte en un historial.

### Alta de candidatura

No existe mock específico; reutiliza la misma composición, campos, orden y estilos del formulario de edición. Título “Nueva candidatura”; campos `full_name`, `email`, `phone`, `position`, `experience_years` obligatorios y `linkedin_url`, `cv_url` opcionales. Los requeridos se marcan con texto/asterisco explicado y sus etiquetas.

- CTA “Registrar candidatura” y acción secundaria “Cancelar”. Enviar mediante POST conforme a `RecordCreate`.
- Validación local acorde al contrato: requeridos y formato de email; no inventar límites o reglas de teléfono/años/URL no documentados. El feedback de validación se asocia al campo.
- Tras alta confirmada, presentar mensaje de éxito y opción de abrir el detalle o volver al listado; no asumir redirección como resultado API. En error conservar los datos para corrección/reintento.

### Edición de candidatura

Reutiliza formulario de alta, precargado con los datos recuperados del detalle y con título “Editar candidatura”. Incluye los mismos campos de `RecordCreate`; valores opcionales null pueden quedar vacíos y deben representarse de forma que no se conviertan accidentalmente en texto inventado.

- CTA “Guardar cambios”; cancelación vuelve al detalle sin enviar.
- `PUT` requiere el body completo según el esquema `RecordCreate`; el formulario mantiene todos los campos obligatorios y preserva `position` y los valores originales sin traducción/normalización. `PATCH` no se utiliza para editar el perfil.
- Mostrar estado de guardado, éxito y error; no cerrar formulario ni borrar cambios sin éxito confirmado.

## 6. Componentes visuales reutilizables

- **Botones:** primario azul corporativo para acción principal; secundario contorneado; destructivo para eliminar; deshabilitado con contraste identificable. Altura táctil recomendada mínima 44 px en móvil.
- **Campos y selectores:** label persistente, ayuda/ejemplo solo cuando proceda, indicador requerido, borde/estado de error y asociación con mensaje. No usar placeholder como única etiqueta.
- **Tabla:** encabezados semánticos; filas con área de acción visible; hover no debe ocultar botones esenciales. En móvil se transforma en tarjetas de resumen o filas con desplazamiento local claramente indicado.
- **Buscador y filtros:** controles etiquetados, borrar filtros; búsqueda con icono decorativo y botón accesible para limpiar. No exigir atajo de teclado no acordado.
- **Badges:** etiquetas localizadas de estado/etapa, contraste verificado y texto visible.
- **Paginación:** botones con nombres accesibles, estado deshabilitado, posición actual anunciada.
- **Formularios:** agrupaciones “Datos personales y contacto” y “Experiencia y enlaces”; campos en orden estable entre alta/edición.
- **Notas internas:** bloque dentro del detalle, contenido de texto plano, fecha si disponible; formulario de nota y control eliminar por elemento. No atribuir autor no disponible.
- **Diálogos:** confirmación explícita al eliminar nota, botón cancelar y acción destructiva nombrada. Debe gestionarse foco, Escape y retorno del foco; no añadir eliminación de candidaturas.
- **Feedback:** alerta/estado en texto para éxito, error y validación; regiones dinámicas anunciables a tecnología asistiva. Errores de API no deben exponer detalles sensibles o stack.
- **Iconos:** complementan la acción con nombre accesible; conjunto visual consistente sin añadir dependencia confirmada.

## 7. Estados de interfaz

Cada flujo asíncrono de listado, detalle, actualización, alta, edición y notas contempla los estados pertinentes; no se posponen a integración final.

- **Cargando:** indicador y texto “Cargando candidaturas/detalle/notas…”; controles afectados muestran progreso y evitan envíos duplicados. Usar `aria-busy`/anuncio adecuado sin bloquear navegación innecesariamente.
- **Éxito:** resultado visible y mensaje breve, por ejemplo “Cambios guardados” o “Nota añadida”; mensajes no afirman éxito antes de respuesta satisfactoria.
- **Error y reintento:** mensaje en español con acción “Reintentar” cuando la operación sea repetible; en escritura preservar contenido del formulario/nota y explicar si el cambio no pudo confirmarse. No inventar clasificación de errores HTTP no documentada.
- **Listado vacío:** ilustración/ícono opcional no engañoso y texto neutral “No hay candidaturas disponibles”; CTA de alta si resulta apropiado.
- **Búsqueda sin resultados:** “No se encontraron candidaturas con estos filtros” y acción para limpiar búsqueda/filtros; distinguirlo de lista vacía global.
- **Validación:** mensaje asociado y foco al primer campo inválido al enviar; preservar valores válidos. Reglas adicionales no declaradas se dejan fuera.
- **Eliminar nota:** confirmación identifica que se elimina una nota y ofrece cancelar/confirmar; después mostrar éxito o error, manteniendo la nota si no se confirma el borrado.
- **Datos opcionales ausentes:** representar “No indicado” o no mostrar el campo, nunca crear valores ficticios.

## 8. Diseño responsive

- **Escritorio (≥1280 px):** experiencia principal; sidebar fija/collapsible, tabla completa y detalle en página propia. Usar área de contenido fluida.
- **Tablet (768–1279 px):** navegación lateral en drawer; filtros se permiten en una barra que envuelve o panel plegable; tabla conserva columnas prioritarias y permite scroll horizontal local solo si no puede reordenarse como tarjetas.
- **Móvil (<768 px):** navegación drawer, una columna y botones/controles cómodos para toque. Tabla pasa a tarjetas con nombre/email, puesto, badges de estado/etapa y enlace al detalle; no ocultar acciones funcionales. Formularios a ancho completo con una columna, botones apilables y mensajes de error visibles.
- En detalle, datos pasan a bloques verticales; notas ocupan el ancho disponible. Diálogos se convierten en panel casi a pantalla completa cuando el viewport lo requiera.
- Respetar zoom, reflow y textos largos españoles; evitar alturas fijas que corten etiquetas o posiciones.

## 9. Accesibilidad

- Objetivo WCAG 2.2 AA; contrastes especificados arriba sujetos a verificación real por combinación/estado.
- Estructura con landmarks, jerarquía de encabezados, tabla con encabezados asociados y enlaces/botones semánticos.
- Recorrido completo por teclado, orden lógico, foco visible de al menos 2 px y sin trampas (salvo gestión modal correctamente cerrable).
- Labels visibles y programáticos; errores vinculados al campo; instrucciones y campos obligatorios comunicados en texto.
- `status` y `stage` no se distinguen únicamente por color: etiquetas completas en español siempre visibles.
- Mensajes dinámicos se anuncian de forma no intrusiva; loading/busy y resultados de filtros correctamente expuestos.
- Objetivos táctiles de 44×44 px recomendados para acciones móviles; iconos decorativos se ocultan a lector de pantalla, funcionales tienen nombre accesible.
- Respeto a `prefers-reduced-motion`; transiciones no indispensables y breves.

## 10. Diferencias entre Stitch y diseño definitivo

Las capturas y `00-design-system.md` son dirección visual, no fuente de nuevos requisitos de producto. Se conserva su lenguaje de SaaS de alta legibilidad, estructura lateral, tabla/ficha, superficies, badges, formularios, tema claro/oscuro y jerarquía. Se ajustan o excluyen los siguientes elementos:

| Elemento de referencia                                                         | Decisión final                                                                                | Motivo                                                                                                                                       |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Tarjetas KPI, conteos de contratación y métricas del pipeline                  | Excluidas; solo puede mostrarse la paginación/total devuelto por API en contexto del listado. | No hay endpoints o requisitos de KPI; no inventar métricas.                                                                                  |
| Match %, evaluación de competencias, puntajes técnicos o gráficos de idoneidad | Excluidos.                                                                                    | No existen campos ni reglas de evaluación en API/briefing.                                                                                   |
| Auditoría, timeline de cambios o historial de actividad                        | Excluidos.                                                                                    | No existe endpoint/contrato de auditoría; `updated_at` no es historial.                                                                      |
| Reclutador asignado, avatar, equipo, ubicación por candidatura                 | Excluidos.                                                                                    | No están respaldados por campos de candidatura.                                                                                              |
| Login, perfiles, roles, menú de usuario y gestión de acceso                    | Excluidos.                                                                                    | No solicitado; OpenAPI no declara auth y no se infieren mecanismos.                                                                          |
| Kanban, arrastrar/soltar, acciones masivas                                     | Excluidos del alcance inicial.                                                                | El flujo requerido es listado y filtros; acciones no están soportadas por contrato/requisitos.                                               |
| Acciones de enviar mensaje, programar entrevista/prueba o rechazar             | Excluidas.                                                                                    | No hay endpoints de mensajería, calendario ni acción de selección adicional. Los cambios permitidos son status/stage con `PATCH`.            |
| Filtros por ubicación, vacante, fuente, experiencia, equipo, puntuación        | Excluidos.                                                                                    | No documentados en API ni requisitos; mostrar todas las candidaturas disponibles.                                                            |
| Avatares, fuente/canal, disponibilidad, salario, notas con autor o categorías  | Excluidos salvo dato respaldado por API (contenido y fecha observables de notas).             | Campos no presentes o contrato de respuesta no tipado; no inventar atributos.                                                                |
| Campos “seniority”, “requisition ID”, días en etapa, ofertas/salario           | Excluidos.                                                                                    | No forman parte de los campos API descritos.                                                                                                 |
| Atajo `⌘K`, multiselección y densidad configurable                             | No se incluyen en la propuesta base.                                                          | Son detalles de interacción no exigidos; podrían evaluarse luego sin afectar contrato.                                                       |
| Idioma dual                                                                    | UI solo en español.                                                                           | Restricción explícita del usuario para este hito.                                                                                            |
| Paleta Stitch alternativa azul/lavanda y naranja/ámbar de semántica ajena      | Adaptada a tokens corporativos marino/azul/cian/turquesa y a estados reales del dominio.      | Mantener coherencia con web de TrackFlow y no sugerir categorías no existentes.                                                              |
| Fuente Manrope para títulos de marca                                           | No se adopta; se usa Inter en toda la aplicación.                                             | El sistema Stitch específico de Talent define Inter; la web usa Manrope/Inter y no hay recursos locales de fuente confirmados para este app. |

Las etiquetas exactas de los estados/etapas continúan siendo `Recibida`, `En proceso`, `Seleccionada`, `Descartada`, `Pendiente de revisión`, `En revisión`, `Entrevista personal`, `Entrevista técnica` y `Oferta presentada`. El detalle es el único lugar de contenido de notas. Alta y edición reutilizan formulario; escritura sigue `POST`/`PUT` con `RecordCreate` y cambio de etapa/estado usa exclusivamente `PATCH`.

## 11. Matriz de validación funcional-visual

| Requisito                                  | Decisión de diseño                                                   | Verificación en etapa de implementación                                                                      |
| ------------------------------------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Listar todas las candidaturas              | Tabla paginada, sin filtro de vacante                                | Comprobar que no se añade query/condición de vacante y que la paginación recorre resultados.                 |
| Mostrar nombre, puesto, estado y etapa     | Columnas esenciales, etiquetas localizadas                           | Cotejar campos `full_name`, `position`, `status`, `stage`; ningún valor crudo visible.                       |
| Buscar nombre/email y filtrar estado/etapa | Barra de herramientas sin recarga completa                           | Verificar parámetros `search`, `status`, `stage`; filtros se pueden limpiar y persisten al paginar.          |
| Abrir candidatura                          | Acción “Ver detalle”                                                 | Detalle usa `GET /records/{id}` y presenta datos disponibles.                                                |
| Modificar estado/etapa                     | Selectores en detalle                                                | `PATCH` envía solo `status`/`stage` con valores válidos del contexto.                                        |
| Notas visibles solo en detalle             | Sección notas integrada al detalle; lista omite contenido y contador | Lista no renderiza notas, aunque respuesta GET de lista las contenga. GET/POST/DELETE se limitan al detalle. |
| Añadir/eliminar notas                      | Formulario y confirmación individual                                 | `NoteCreate.content` no vacío; eliminación tras confirmar; feedback carga/éxito/error.                       |
| Alta de candidatura                        | Formulario compartido                                                | Todos los campos `RecordCreate` requeridos, opcionales representados; POST contractualmente válido.          |
| Editar datos                               | Mismo formulario precargado                                          | PUT con body `RecordCreate` completo; no usar PATCH para datos del perfil.                                   |
| Carga/éxito/error                          | Estados locales en cada operación asíncrona                          | Probar listado, detalle, cada escritura, error/reintento y preservación de datos.                            |
| Tema claro/oscuro                          | Tokens semánticos y preferencia local                                | Probar todas las rutas/componentes en ambos temas y preferencia persistida sin FOUC.                         |
| Accesibilidad y responsive                 | Teclado, contraste, foco, labels, reflow                             | Auditorías manuales/automatizadas cuando haya UI implementada; no se declaran ya realizadas.                 |

## 12. Límites de esta decisión

Este documento determina dirección visual y contenido a diseñar; no cambia el contrato de API, no autoriza autenticación, nuevas dependencias, cambios de backend ni escritura remota. Las referencias originales permanecen sin modificar. El siguiente paso es aprobación del diseño; solo después se crearán SPEC/PLAN/TASKS siguiendo la división SDD ya aprobada.
