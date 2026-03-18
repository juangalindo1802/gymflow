# GymFlow API

API para la operacion de GymFlow. Gestiona autenticacion, miembros, membresias, cobros, clases, reservas y metricas del panel administrativo.

## Capacidades

- Autenticacion con roles `ADMIN`, `STAFF` y `MEMBER`
- CRUDs completos para miembros, planes, membresias, pagos, clases y reservas
- Respuestas JSON consistentes con `success`, `message`, `data` y `errors`
- Validaciones centralizadas y middlewares reutilizables
- Seed listo para poblar la base con datos de prueba
- Preparacion para despliegue en Vercel

## Estructura

```text
backend/
  api/
    [...all].js
  prisma/
    migrations/
    schema.prisma
    seed.js
  src/
    config/
    controllers/
    middlewares/
    routes/
    services/
    utils/
    validations/
    app.js
    server.js
  .env
  .env.example
  package.json
  vercel.json
```

## Variables de entorno

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173,https://tu-frontend.vercel.app
JWT_SECRET=super_secret_change_me
JWT_EXPIRES_IN=7d
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gym_management?schema=public"
```

## Instalacion local

```bash
cd backend
npm install
npm run prisma:generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

## Endpoints principales

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET|POST /api/members`
- `GET|PUT|DELETE /api/members/:id`
- `GET|POST /api/plans`
- `GET|PUT|DELETE /api/plans/:id`
- `GET|POST /api/memberships`
- `GET|PUT|DELETE /api/memberships/:id`
- `GET|POST /api/payments`
- `GET|PUT|DELETE /api/payments/:id`
- `GET|POST /api/classes`
- `GET|PUT|DELETE /api/classes/:id`
- `GET|POST /api/reservations`
- `GET|PUT|DELETE /api/reservations/:id`
- `GET /api/dashboard`
- `GET /api/health`

## Datos seed

- `admin@gymflow.com / Password123!`
- `staff@gymflow.com / Password123!`
- `member@gymflow.com / Password123!`

## Deploy en Vercel

1. Crea un proyecto en Vercel apuntando a la carpeta `backend/`.
2. Configura las variables `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN` y `CLIENT_URL`.
3. Ejecuta `npx prisma migrate deploy` sobre la base de produccion.
4. Usa la URL resultante como `VITE_API_URL` en el frontend.
