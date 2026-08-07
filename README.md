# Laptop Configuration & Pricing Management System

A MERN stack web app for sales executives to manage laptop components, build
configurations, auto-calculate pricing, and preserve historical quotation pricing even
after component prices change later.

## Tech Stack
- **Frontend:** React (Vite), React Router, Redux Toolkit, Tailwind CSS v4
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt

## Project Structure
```
laptop-config-system/
  backend/     Express API (models, controllers, routes, middleware)
  frontend/    React app (Vite + Redux Toolkit + Tailwind)
```

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```
Edit `.env` and set:
- `MONGO_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` — any long random string

Then seed demo data (creates an admin user, a sales exec user, and ~16 sample
components across all categories):
```bash
node seed.js
```

Run the server:
```bash
npm run dev
```
Backend runs on `http://localhost:5000`.

**Demo logins after seeding:**
- Admin: `admin@demo.com` / `admin123`
- Sales Exec: `sales@demo.com` / `sales123`

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
```
`VITE_API_URL` in `.env` should point to your backend (`http://localhost:5000/api`
by default).

Run the dev server:
```bash
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Core Design Decision: Historical Pricing Preservation

When a configuration is saved, each selected component's name/category/price is
**snapshotted** into the configuration document itself (`priceAtSelection`), not just
referenced by ID. So if a component's `currentPrice` changes later in the catalog,
every previously saved configuration keeps showing its original price and total —
nothing recalculates retroactively.

- **Draft** configurations re-fetch current prices and recompute their snapshot each
  time they're edited.
- **Finalized** configurations are frozen permanently and can no longer be edited.
- Components are **soft-deleted** (`isActive: false`), never hard-deleted, so old
  configurations that reference them keep resolving correctly.
- Every price change to a component is logged to `ComponentPriceHistory` for audit
  purposes, independent of any specific configuration.

## Deployment
- Backend → Render (Node web service, add the same env vars as `.env`)
- Frontend → Vercel (set `VITE_API_URL` to your deployed backend URL + `/api`)

## API Overview
See `backend/routes/` for the full route list. Key endpoints:
- `POST /api/auth/login` / `POST /api/auth/register`
- `GET/POST/PUT/DELETE /api/components`
- `GET/POST/PUT /api/configurations`, `PATCH /api/configurations/:id/finalize`
