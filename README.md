# PrepPortal

PrepPortal is a placement preparation portal built with React 18, Vite, Express, MongoDB, Mongoose, JWT and bcryptjs. It includes student accounts, company style mock tests, answer review, placement insights, a test attempt leaderboard, profile history and an AI interview preview. The interview service itself is intentionally not implemented.

## Project layout

```text
server/   Express API, MongoDB models, routes, auth middleware and demo seed data
client/   React app, responsive dashboard and placement preparation pages
```

## Requirements

- Node.js 18 or newer
- MongoDB running locally, or a MongoDB Atlas connection URI

## Setup

1. Install dependencies from the project root:

   ```bash
   npm run install:all
   ```

2. Copy `server/.env.example` to `server/.env`, then set `MONGO_URI` and replace `JWT_SECRET` with a long random value.

3. Load the demo test and placement records:

   ```bash
   npm run seed
   ```

4. Start the API and Vite development server together:

   ```bash
   npm run dev
   ```

The client is at `http://localhost:5173`; the API is at `http://localhost:5000`. The API health endpoint is `/api/health`. To run either side independently, use `npm run dev:server` or `npm run dev:client` from the root.

## API overview

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PATCH /api/auth/me`
- `GET /api/tests`, `GET /api/tests/:id`, `POST /api/tests/:id/submit`
- `GET /api/attempts/me`, `GET /api/attempts/stats`, `GET /api/attempts/leaderboard`
- `GET /api/placements`

Protected routes use `Authorization: Bearer <token>`. Tokens expire after seven days; passwords are hashed with bcryptjs.

## Notes

- The demo seed command replaces existing test and placement records in the configured database.
- `VITE_API_URL` can override the client API base URL for deployment.
- Placement examples are illustrative demo records. Replace them with verified institution data before using them as factual guidance.
- The AI interview page is a frontend preview only and does not call an AI service.
