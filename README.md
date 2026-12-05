# PawsAdopt

PawsAdopt is a full-stack web app for an animal shelter. Visitors browse the animals waiting for a home, save favorites and send adoption requests. Shelter staff (admins) add animals, review requests and follow shelter statistics.

![Animal catalog](docs/screenshots/animals.png)

## Screenshots

**Animal details**: photo, health checks, key facts and the adoption call to action.

![Animal details](docs/screenshots/animal-details.png)

**Admin panel**: shelter statistics and a table to manage animals and adoption requests.

![Admin panel](docs/screenshots/admin.png)

**Log in**: email/password or Google sign-in.

![Log in page](docs/screenshots/login.png)

## Features

- **Animal catalog** with search, filters (type, sex, location, status, etc.), sorting and pagination
- **Animal profiles** with photos, health information, temperament and adoption fee; share link
- **Favorites list** for signed-in users
- **Adoption requests**: apply for an animal, then edit or withdraw the request and track its status from the profile
- **Admin panel**: add animals with photo upload, manage the animals table, approve or reject requests with a note, view statistics
- **Accounts**: email/password and Google sign-in, password reset and email change by email, avatar upload, account deletion

## Tech stack

| Part     | Technologies                                                                             |
| -------- | ---------------------------------------------------------------------------------------- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query & Table, React Hook Form, Zod |
| Backend  | Node.js, Express 5, Prisma 7, PostgreSQL, JWT (httpOnly cookie), Multer, SendGrid        |
| Shared   | Validation schemas and constants used by both sides (`shared/`)                          |

## Project structure

```
cat-shelter/
├── backend/            # Express API (TypeScript run natively by Node)
│   ├── prisma/         # schema, migrations, seed script
│   ├── src/            # controllers, routes, middleware, validators, utils
│   └── uploads/        # uploaded images (created at runtime, not in git)
├── frontend/           # React single-page app (Vite)
├── shared/             # code shared by frontend and backend
└── package.json        # npm workspaces root
```

## Getting started

### Prerequisites

- **Node.js 22.18+** (24 LTS or newer recommended). The backend runs `.ts` files directly with Node's built-in type stripping, so no build step is needed for it.
- **npm** (comes with Node.js)
- **PostgreSQL** database: a local install, Docker, or a hosted one such as [Neon](https://neon.tech)

### 1. Install dependencies

```bash
git clone <repository-url> cat-shelter
cd cat-shelter
npm install
```

This installs dependencies for both workspaces (`backend` and `frontend`).

### 2. Configure environment variables

Create `backend/.env`:

```env
# Required
DATABASE_URL="postgresql://user:password@localhost:5432/pawsadopt"
JWT_SECRET="replace-with-a-random-string-of-at-least-32-characters"

# Optional
NODE_ENV=development
PORT=5001                          # API port, default 5001
JWT_EXPIRES_IN=7d                  # session length: 30m, 12h, 7d, ...
FRONTEND_URL=http://localhost:5173 # used in links inside emails
TRUST_PROXY=false                  # set to 1 behind a reverse proxy

# Google sign-in (optional)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Email via SendGrid (optional in development)
SENDGRID_API_KEY=
MAIL_FROM=
```

Create `frontend/.env` (only needed for Google sign-in):

```env
VITE_GOOGLE_CLIENT_ID=
```

A random `JWT_SECRET` can be generated with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

> **Email in development:** if SendGrid is not configured, emails (password reset, email change) are printed to the backend console instead of being sent, so you can copy the links from there. In production SendGrid is required.

> **Google sign-in:** create an OAuth 2.0 Client ID (type "Web application") in the Google Cloud Console and add `http://localhost:5173` to _Authorized JavaScript origins_. Use the same client ID in both `.env` files.

### 3. Set up the database

The Prisma config file is `backend/prisma7.config.ts`, so pass it with `--config`:

```bash
cd backend
npx prisma migrate deploy --config prisma7.config.ts   # create the tables
npx prisma generate --config prisma7.config.ts         # generate the Prisma client
cd ..
```

Optionally fill the database with sample animals:

```bash
npm run seed:animals
```

Animals are seeded without an owner unless `SEED_CREATOR_ID` is set to an existing user ID.

### 4. Run in development

Start the API and the frontend in two terminals:

```bash
npm run dev            # backend on http://localhost:5001 (auto-restarts on changes)
npm run dev:frontend   # frontend on http://localhost:5173
```

Open http://localhost:5173. The Vite dev server proxies `/api` and `/uploads` to the backend.

### 5. Make yourself an admin

New accounts are regular users. To get access to the admin panel, sign up, then set `isAdmin` to `true` for your user, for example with Prisma Studio:

```bash
cd backend
npx prisma studio --config prisma7.config.ts
```

or with SQL:

```sql
UPDATE "User" SET "isAdmin" = true WHERE email = 'you@example.com';
```

Log out and back in to see the **Admin** section.

## Production deployment

In production the Express server serves both the API and the built frontend from a single port.

```bash
npm run build                                            # install deps and build frontend/dist
cd backend
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
cd ..
NODE_ENV=production npm start                            # serves everything on $PORT
```

Checklist:

- Set `NODE_ENV=production`, a strong `JWT_SECRET`, and `FRONTEND_URL` to the public URL of the site.
- Configure `SENDGRID_API_KEY` and `MAIL_FROM` (a verified SendGrid sender); emails fail without them in production.
- Set `VITE_GOOGLE_CLIENT_ID` **before** `npm run build`, since Vite embeds it at build time, and add the production domain to the Google OAuth origins.
- Behind a reverse proxy (Nginx, Render, Railway, etc.) set `TRUST_PROXY=1` so rate limiting sees real client IPs.
- Keep `backend/uploads/` on persistent storage: uploaded photos and avatars are stored there.

## Scripts

Run from the repository root:

| Command                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Start the backend with auto-reload (nodemon)      |
| `npm run dev:frontend` | Start the Vite dev server                         |
| `npm run build`        | Install dependencies and build the frontend       |
| `npm start`            | Start the backend (serves the built frontend too) |
| `npm run typecheck`    | Type-check backend and frontend                   |
| `npm run format`       | Format the code with Prettier                     |
| `npm run seed:animals` | Add sample animals to the database                |
