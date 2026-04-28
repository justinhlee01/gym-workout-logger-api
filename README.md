# Gym Workout Logger API

A REST API for tracking gym sessions, exercises, and performance logs. Built with Node.js, Express, PostgreSQL, and Prisma.

## Tech Stack

- **Runtime:** Node.js (ES modules)
- **Framework:** Express
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** JWT (jsonwebtoken) + bcrypt
- **Validation:** Zod
- **Docs:** Swagger UI (swagger-jsdoc + swagger-ui-express)

## Project Structure

```
src/
├── config/         Prisma client singleton
├── controllers/    Thin HTTP layer
├── docs/           Swagger spec
├── middleware/     auth, authorize, validate, error handler
├── repositories/   DB access (Prisma calls)
├── routes/         Express routers + Swagger JSDoc
├── services/       Business logic
├── utils/          errors, jwt, parseId, asyncHandler
├── validators/     Zod schemas
├── app.js          Express app factory
└── server.js       Bootstrap
prisma/
├── schema.prisma   Data model
└── seed.js         Sample data
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a local PostgreSQL database, then update `.env`:
   ```
   DATABASE_URL="postgresql://USER:PASS@localhost:5432/gym_logger?schema=public"
   JWT_SECRET="any-long-random-string"
   ```

3. Run migrations and seed:
   ```bash
   npx prisma migrate dev --name init
   npm run seed
   ```

4. Start dev server:
   ```bash
   npm run dev
   ```

5. Open Swagger UI: http://localhost:3000/api/docs

## Seeded Credentials

| Email | Password | Role |
|---|---|---|
| `admin@example.com` | `Password123!` | ADMIN |
| `owner@example.com` | `Password123!` | USER |
| `not-owner@example.com` | `Password123!` | USER |

The `owner` user owns workout id 1 and its log. The `not-owner` user owns workout id 2 and its log.

## Endpoints

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`

### Workouts (auth required, ownership-scoped)
- `GET /api/workouts`
- `POST /api/workouts`
- `GET /api/workouts/:id`
- `PUT /api/workouts/:id`
- `DELETE /api/workouts/:id`

### Exercises (auth required; write ops are admin-only)
- `GET /api/exercises`
- `POST /api/exercises` (ADMIN)
- `GET /api/exercises/:id`
- `PUT /api/exercises/:id` (ADMIN)
- `DELETE /api/exercises/:id` (ADMIN)

### Logs (auth required, ownership-scoped via parent workout)
- `GET /api/logs`
- `POST /api/logs`
- `GET /api/logs/:id`
- `PUT /api/logs/:id`
- `DELETE /api/logs/:id`

## Deployment (Render)

1. Push the repo to GitHub.
2. On Render, create a **PostgreSQL** instance. Copy its **Internal Database URL**.
3. Create a **Web Service** from your GitHub repo. Render reads `render.yaml`.
4. Set environment variables on the web service:
   - `DATABASE_URL` → the Internal Database URL from step 2
   - `JWT_SECRET` → generate a long random string (Render can auto-generate)
5. Deploy. The build command runs `prisma migrate deploy` and `node prisma/seed.js` automatically.
6. Visit `https://YOUR-APP.onrender.com/api/docs`.

> Note: Render's free tier sleeps after 15 minutes of inactivity. First request after sleep takes ~30 seconds.
