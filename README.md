# Nexora Studios

Nexora Studios is a standalone React and TypeScript web app for the studio’s Discord community and Minecraft server services. It runs as a normal Vite project and does not require Bolt to start or build.

## Run locally

```bash
git clone https://github.com/suddossssod-stack/nexora-studios.git
cd nexora-studios
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. It can be deployed to a static web host that supports Vite builds.

## Scripts

- `npm run dev` — start the local development server
- `npm run build` — create the production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
- `npm run typecheck` — run the TypeScript check

The workspace links to the studio’s Discord invite and displays its Venmo handle.
