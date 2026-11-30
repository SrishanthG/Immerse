# Repository Guidelines

## Project Structure & Module Organization

Immerse recommends media for language-learning immersion based on proficiency, goals, and interests. It is a React application written in TypeScript and built with Vite.

- `src/main.tsx` initializes React and imports global styles.
- `src/components/` contains UI components; `Home.tsx` is the current root component.
- `src/index.css` holds global CSS; `src/assets/` is available for imported assets.
- `public/` holds static assets served directly by Vite.
- Root configuration includes `vite.config.ts`, `tsconfig*.json`, and `.oxlintrc.json`.
- `dist/` is generated build output and is ignored by Git.
- `src/styles/` contains styling for components

## Build, Test, and Development Commands

Use npm and keep `package-lock.json` synchronized with dependency changes.

- `npm ci`: install dependencies from the lockfile.
- `npm run dev`: start the Vite development server.
- `npm run build`: run TypeScript project checks and produce a production build.
- `npm run lint`: run Oxlint with React, TypeScript, and type-aware checks.
- `npm run preview`: serve the production build locally after building.

## Coding Style & Naming Conventions

Use two-space indentation, single-quoted JavaScript strings, and ES module imports. Existing files vary in semicolon usage; follow nearby code. Use PascalCase for component names and filenames, such as `MediaCard.tsx`, and camelCase for functions and variables. Keep React components in `.tsx` files and non-JSX utilities in `.ts` files. Follow React's Rules of Hooks and avoid unused imports, variables, and parameters. No formatter is configured.

## Testing Guidelines

No automated test framework, test script, or coverage threshold is currently configured. Before submitting changes, run `npm run lint` and `npm run build`, then manually verify affected interactions using the development server. Include verification steps in the pull request. If introducing automated tests, document the framework, file naming convention, and execution command.

## Commit & Pull Request Guidelines

Recent commits use short, imperative descriptions, sometimes prefixed with `Setup:`. Use concise messages describing the change; no strict commit format is established. Pull requests should explain the purpose, summarize behavior changes, link relevant issues, and list validation performed. Include screenshots for visible UI changes and keep unrelated cleanup separate.
