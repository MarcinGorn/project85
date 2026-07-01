# Project 85

Personal offline fitness PWA built with React, TypeScript, Vite, TailwindCSS, React Router, Dexie, and Recharts.

## Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Architecture

The project follows a Clean Architecture-inspired structure:

- `src/domain`: entities and repository contracts.
- `src/application`: use cases and application services.
- `src/infrastructure`: browser, PWA, and IndexedDB/Dexie implementations.
- `src/presentation`: React pages, components, layout, routes, and styles.
- `src/shared`: cross-cutting utilities and constants.

The app is local-first, offline-capable, and has no backend or authentication.
