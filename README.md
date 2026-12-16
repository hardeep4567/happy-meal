# Happy Meal

A recipe discovery app built with Next.js. Browse and search meals from TheMealDB, view recipe details, and save favorites in your browser.

## Requirements

- Node.js (compatible with Next.js 16)
- PostgreSQL

## Getting started

Install the dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and set the PostgreSQL connection string:

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app retrieves recipe data from TheMealDB. The `/api/health` endpoint checks the PostgreSQL connection.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint
- `npm run typecheck` — run the TypeScript check
