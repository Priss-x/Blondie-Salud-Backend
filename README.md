# 🏥 Centro Médico Blondie-Salud - Backend

Proyecto desarrollado para la asignatura **Fullstack II - Ingeniería en Informática, Duoc UC**, correspondiente a la Evaluación Parcial 3.

## 📝 Descripción

API REST desarrollada para el Centro Médico Blondie-Salud.

El sistema permite gestionar pacientes, servicios médicos, reservas de horas médicas y tomas de muestras de laboratorio, incorporando autenticación mediante JWT y autorización según el rol del usuario.

## 🛠️ Tecnologías utilizadas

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

## 📋 Funcionalidades

### Gestión de usuarios
- Registro e inicio de sesión de pacientes.
- Autenticación mediante JWT.
- Protección de rutas según roles.
- CRUD de pacientes.

### Gestión de servicios
- CRUD de servicios médicos.
- Consulta de servicios disponibles.

### Agendamientos
- Agendamiento de horas médicas.
- Reagendamiento y cancelación de horas médicas.
- Agendamiento de tomas de muestras.
- Validación de horarios ocupados.
- Generación de números de orden.
- Consulta de reservas.
- Actualización de estados de laboratorio.

### Documentación
- Documentación de endpoints mediante Swagger.
- Disponibilidad de documentación OpenAPI en formato JSON.
- Importación de endpoints en Postman.

## 👥 Roles de usuario

| Rol | Permisos |
|---|---|
| Administrador | Gestionar pacientes y servicios médicos, consultar reservas médicas y de laboratorio. |
| Recepcionista | Consultar y actualizar pacientes, consultar reservas y actualizar estados de laboratorio. |
| Paciente | Consultar su perfil, agendar, reagendar y cancelar horas médicas, reservar tomas de muestras y consultar sus reservas. |

## 📂 Estructura del proyecto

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

## 🚀 Instalación y ejecución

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

El archivo `.env` no debe subirse al repositorio de GitHub.

### 5. Ejecutar el servidor

```bash
node server.js
```

El servidor estará disponible en:

http://localhost:3000

## 📚 Documentación de la API

La API cuenta con 17 endpoints documentados, distribuidos en las siguientes categorías:

| Categoría | Endpoints |
|---|---:|
| Autenticación | 1 |
| Pacientes | 5 |
| Servicios | 4 |
| Agendamientos | 7 |
| **Total** | **17** |

### Swagger

http://localhost:3000/api-docs

### Documentación OpenAPI JSON

http://localhost:3000/api-docs.json

La documentación puede importarse en Postman para realizar pruebas de los endpoints.

## 🌐 Métodos HTTP utilizados

| Método | Función |
|---|---|
| GET | Consultar información. |
| POST | Crear registros, iniciar sesión y generar reservas. |
| PUT | Actualizar registros y reagendar horas médicas. |
| PATCH | Cancelar reservas y actualizar estados de laboratorio. |
| DELETE | Eliminar pacientes y servicios médicos. |

## 👤 Usuarios de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@blondiesalud.cl | 9999 |
| Recepcionista | recepcionista@blondiesalud.cl | 9999 |

Para acceder como paciente, se debe realizar previamente el registro.

Estas credenciales corresponden únicamente al entorno académico de demostración.

## 🔐 Seguridad

- Autenticación mediante JSON Web Token (JWT).
- Tokens con una duración de una hora.
- Verificación de tokens mediante middleware.
- Restricción de operaciones según roles.
- Almacenamiento de contraseñas de pacientes mediante hash con bcryptjs.
- Exclusión de contraseñas en las respuestas de consulta.
- Validación de pertenencia de las reservas mediante el RUN del paciente autenticado.
- Configuración de la clave JWT mediante variables de entorno.

## 📅 Estados de las reservas

### Horas médicas
- Agendada.
- Reagendada.
- Cancelada.

### Tomas de muestras
- Agendado.
- Muestra tomada.
- Finalizado.

La actualización de estados de laboratorio es una operación exclusiva del recepcionista.

## 💾 Almacenamiento de datos

Para esta evaluación se utiliza almacenamiento temporal mediante arreglos de JavaScript en memoria.

No se requiere una base de datos externa. Los registros y modificaciones realizados durante la ejecución se pierden al reiniciar el servidor.

## 🧪 Pruebas funcionales y de integración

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

## 🔗 Repositorio del frontend

[Centro Médico Blondie-Salud - Frontend](https://github.com/Priss-x/CM-Blondie-Salud/tree/ep3-fullstack)

El frontend fue desarrollado mediante React y Vite, utilizando Fetch API para la comunicación con el backend.

## 📌 Consideraciones

- El servidor debe estar ejecutándose para permitir la comunicación con el frontend.
- Los datos se almacenan temporalmente en memoria.
- Las rutas protegidas requieren un token JWT válido.
- Los permisos se verifican desde el backend.
- Las credenciales de administrador y recepcionista son de demostración.
- Proyecto desarrollado con fines académicos.

---

**Desarrollado por:** Priscila Contreras

**Institución:** Duoc UC

**Asignatura:** Fullstack II - DSY1104

**Evaluación:** Evaluación Parcial 3

**Año:** 2026
