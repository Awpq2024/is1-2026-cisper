1. Propósito
CISPER es una plataforma web y API REST propuesta para la gestión de inventario y el procesamiento de lecturas masivas provenientes de dispositivos RAIN RFID.
El sistema permitirá registrar activos, asociarlos con identificadores RFID, recibir lecturas generadas por lectores RFID y utilizar dicha información para mantener actualizado el inventario y consultar la trazabilidad de los activos.
El proyecto toma como contexto real a Cisper Electronics B.V., empresa especializada en soluciones y productos relacionados con RAIN RFID, incluyendo lectores, tags y antenas.
La plataforma descrita en este documento corresponde al proyecto académico del equipo y no afirma ser un sistema actualmente utilizado por Cisper Electronics B.V.

2. Alcance inicial
La versión inicial del sistema contempla:
Gestión de productos y activos.
Gestión de etiquetas RFID.
Registro de dispositivos lectores RFID.
Recepción de lecturas RFID.
Procesamiento y validación de lecturas.
Actualización del inventario.
Registro de movimientos.
Consulta de inventario.
Consulta de trazabilidad.
API REST para integración.
Interfaz web para los usuarios.
La integración con hardware RFID real dependerá de los dispositivos disponibles para las pruebas. Durante las primeras etapas podrán utilizarse lecturas simuladas.

3. Actores principales
Administrador
Gestiona usuarios, permisos, productos, activos y configuración general.
Operador de inventario
Realiza operaciones relacionadas con el inventario y consulta las lecturas registradas.
Responsable de inventario
Supervisa el estado del inventario y consulta la trazabilidad de los activos.
Dispositivo RFID
Genera las lecturas de las etiquetas RFID que serán procesadas por la plataforma.

4. Arquitectura general
CISPER utilizará inicialmente una arquitectura basada en capas y servicios separados por responsabilidad.
                 ┌─────────────────────┐
                  │       Usuario       │
                  │    Navegador Web    │
                  └──────────┬──────────┘
                             │ HTTPS
                             ▼
                  ┌─────────────────────┐
                  │      Frontend       │
                  │    Aplicación Web   │
                  └──────────┬──────────┘
                             │ REST/HTTPS
                             ▼
                  ┌─────────────────────┐
                  │       API REST      │
                  │  Backend CISPER     │
                  └──────────┬──────────┘
                             │
             ┌───────────────┼────────────────┐
             │               │                │
             ▼               ▼                ▼
      ┌────────────┐  ┌─────────────┐  ┌────────────┐
      │ Inventario │  │ Servicio RFID│  │  Usuarios  │
      └──────┬─────┘  └──────┬──────┘  └────────────┘
             │               │
             └───────┬───────┘
                     ▼
             ┌───────────────┐
             │  Base de datos│
             └───────────────┘
                     ▲
                     │
             ┌───────┴───────┐
             │ Adaptador RFID│
             └───────┬───────┘
                     ▲
                     │
             ┌───────┴───────┐
             │ Lector RFID   │
             └───────────────┘

5. Módulos principales
5.1. Frontend Web
Proporcionará la interfaz para que los usuarios puedan:
Iniciar sesión.
Consultar inventario.
Gestionar productos y activos.
Consultar lecturas.
Consultar movimientos.
Revisar la trazabilidad.
5.2. API REST
Será el punto de comunicación entre el frontend y el backend.
Sus responsabilidades principales serán:
Recibir solicitudes.
Validar datos.
Gestionar autenticación y autorización.
Invocar la lógica de negocio.
Retornar respuestas al cliente.
5.3. Módulo de Inventario
Gestionará:
Productos.
Activos.
Ubicaciones.
Estados.
Movimientos.
5.4. Módulo RFID
Gestionará:
Lecturas RFID.
Identificadores EPC.
Lectores.
Validación de lecturas.
Procesamiento de eventos.
5.5. Módulo de Usuarios
Gestionará:
Usuarios.
Roles.
Autenticación.
Autorización.
5.6. Persistencia
Almacenará la información de:
Usuarios.
Productos.
Activos.
Tags RFID.
Lectores.
Lecturas.
Movimientos.

6. Flujo principal de lectura RFID
El flujo arquitectónico inicial será:
Lector RFID
     │
     ▼
Captura de etiqueta
     │
     ▼
Adaptador RFID
     │
     ▼
POST /api/v1/lecturas
     │
     ▼
Validación de lectura
     │
     ▼
Identificación del activo
     │
     ▼
Actualización de inventario
     │
     ▼
Registro de movimiento
     │
     ▼
Base de datos

El endpoint POST /api/v1/lecturas constituye la interfaz inicial propuesta para recibir las lecturas generadas por los dispositivos RFID.

7. API REST inicial
La API utilizará el prefijo:
/api/v1

Endpoints iniciales:
Método
Endpoint
Descripción
POST
/api/v1/auth/login
Autenticación
GET
/api/v1/productos
Consultar productos
POST
/api/v1/productos
Registrar producto
GET
/api/v1/activos
Consultar activos
POST
/api/v1/activos
Registrar activo
GET
/api/v1/tags
Consultar etiquetas RFID
POST
/api/v1/tags
Registrar etiqueta
GET
/api/v1/lecturas
Consultar lecturas
POST
/api/v1/lecturas
Registrar una lectura RFID
GET
/api/v1/lectores
Consultar lectores
POST
/api/v1/lectores
Registrar lector
GET
/api/v1/movimientos
Consultar movimientos

Estos endpoints representan la propuesta inicial y podrán modificarse conforme evolucione la especificación.

8. Requisitos arquitectónicos iniciales
RA-01 — API REST
El sistema deberá exponer sus principales operaciones mediante una API REST.
RA-02 — Comunicación segura
La comunicación entre clientes y API deberá utilizar HTTPS.
RA-03 — Separación de responsabilidades
La interfaz, lógica de negocio, procesamiento RFID y persistencia deberán mantenerse separados.
RA-04 — Persistencia
Las lecturas RFID y los movimientos deberán almacenarse para permitir consultas posteriores.
RA-05 — Trazabilidad
Las lecturas relevantes deberán conservar información suficiente para reconstruir el historial de los activos.
RA-06 — Interoperabilidad RFID
La arquitectura deberá evitar que la lógica de negocio dependa directamente de un fabricante específico de lectores.

9. Stack tecnológico inicial
El stack propuesto para el proyecto es:
Capa
Tecnología
Frontend
React
Backend
Node.js + Express
API
REST
Contrato
OpenAPI
Base de datos
PostgreSQL
Autenticación
JWT
Control de versiones
Git + GitHub
Gestión del proyecto
GitHub Projects

Este stack constituye una propuesta inicial y podrá ser ajustado por el equipo mediante una decisión arquitectónica registrada.

10. Modelo de datos inicial
Las principales entidades identificadas son:
Usuario
   │
   └── Rol

Producto
   │
   └── Activo
          │
          └── Tag RFID

Lector RFID
   │
   └── Lectura RFID
          │
          └── Movimiento

Entidades principales
Usuario
id
nombre
correo
contraseña
rol
estado
Producto
id
código
nombre
descripción
Activo
id
producto
código interno
ubicación
estado
Tag RFID
id
EPC
activo asociado
estado
Lector RFID
id
fabricante
modelo
ubicación
estado
Lectura RFID
id
EPC
lector
fecha y hora
ubicación
intensidad de señal
Movimiento
id
activo
ubicación anterior
ubicación nueva
fecha y hora

11. Seguridad inicial
La arquitectura contempla inicialmente:
Comunicación mediante HTTPS.
Autenticación de usuarios.
Autorización basada en roles.
Contraseñas almacenadas de forma segura.
Validación de datos recibidos por la API.
Control de acceso a endpoints.
Registro de operaciones relevantes.
Los detalles de seguridad podrán ampliarse durante las siguientes semanas.

12. Deuda de especificación
Se identifica una deuda de especificación relacionada con el endpoint:
POST /api/v1/lecturas

Actualmente la arquitectura establece que este endpoint recibe lecturas RFID, pero todavía debe precisarse cuál es el conjunto mínimo obligatorio de datos que debe contener una lectura para ser considerada válida.
Pregunta accionable
¿Cuál debe ser el conjunto mínimo de datos obligatorios que debe recibir POST /api/v1/lecturas para considerar válida una lectura RFID: únicamente el EPC, o también deben ser obligatorios el lector, fecha/hora, ubicación e intensidad de señal?
Dirigida a: [Nombre del docente / responsable de requisitos]
Estado: Pendiente de confirmación.
Esta deuda deberá resolverse antes de establecer definitivamente el contrato OpenAPI del endpoint.

13. Decisiones arquitectónicas iniciales
DA-01 — API REST
Se utilizará REST como mecanismo principal de comunicación entre clientes y backend debido a su interoperabilidad y facilidad de integración.
DA-02 — PostgreSQL
Se propone una base de datos relacional para mantener consistencia entre productos, activos, tags, lecturas y movimientos.
DA-03 — Adaptador RFID
Se incorporará una capa de adaptación para evitar que el núcleo del sistema dependa directamente de un fabricante de lectores.
DA-04 — OpenAPI
La API será especificada mediante OpenAPI para establecer un contrato explícito entre los consumidores y el backend.

14. Riesgos iniciales
ID
Riesgo
Impacto
Mitigación
R01
No disponer de lector RFID físico
Alto
Utilizar datos simulados
R02
Cambios en requisitos
Medio
Versionar SAD y OpenAPI
R03
Gran cantidad de lecturas
Alto
Diseñar procesamiento eficiente
R04
Diferencias entre fabricantes
Alto
Utilizar adaptador RFID
R05
Datos insuficientes de una lectura
Alto
Resolver la deuda de especificación


15. Estado de la arquitectura
Esta versión corresponde a la línea base arquitectónica v0.1 del proyecto.
La arquitectura se considera inicial y podrá evolucionar durante las siguientes semanas conforme se validen:
Requisitos.
Contrato OpenAPI.
Modelo de datos.
Diagramas de componentes.
Diagramas de secuencia.
Integración RFID.
Seguridad.
Despliegue.
Los cambios significativos deberán quedar registrados y trazables en el repositorio.

.

