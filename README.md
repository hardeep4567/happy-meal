# Happy Meal

A frontend recipe discovery app built with Next.js. Browse and search meals from TheMealDB, view recipe details, and save favorites in your browser.

No database or backend setup is required.

## Requirements

- Node.js (compatible with Next.js 16)

## Getting started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app retrieves recipe data from TheMealDB and stores favorites in the browser.

## Deploy to Netlify

1. Push this project to a Git provider and import the repository in Netlify.
2. Keep the base directory at the project root. Netlify uses `npm run build` from `netlify.toml` and detects Next.js automatically.
3. Deploy the site. No database credentials or other environment variables are needed.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint
- `npm run typecheck` — run the TypeScript check
