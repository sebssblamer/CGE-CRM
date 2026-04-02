# Mini CRM - Full Stack (NestJS + Vue 3)

Pequeña aplicación CRM desarrollada como prueba técnica.

Permite gestionar **clientes y órdenes**, con autenticación JWT, cifrado de datos sensibles y arquitectura modular.

---

# Arquitectura

El proyecto está dividido en dos aplicaciones:

/backend → API REST en NestJS  
/frontend → SPA en Vue 3

Tecnologías principales:

Backend
- NestJS
- TypeORM
- SQL Server
- JWT Authentication
- AES Encryption

Frontend
- Vue 3
- Composition API
- Vue Router
- TailwindCSS

---

# Funcionalidades

### Autenticación
- Login con JWT
- Access Token
- Refresh Token
- Guards para rutas protegidas

### Customers
- Crear cliente
- Editar cliente
- Eliminar cliente
- Buscar clientes
- Campos sensibles cifrados:
  - address
  - documentoFiscal (RFC)

### Orders
- Crear orden
- Listar órdenes
- Cambiar status
- Notas internas cifradas

---

# Seguridad

## Cifrado de datos

Los siguientes campos se almacenan **cifrados en base de datos**:

- customers.address
- customers.documentoFiscal
- orders.notasInternas

Se utiliza **AES-256** mediante el módulo `crypto` de Node.js.

La clave de cifrado se obtiene desde variables de entorno:


ENCRYPTION_KEY


El cifrado se realiza en el `EncryptionService` antes de persistir los datos.

---

## Autenticación JWT

El backend utiliza JWT para autenticar usuarios.

Flujo:

1. Usuario hace login
2. Backend valida credenciales
3. Se genera:
   - access_token (corto)
   - refresh_token (persistido en DB)

Endpoints protegidos utilizan `JwtAuthGuard`.

---

# Base de datos

Motor utilizado:

SQL Server

Tablas principales:

users  
customers  
orders  
refresh_tokens

---

# Migraciones

El proyecto está syncronizaado automaticamaente, solohay que correr
el script de generacion de database


---

# Instalación

## 1 Clonar repositorio


git clone <repo>


---

# Backend

Ir a la carpeta:


cd backend


Instalar dependencias:


npm install


Copiar variables de entorno:


cp .env.example .env


Ejecutar proyecto:


npm run start:dev


API disponible en:


http://localhost:3000


Swagger:


http://localhost:3000/docs


---

# Frontend

Ir a la carpeta:


cd frontend


Instalar dependencias:


npm install



Ejecutar proyecto:


npm run dev


Aplicación disponible en:


http://localhost:5173


---

# Credenciales Demo

Crear Usuario deseado con postman.


---

PORT=3000

DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=sa
DB_PASSWORD=12345678
DB_DATABASE=crm

JWT_SECRET=supersecret
JWT_EXPIRES_IN=15m

ENCRYPTION_KEY=32charactersecretkeyexample!!


VITE_API_URL=http://localhost:3000

---

# Estructura del proyecto

backend/src

auth  
users  
customers  
orders  
common/encryption  

frontend/src

views  
api  
router  
stores  

---