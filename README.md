# Tauri + React + Typescript

This template should help get you started developing with Tauri, React and Typescript in Vite.

## Code quality

- `pnpm lint` checks the project with ESLint.
- `pnpm format` formats supported files with Prettier.
- `pnpm format:check` checks formatting without changing files.

## Routing and tests

The app uses React Router with hash-based URLs, which work with the Tauri desktop build. Starter routes are `/`, `/login`, and `/register`; unknown paths show a not-found page.

- `pnpm test` runs Vitest in watch mode.
- `pnpm test:run` runs the test suite once.

## Styling

Tailwind CSS v4 and shadcn/ui are configured with the `@/` import alias. Add UI components with `pnpm exec shadcn add <component>`. The Tailwind preflight reset is intentionally not enabled so the starter screens keep their existing appearance.

Styling dependencies are pinned to exact versions in `package.json`.

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)
