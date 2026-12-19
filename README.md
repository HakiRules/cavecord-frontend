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

## Backend API URL

Local development reads `VITE_API_BASE_URL` from `.env.development`, which defaults to `http://localhost:3000`. For a production Tauri build, set `VITE_API_BASE_URL` to the backend's HTTPS URL before building; the Vite config rejects production builds without a valid HTTPS URL. You can set it in an ignored `.env.production.local` file or in the build environment, for example in PowerShell:

```powershell
$env:VITE_API_BASE_URL = "https://api.example.com"
pnpm tauri build
```

The value is embedded in the compiled application, so changing a `.env` file on an end user's PC after installation will not change the API URL. Build separate artifacts for different backend environments.

The backend's credentialed CORS allowlist should contain the development origin and the fixed Tauri origins for the platforms being shipped; it should not reflect arbitrary origins.

## Styling

Tailwind CSS v4 and shadcn/ui are configured with the `@/` import alias. Add UI components with `pnpm exec shadcn add <component>`. The Tailwind preflight reset is intentionally not enabled so the starter screens keep their existing appearance.

Styling dependencies are pinned to exact versions in `package.json`.

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)
