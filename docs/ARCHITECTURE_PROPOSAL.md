# Propuesta de arquitectura del backend de TrackFlow

## 1. Contexto y alcance

TrackFlow presta servicios de gestión de almacenes y logística de última milla para marcas de comercio electrónico en Estados Unidos y España. Sus operaciones incluyen inventario, preparación de pedidos, envíos mediante transportistas y devoluciones. El briefing identifica necesidades de información unificada, seguimiento, atención al cliente, gestión comercial y supervisión de las operaciones; esas necesidades no implican que estén implementadas ni que formen parte automáticamente de un mismo hito.

El monorepo organiza las interfaces en `uis/`, los futuros servicios backend en `services/`, los paquetes reutilizables en `packages/` y la documentación transversal en `docs/`. Actualmente:

- `uis/website/` contiene una landing y un formulario comercial con HTML, JavaScript vanilla y Tailwind CSS. El envío del formulario es simulado y no recibe ni almacena solicitudes reales.
- `uis/backoffice/trackflow-playground/` es una demostración didáctica con datos sintéticos en memoria; no es una aplicación operativa ni realiza asignaciones reales.
- `uis/talent-pipeline-tracker/` es una aplicación independiente que utiliza la API externa de 4Geeks para gestionar candidaturas.
- `packages/trackflow-utils/` contiene modelos y utilidades TypeScript deterministas para inventario, envíos y transportistas. No es una API ni integra sistemas reales.
- `services/` no contiene todavía un backend de TrackFlow.

Se ha aprobado diseñar un backend FastAPI en `services/trackflow-api/`, que permita desarrollar una API común por dominios. Este documento describe su arquitectura y endpoints acordados, no una implementación ni la aprobación de todos los casos de uso para el primer incremento. El Memory Bank todavía presenta FastAPI como decisión pendiente y deberá reconciliarse con esta aprobación cuando se autorice su actualización.

## 2. Patrón arquitectónico

Se ha seleccionado un **monolito modular organizado por dominios y con capas**: una aplicación FastAPI desplegable como unidad, con responsabilidades agrupadas por dominio. Dentro de cada dominio se separan la entrada HTTP, la lógica de aplicación y, cuando corresponda, el acceso a datos.

| Alternativa | Funcionamiento y ventajas                                                                                                         | Desventajas y encaje en TrackFlow                                                                                                                   |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| MVC         | Separa modelo, vista y controlador; facilita distinguir datos, representación y entrada.                                          | La vista aporta menos a una API que devuelve JSON. Los controladores o modelos pueden acumular lógica si no se delimitan bien.                      |
| En capas    | Separa HTTP, lógica de aplicación y acceso a datos; es sencilla de comprender, probar y ampliar.                                  | Exige disciplina para evitar mezclar responsabilidades o crear capas innecesarias. Organizada por dominios, es proporcionada al estado actual.      |
| Hexagonal   | Sitúa el negocio en el centro y conecta recursos externos mediante puertos y adaptadores; reduce el acoplamiento a integraciones. | Introduce más conceptos y archivos. Puede ser útil en integraciones concretas futuras, pero aplicarla por completo desde el inicio sería prematuro. |
| Serverless  | Ejecuta funciones bajo demanda con parte de la infraestructura administrada por un proveedor.                                     | Es una forma de despliegue, no un sustituto de la organización interna. Añade decisiones de proveedor y operación aún no justificadas.              |

La opción elegida permite empezar de forma sencilla y mantener separados inventario, envíos, transportistas y contacto comercial. Más adelante se podrán introducir adaptadores para integraciones concretas si son necesarios, sin imponerlos a todo el sistema desde el principio.

## 3. Estructura de carpetas y módulos

El siguiente árbol es **conceptual**: no indica carpetas existentes ni requiere crearlas antes de aprobar el alcance de implementación.

```text
services/
└── trackflow-api/
    ├── README.md
    ├── app/
    │   ├── __init__.py
    │   ├── main.py
    │   ├── config.py
    │   ├── inventory/
    │   ├── shipments/
    │   ├── carriers/
    │   └── commercial/
    └── tests/
```

Cada dominio podrá incorporar los archivos necesarios conforme se aprueben sus casos de uso:

| Archivo         | Responsabilidad                                                          |
| --------------- | ------------------------------------------------------------------------ |
| `main.py`       | Crear la aplicación FastAPI y registrar sus routers.                     |
| `config.py`     | Centralizar la configuración común y su lectura desde el entorno.        |
| `router.py`     | Recibir peticiones HTTP, delegar en los servicios y devolver respuestas. |
| `schemas.py`    | Definir los datos de entrada y salida HTTP necesarios.                   |
| `service.py`    | Coordinar casos de uso y aplicar reglas de negocio aprobadas.            |
| `repository.py` | Consultar o guardar datos cuando exista una decisión de persistencia.    |
| `tests/`        | Organizar las pruebas de los comportamientos aprobados.                  |

Inicialmente, `inventory` agrupa productos, almacenes, existencias y movimientos: los modelos actuales relacionan los productos y el stock con una ubicación. Productos y almacenes podrían separarse si adquieren operaciones o responsabilidades propias; no se presupone que eso sea necesario ahora. Los módulos y archivos se crearán solo cuando el alcance aprobado los necesite.

FastAPI muestra el uso de `main.py`, `APIRouter`, dependencias compartidas y modelos Pydantic para peticiones. No exige este árbol, una separación en capas ni una base de datos concreta. La organización por dominios, las responsabilidades anteriores y la ubicación en `services/trackflow-api/` son decisiones de TrackFlow.

## 4. Organización de routers y endpoints

Cada dominio dispondría de un `APIRouter`. El router de `inventory` agruparía también las rutas de productos y almacenes. `main.py` registraría los routers en la aplicación con el prefijo común **`/api/v1`**, que identifica la API y permite evolucionar su contrato sin obligar a crear otra versión ahora.

Las rutas usan sustantivos en plural: `GET` consulta y `POST` registra un recurso. La siguiente tabla recoge el diseño aprobado; **ningún endpoint está implementado**. Los permisos son una propuesta funcional cuya asignación concreta queda pendiente.

| Dominio        | Método HTTP | Ruta                              | Descripción                                                                | Requiere autenticación | Restricciones de permisos                                        |
| -------------- | ----------- | --------------------------------- | -------------------------------------------------------------------------- | ---------------------- | ---------------------------------------------------------------- |
| Inventario     | GET         | `/api/v1/products`                | Consultar productos con filtros por almacén y categoría.                   | Sí                     | Personal autorizado de almacén.                                  |
| Inventario     | GET         | `/api/v1/warehouses`              | Consultar los almacenes disponibles.                                       | Sí                     | Personal autorizado de almacén y logística.                      |
| Inventario     | GET         | `/api/v1/inventory`               | Consultar existencias y productos bajo su umbral, con filtros por almacén. | Sí                     | Personal autorizado de almacén.                                  |
| Inventario     | GET         | `/api/v1/inventory/movements`     | Consultar movimientos de inventario.                                       | Sí                     | Personal autorizado de almacén.                                  |
| Inventario     | POST        | `/api/v1/inventory/movements`     | Registrar un movimiento de inventario.                                     | Sí                     | Personal de almacén autorizado para registrar movimientos.       |
| Envíos         | GET         | `/api/v1/shipments`               | Consultar envíos con filtro por estado.                                    | Sí                     | Personal autorizado de almacén y logística.                      |
| Envíos         | GET         | `/api/v1/shipments/{shipment_id}` | Consultar un envío por identificador.                                      | Sí                     | Personal autorizado de almacén y logística.                      |
| Envíos         | POST        | `/api/v1/shipments`               | Registrar un envío, sin implicar su despacho real.                         | Sí                     | Personal logístico autorizado.                                   |
| Transportistas | GET         | `/api/v1/carriers`                | Consultar transportistas disponibles en los datos del sistema.             | Sí                     | Personal logístico autorizado.                                   |
| Transportistas | GET         | `/api/v1/carriers/{carrier_id}`   | Consultar un transportista por identificador.                              | Sí                     | Personal logístico autorizado.                                   |
| Comercial      | POST        | `/api/v1/commercial/inquiries`    | Recibir una solicitud de información de una empresa.                       | No                     | Público, sujeto a validación, privacidad y medidas contra abuso. |
| Comercial      | GET         | `/api/v1/commercial/inquiries`    | Consultar solicitudes recibidas.                                           | Sí                     | Solo personal comercial autorizado.                              |

No se propone CRUD completo por defecto: todavía no hay reglas suficientes para borrar productos, modificar directamente existencias, cambiar estados de envío o administrar tarifas. Las condiciones de acceso por cliente y país también requieren definición.

## 5. Separación y comunicación entre frontend y backend

Las interfaces permanecen en `uis/` y el futuro backend en `services/trackflow-api/`. Las interfaces que se conecten a la API podrán usar peticiones HTTP con `fetch`, enviando y recibiendo JSON según contratos acordados. El frontend presenta datos y ofrece validaciones; el backend vuelve a validar, comprueba permisos y aplica las reglas de negocio antes de acceder a los datos.

### Configuración, seguridad y errores

- La web corporativa es HTML y JavaScript vanilla: el navegador no lee directamente variables de entorno del servidor. La URL pública de la API podría proporcionarse mediante configuración de despliegue o una ruta relativa `/api/v1` si comparten origen. La forma concreta queda pendiente.
- Un futuro backoffice configurará la URL según su tecnología. En desarrollo se utilizarían direcciones locales configurables; en producción, direcciones reales y HTTPS, sin elegir proveedor de despliegue.
- El backend leerá configuración y secretos del entorno de ejecución. La URL visible de la API no es un secreto; las credenciales no deben exponerse en JavaScript del navegador ni guardarse en el repositorio. La gestión segura de secretos sigue pendiente.
- Las operaciones protegidas requieren autenticar al usuario y comprobar sus permisos en el backend. El mecanismo aún no está elegido; si se usan cookies, habrá que definir las protecciones necesarias frente a CSRF.
- Si frontend y API tienen orígenes diferentes, CORS permitirá explícitamente los orígenes, métodos y cabeceras necesarios para cada entorno. El origen incluye protocolo, dominio y puerto. Si se permiten credenciales entre orígenes, se evitará `*` y se configurarán permisos explícitos. CORS no sustituye la autenticación ni la autorización.
- El frontend debe comprobar `response.ok` o el estado HTTP: `fetch` no rechaza automáticamente la promesa por respuestas como `404` o `500`. Debe tratar errores de validación, autenticación, permisos, servidor y red, y no interpretar como JSON una respuesta vacía. Los detalles del contrato de errores están pendientes.
- Un fallo de red durante una escritura puede dejar su resultado sin confirmar. No se repetirá automáticamente hasta acordar cómo evitar duplicados.

Los modelos TypeScript de `trackflow-utils` sirven de referencia, pero no se importan directamente como modelos Python. Habrá que acordar y comprobar el contrato JSON, incluidos campos, estados, fechas y valores opcionales; no se presupone que los modelos del ejercicio sean suficientes para producción.

### Flujos hipotéticos

**Solicitud comercial:** una empresa completa el formulario; el navegador valida y enviaría JSON mediante `POST /api/v1/commercial/inquiries`. El backend validaría y procesaría la solicitud conforme a las decisiones de almacenamiento y privacidad. La web mostraría confirmación solo tras recibir una respuesta de éxito. Actualmente el envío sigue siendo simulado y la política de privacidad real está pendiente.

**Movimiento de inventario:** un trabajador autenticado completaría la operación en un futuro backoffice, que enviaría JSON mediante `POST /api/v1/inventory/movements`. La API comprobaría identidad, permisos y datos, aplicaría las reglas aprobadas y registraría el movimiento mediante el acceso a datos que se decida. La interfaz mostraría el resultado confirmado o el error correspondiente. La fuente de verdad y la sincronización con los sistemas de almacén siguen pendientes.

La web podría conectarse en el futuro si se aprueba su integración. El playground permanece como demo sintética: conectarlo exigiría cambiar expresamente su alcance. Talent Pipeline Tracker conserva su ubicación y sigue utilizando su API externa independiente.

## 6. Riesgos técnicos y estrategias de prevención

| Riesgo                                           | Consecuencias para TrackFlow                                                                       | Estrategia de prevención                                                                                                           |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Mezclar lógica de negocio con routers.           | Reglas de inventario o envío duplicadas e inconsistentes.                                          | Mantener los routers centrados en HTTP y las reglas aprobadas en servicios por dominio.                                            |
| Desalinear modelos TypeScript y esquemas Python. | El frontend podría enviar datos que la API rechace o interpretar mal estados, fechas y cantidades. | Acordar contratos JSON y comprobar su coherencia entre consumidores y API antes de integrarlos.                                    |
| Duplicar o registrar mal movimientos.            | Las existencias podrían no reflejar lo ocurrido en Los Ángeles o Zaragoza.                         | Definir fuente de verdad, concurrencia y tratamiento de solicitudes repetidas antes de implementar escrituras.                     |
| Exponer datos sin permisos.                      | Personas no autorizadas podrían consultar información de clientes, almacenes o envíos.             | Autenticar y comprobar permisos en el backend; acordar el alcance de acceso por cliente y país.                                    |
| Configurar mal CORS o secretos.                  | La web podría no comunicarse con la API o podrían exponerse credenciales.                          | Autorizar solo los orígenes necesarios, separar configuración por entorno y proteger los secretos. CORS no sustituye los permisos. |
| Confundir demos con operaciones reales.          | Se podrían tomar decisiones con datos ficticios o creer que una solicitud comercial fue recibida.  | Mantener visible que el playground es sintético y el formulario simulado hasta aprobar e implementar sus integraciones.            |

## 7. Decisiones pendientes y evolución futura

- Primer incremento operativo y criterios de aceptación; el diseño de rutas no autoriza por sí solo implementar todos los dominios.
- Tecnología de persistencia, fuente de verdad, concurrencia y tratamiento de escrituras duplicadas; disponibilidad y calidad de datos existentes.
- Mecanismo de autenticación, roles concretos, permisos por cliente y país y protección de datos personales.
- Contratos HTTP completos, validaciones, códigos y formatos de error; correspondencia entre modelos TypeScript y esquemas Python.
- Despliegue, configuración concreta por entorno, observabilidad e integraciones con los sistemas de almacén, ERP y transportistas.
- Política de privacidad real, protección contra abusos y condiciones para conectar el formulario comercial.
- Alcance y reglas de pedidos, devoluciones, clientes, seguimiento público, automatizaciones y agentes de IA. La propuesta personal de recomendación de transportistas permanece como fase futura, no como trabajo inmediato aprobado.

## 8. Referencias

### Fuentes del proyecto

- [Briefing de la empresa](../CONTEXT.md) y [elección de empresa](../company-choice.md): necesidades empresariales y propuesta futura de recomendación.
- [Instrucciones del repositorio](../AGENTS.md) y [regla de desarrollo](../.agents/rules/trackflow-development.md): responsabilidades del monorepo y límites de dominio.
- [Resumen del proyecto](../memory-bank/projectbrief.md), [contexto técnico](../memory-bank/techContext.md) y [progreso](../memory-bank/progress.md): estado y decisiones documentadas, con la discrepancia sobre FastAPI indicada en la sección 1.
- [Especificación del formulario](../specs/002-website-form/spec.md), [modelos de dominio](../specs/003-domain-models/spec.md), [tareas y decisiones del hito 003](../specs/003-domain-models/tasks.md) y [modelos TypeScript](../packages/trackflow-utils/src/models.ts): límites del formulario y contratos del ejercicio.
- [Website](../uis/website/README.md), [playground](../uis/backoffice/trackflow-playground/README.md) y [Talent Pipeline Tracker](../uis/talent-pipeline-tracker/README.md): estado y límites de las interfaces existentes.

### Documentación externa consultada

- [FastAPI: Bigger Applications](https://fastapi.tiangolo.com/tutorial/bigger-applications/): organización de aplicaciones y routers con `APIRouter`.
- [FastAPI: Dependencies](https://fastapi.tiangolo.com/tutorial/dependencies/): dependencias compartidas e inyección cuando sean necesarias.
- [FastAPI: Request Body](https://fastapi.tiangolo.com/tutorial/body/): modelos Pydantic para validar peticiones y documentar esquemas.
- [FastAPI: SQL Databases](https://fastapi.tiangolo.com/tutorial/sql-databases/): ejemplos de acceso a datos y ausencia de obligación de usar una base concreta.
- [FastAPI: Testing](https://fastapi.tiangolo.com/tutorial/testing/): ejemplos de pruebas con `TestClient`.
- [FastAPI: CORS](https://fastapi.tiangolo.com/tutorial/cors/): definición de origen y configuración explícita de CORS.
- [FastAPI: Environment Variables](https://fastapi.tiangolo.com/environment-variables/) y [Settings](https://fastapi.tiangolo.com/advanced/settings/): configuración externa y opciones para leer y validar valores de entorno.
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch): peticiones JSON, comprobación de respuestas y errores de red.
