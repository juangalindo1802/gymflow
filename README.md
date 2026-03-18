# GymFlow

GymFlow es una plataforma de gestion para gimnasios y studios. Centraliza miembros, membresias, cobros, clases, reservas y seguimiento operativo en una experiencia visual lista para mostrar como producto real.

## Que incluye

- Landing comercial con narrativa de producto
- Panel administrativo con metricas, alertas y actividad reciente
- Busqueda global operativa
- Centro de notificaciones con seguimiento accionable
- CRUDs reales para miembros, planes, membresias, pagos y clases
- API estructurada con autenticacion por roles
- Base de datos PostgreSQL con Prisma y seed de datos
- Configuracion lista para despliegue en Vercel

## Arquitectura

```text
/
  src/
    api/
    components/
    context/
    hooks/
    layouts/
    pages/
    routes/
    services/
    utils/
  backend/
    api/
    prisma/
    src/
  .env.example
  vercel.json
```

## Experiencia del sistema

- Acceso administrativo con sesion persistente
- Vista operativa del negocio con KPIs y graficos
- Gestion de clientes con filtros, estados y acciones rapidas
- Planes y membresias con lectura comercial clara
- Cobros con estados y referencias
- Agenda de clases con cupos y entrenador
- Feedback visual con toasts, loaders y estados vacios

## Instalacion local

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run prisma:generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

## Variables de entorno

### Frontend

```env
VITE_API_URL=http://localhost:5000/api
```

### Backend

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173,https://tu-frontend.vercel.app
JWT_SECRET=super_secret_change_me
JWT_EXPIRES_IN=7d
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gym_management?schema=public"
```

## Flujo principal

1. Iniciar sesion con un usuario administrador.
2. Revisar el panel principal y las alertas operativas.
3. Buscar miembros, pagos, clases o planes desde la busqueda global.
4. Gestionar altas, cobros, vigencias y agenda diaria.
5. Usar notificaciones para atender pendientes y renovaciones.

## Credenciales de prueba

- `admin@gymflow.com / Password123!`
- `staff@gymflow.com / Password123!`
- `member@gymflow.com / Password123!`

## Deploy en Vercel

### Frontend

1. Crea un proyecto en Vercel apuntando a la raiz del repositorio.
2. Configura `VITE_API_URL` con la URL del backend desplegado.
3. El archivo `vercel.json` ya deja lista la SPA para rutas directas.

### Backend

1. Crea un segundo proyecto en Vercel apuntando a `backend/`.
2. Usa `backend/vercel.json`.
3. Configura `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN` y `CLIENT_URL`.
4. Ejecuta migraciones sobre la base de produccion antes de abrir el panel.

## Capturas sugeridas para GitHub

- Landing principal
- Dashboard con KPIs y actividad reciente
- Busqueda global abierta
- Centro de alertas abierto
- Vista de miembros
- Vista de pagos
- Vista de clases
