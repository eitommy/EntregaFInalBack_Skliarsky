# Proyecto Final Backend - Ecommerce

Entrega final de Backend: servidor ecommerce con arquitectura profesional, DAO, Repository, DTO, roles, autorización, recuperación de contraseña por email, lógica de compra y generación de tickets.

## Tecnologías

- Node.js
- Express
- MongoDB
- Mongoose
- Passport JWT
- JSON Web Token
- Bcrypt
- Nodemailer
- Dotenv
- Cookie Parser
- UUID

## Funcionalidades principales

- Registro e inicio de sesión
- Autenticación mediante JWT
- Estrategia `current` con Passport
- Ruta `/api/sessions/current` usando DTO para no exponer datos sensibles
- Roles: `user` y `admin`
- Middleware de autorización por rol
- Solo admin puede crear, actualizar y eliminar productos
- Solo user puede agregar productos al carrito
- Recuperación de contraseña por email
- Link de recuperación con expiración de 1 hora
- Validación para no repetir la contraseña anterior
- DAO y Repository separados
- Modelo Ticket
- Compra con verificación de stock
- Generación de ticket
- Manejo de compras completas e incompletas

## Instalación

```bash
npm install
```

## Variables de entorno

Crear o completar el archivo `.env`:

```env
PORT=8080
MONGO_URL=mongodb+srv://usuario:password@cluster.mongodb.net/ecommerce
JWT_SECRET=jwt_secret
JWT_RESET_SECRET=jwt_reset_secret
MAIL_USER=tu_email@gmail.com
MAIL_PASS=tu_password_de_aplicacion
FRONT_URL=http://localhost:8080
```

> Para Gmail, usar una contraseña de aplicación, no la contraseña normal de la cuenta.

## Ejecutar en desarrollo

```bash
npm run dev
```

## Endpoints principales

### Sessions

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/sessions/register` | Registrar usuario |
| POST | `/api/sessions/login` | Iniciar sesión |
| GET | `/api/sessions/current` | Usuario actual con DTO |
| POST | `/api/sessions/forgot-password` | Enviar email de recuperación |
| POST | `/api/sessions/reset-password` | Restablecer contraseña |

### Products

| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| GET | `/api/products` | Público | Listar productos |
| GET | `/api/products/:pid` | Público | Obtener producto |
| POST | `/api/products` | admin | Crear producto |
| PUT | `/api/products/:pid` | admin | Actualizar producto |
| DELETE | `/api/products/:pid` | admin | Eliminar producto |

### Carts

| Método | Ruta | Rol | Descripción |
|---|---|---|---|
| POST | `/api/carts` | user | Crear carrito |
| GET | `/api/carts/:cid` | user/admin | Obtener carrito |
| POST | `/api/carts/:cid/products/:pid` | user | Agregar producto al carrito |
| DELETE | `/api/carts/:cid/products/:pid` | user | Eliminar producto del carrito |
| POST | `/api/carts/:cid/purchase` | user | Finalizar compra |

## Arquitectura aplicada

```txt
Controller -> Repository -> DAO -> Model
```

## DTO aplicado en `/current`

La ruta `/current` no devuelve password ni datos sensibles. Devuelve solo:

- id
- first_name
- last_name
- email
- role
- cart

## Lógica de compra

La compra realiza:

1. Busca el carrito.
2. Verifica stock producto por producto.
3. Si hay stock, descuenta stock.
4. Si no hay stock, marca el producto como no comprado.
5. Genera ticket con productos comprados.
6. Elimina del carrito los productos comprados.
7. Deja en el carrito los productos sin stock suficiente.
