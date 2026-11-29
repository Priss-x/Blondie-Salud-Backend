# Centro Médico Blondie-Salud - Backend

## Descripción

API REST desarrollada para el Centro Médico Blondie-Salud, correspondiente a la Evaluación Parcial 3 de Desarrollo Fullstack II de Duoc UC.

El sistema permite gestionar pacientes, servicios médicos, reservas de horas médicas y tomas de muestras de laboratorio, incorporando autenticación mediante JWT y autorización según el rol del usuario.

## Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- JSON Web Token (JWT)
- Bcryptjs
- Swagger
- Postman
- CORS
- Dotenv
- Git y GitHub

## Funcionalidades

- Registro e inicio de sesión de pacientes.
- Autenticación mediante JWT.
- Protección de rutas según roles.
- CRUD de pacientes.
- CRUD de servicios médicos.
- Agendamiento de horas médicas.
- Reagendamiento y cancelación de horas médicas.
- Agendamiento de tomas de muestras.
- Validación de horarios ocupados.
- Consulta de reservas.
- Actualización de estados de laboratorio.
- Documentación de endpoints mediante Swagger.

## Roles de usuario

| Rol | Permisos |
|---|---|
| Administrador | Gestionar pacientes y servicios médicos, consultar reservas médicas y de laboratorio. |
| Recepcionista | Consultar y actualizar pacientes, consultar reservas y actualizar estados de laboratorio. |
| Paciente | Consultar su perfil, agendar, reagendar y cancelar horas médicas, reservar tomas de muestras y consultar sus reservas. |

## Estructura del proyecto

```text
Blondie-Salud-Backend/
├── controllers/
├── routes/
├── middlewares/
├── docs/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Priss-x/Blondie-Salud-Backend.git
```

### 2. Ingresar al proyecto

```bash
cd Blondie-Salud-Backend
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
PORT=3000
JWT_SECRET=clave_secreta_de_desarrollo
```

La clave indicada es un ejemplo para el entorno local y debe reemplazarse por una clave propia.

### 5. Ejecutar el servidor

```bash
node server.js
```

El servidor estará disponible en:

http://localhost:3000

## Documentación de la API

La API cuenta con 17 endpoints distribuidos en las siguientes categorías:

| Categoría | Endpoints |
|---|---:|
| Autenticación | 1 |
| Pacientes | 5 |
| Servicios | 4 |
| Agendamientos | 7 |
| Total | 17 |

### Swagger

http://localhost:3000/api-docs

### Documentación OpenAPI JSON

http://localhost:3000/api-docs.json

La documentación puede importarse en Postman para realizar pruebas de los endpoints.

## Usuarios de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@blondiesalud.cl | 9999 |
| Recepcionista | recepcionista@blondiesalud.cl | 9999 |

Para acceder como paciente, se debe realizar previamente el registro.

Estas credenciales corresponden únicamente al entorno académico de demostración.

## Seguridad

- Autenticación mediante JSON Web Token.
- Tokens con una duración de una hora.
- Verificación de tokens mediante middleware.
- Restricción de operaciones según roles.
- Almacenamiento de contraseñas de pacientes mediante hash con bcryptjs.
- Exclusión de contraseñas en las respuestas de consulta.
- Validación de pertenencia de las reservas mediante el RUN del paciente autenticado.
- Configuración de la clave JWT mediante variables de entorno.

## Almacenamiento de datos

Para esta evaluación se utiliza almacenamiento temporal mediante arreglos de JavaScript en memoria.

No se requiere una base de datos externa. Los registros y modificaciones realizados durante la ejecución se pierden al reiniciar el servidor.

## Pruebas funcionales y de integración

Se realizaron pruebas manuales relacionadas con:

- Registro e inicio de sesión.
- Generación y validación de tokens JWT.
- Restricción de acceso según roles.
- Consulta de pacientes.
- Agendamiento de horas médicas.
- Reagendamiento y cancelación de reservas.
- Agendamiento de tomas de muestras.
- Consulta de reservas médicas y de laboratorio.
- Actualización de estados de laboratorio.
- Comunicación entre frontend y backend.
- Validación de permisos mediante Swagger.

## Repositorio del frontend

[Centro Médico Blondie-Salud - Frontend](https://github.com/Priss-x/CM-Blondie-Salud/tree/ep3-fullstack)

## Contexto académico

- Institución: Duoc UC.
- Asignatura: Desarrollo Fullstack II (DSY1104).
- Evaluación: Evaluación Parcial 3.
- Proyecto: Centro Médico Blondie-Salud.
- Año: 2026.
