# UniWork Full Stack

UniWork is split into two applications:

- `app/`: Next.js frontend and page rendering.
- `backend/`: NestJS REST API. Authentication, authorization, validation, and data access live here.
- MongoDB: accessed only by NestJS through Mongoose.

## Requirements

- Node.js 20 or newer
- npm
- A MongoDB database (local or Atlas)

## Configuration

Copy `.env.example` to `.env.local` in the project root and fill in:

- `MONGODB_URI`: the real MongoDB connection string.
- `JWT_SECRET`: a long random secret used to sign login sessions.
- `BACKEND_URL`: keep `http://localhost:4000` for local development.

Never commit `.env.local` or real credentials.

## Install and run

Install the frontend dependencies from the project root:

```bash
npm ci
```

Install NestJS dependencies:

```bash
npm --prefix backend install
```

Run the backend and frontend in separate terminals:

```bash
npm run backend:dev
```

```bash
npm run dev
```

Open `http://localhost:3000`. Next.js routes `/api/*` to NestJS at port 4000. The login cookie is HTTP-only, and NestJS validates it on protected API routes.

## Production builds

```bash
npm run backend:build
npm run build
```

Start the built NestJS API and Next.js app separately with `npm run backend:start` and `npm start`.
