# Proyecto 1: Directorio de Contactos

Monolito con backend Express + Prisma + PostgreSQL y frontend Next.js (React + TypeScript). Incluye CRUD de contactos con búsqueda, modales de crear/editar, confirmación de borrado y toasts de éxito/error.

## Stack
- Backend: Express + TypeScript, Prisma ORM (PostgreSQL)
- Frontend: Next.js (App Router) + React + TypeScript
- Estilos: TailwindCSS tema oscuro
- UI feedback: SweetAlert2 (toasts y confirmaciones)

## Estructura
```
contact-directory/
  backend/   # API REST Express + Prisma
  frontend/  # Next.js App Router
```

## Requisitos previos
- Node.js 18+
- PostgreSQL en marcha (p. ej. base `contact_directory`)
- npm (se usan comandos npm)

## Arranque rápido (todo junto)
```bash
cd contact-directory
npm install          # instala root + workspaces
npm run dev          # backend en 4000 y frontend en 3000
```
Variables esperadas:
- backend/.env → `DATABASE_URL` y opcional `PORT` (por defecto 4000)
- frontend/.env.local → `NEXT_PUBLIC_API_BASE_URL` (por defecto http://localhost:4000/api)

## Backend (Express + Prisma)
1) Configura env:
```bash
cd backend
cp .env.example .env
# edita DATABASE_URL (postgres) y PORT si quieres
```
2) Instala y genera cliente Prisma:
```bash
npm install
npx prisma generate
```
3) Migración inicial (crea tabla Contact):
```bash
npm run prisma:migrate   # prisma migrate dev --name init
```
4) (Opcional) Seed de 15 contactos ejemplo:
```bash
npm run prisma:seed
```
5) Levanta en dev:
```bash
npm run dev   # http://localhost:4000/api
```

### Endpoints clave
- `GET /api/contacts?q=texto&page=1&pageSize=12` — lista paginada (por defecto 12). Busca en nombre/email/teléfono/empresa (insensible a mayúsculas) y responde `{ data, total, page, pageSize, pageCount }`, ordenado alfabéticamente.
- `GET /api/contacts/:id` — obtiene un contacto.
- `POST /api/contacts` — crea `{ name, email, phone, company? }`.
- `PUT /api/contacts/:id` — actualiza.
- `DELETE /api/contacts/:id` — elimina.
- `GET /api/health` — ping.

## Frontend (Next.js)
1) Env:
```bash
cd frontend
cp .env.example .env.local
# ajusta NEXT_PUBLIC_API_BASE_URL si el backend no está en 4000
```
2) Instala y arranca:
```bash
npm install
npm run dev   # http://localhost:3000
```

Paginación en UI: muestra 12 contactos por página con controles Anterior/Siguiente y mantiene la búsqueda aplicada.

## Scripts útiles
- Raíz: `npm run dev` (ambos), `npm run db:migrate`, `npm run db:generate`, `npm run db:seed`
- Backend: `npm run dev`, `npm run build`, `npm start`, `npm run prisma:generate`, `npm run prisma:migrate`, `npm run prisma:seed`
- Frontend: `npm run dev`, `npm run build`, `npm start`, `npm run lint`

## Decisiones técnicas (por qué)
- **Express + TS**: mínima fricción para CRUD y middlewares simples.
- **Prisma**: tipado end-to-end, migraciones y upsert para seeds idempotentes.
- **Zod**: validación clara de payloads, errores consistentes (400) y manejo de códigos Prisma (409 duplicado, 404 no hallado).
- **TailwindCSS**: rapidez para replicar el diseño oscuro sin dependencias extra de UI.
- **SweetAlert2**: toasts y confirmaciones coherentes con el tema (contraste verde/rojo sobre fondo oscuro).
- **Next.js App Router**: componentes cliente para manejar estado y llamadas; base URL configurable por env.

## Notas
- Si cambias el puerto del backend, actualiza `NEXT_PUBLIC_API_BASE_URL` y reinicia el front.
- Para producción, ejecuta `npm run build` en backend y frontend y orquesta con tu proceso/PM o proxy.
- Prisma (5.10.x): el `datasource url = env("DATABASE_URL")` en `prisma/schema.prisma` es correcto. Si la extensión de Prisma en el editor (preview de v7) muestra un warning, es un falso positivo para 5.x. Verifica con `npx prisma -v` / `npx prisma generate`. Al migrar a Prisma 6/7 sí se debe mover la URL a `prisma.config.ts` y pasar `adapter`/`accelerateUrl` al `PrismaClient` (https://pris.ly/d/config-datasource).
