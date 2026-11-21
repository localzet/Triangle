# Triangle

Triangle is a starter template for Vue and Nuxt applications. It combines a minimal application with a reusable Localzet layer that provides UI components, layouts, composables, and Tailwind CSS configuration.

Triangle helps teams start the interface layer. It does not include an API, database, authentication, session storage, or production infrastructure.

[Русская версия](README.md) · [Nuxt documentation](https://nuxt.com/docs/4.x) · [Support](SUPPORT.md)

## Requirements

- Node.js `^22.22.3`, `^24.15.0`, or `>=26.0.0`.
- pnpm `12.21.0` or newer. The lockfile's generating version is pinned in `package.json`.
- Git to use `install.sh` or `install.ps1`.

## Quick start

```sh
npm install --global pnpm@12.21.0
git clone --depth 1 https://github.com/localzet/Triangle.git
cd Triangle
pnpm install --frozen-lockfile
pnpm dev
```

The app is available at `http://localhost:3000`. `pnpm dev` starts the Nuxt development server. To expose it to your local network, set the host explicitly with `pnpm --filter=app exec nuxi dev --host 0.0.0.0`; do not expose a development server to an untrusted network.

To create an app from the latest published template, run the installer in an empty target directory:

```sh
mkdir my-triangle-app
cd my-triangle-app
bash <(curl -fsSL https://raw.githubusercontent.com/localzet/Triangle/main/install.sh)
```

The installer requires Git and Node.js. It refuses to copy the template into a non-empty directory and installs dependencies from the pinned lockfile.

## Structure

```text
app/                    Nuxt starter application
layers/localzet/        shared Localzet UI layer
  components/           UI components
  composables/          composables and UI state
  layouts/              application layouts
  modules/              local Nuxt modules
  types/                Nuxt type extensions
```

The workspace uses pnpm. The app extends `layers/localzet`; both Nuxt configurations explicitly set `srcDir: '.'` to preserve the existing source layout.

## Checks and builds

```sh
pnpm test                 # lint, dependency audit, unit tests, typecheck, build, and integration tests
pnpm run test:lint        # ESLint without changing files
pnpm run test:tsc         # Nuxt / TypeScript typecheck
pnpm run build            # production SSR build
pnpm run generate         # static generation
pnpm run lint:fix         # ESLint autofixes that modify source files
pnpm run clean:all        # remove local build artifacts and node_modules
```

Run the production build with `node app/.output/server/index.mjs` from the repository root. Before publishing, run `pnpm install --frozen-lockfile` and `pnpm test`. GitHub Actions checks the minimum supported Node.js versions 22, 24, and 26, and runs the PowerShell installer guard on Windows.

## Configuration

- `app/app.config.ts` sets the app title. Shared Localzet values and their schema live in `layers/localzet/app.config.ts` and `layers/localzet/nuxt.schema.ts`.
- `layers/localzet/nuxt.config.ts` enables Shuriken UI and notifications. Tailwind CSS 4 is configured in `layers/localzet/assets/css/main.css`.
- Layer components, composables, and layouts are available through Nuxt's layer mechanism.

Verify options against the layer's types and implementation: a configuration example alone does not guarantee third-party behavior.

## Security and boundaries

- Do not put secrets in `app.config.ts`, source files, `NUXT_PUBLIC_*` variables, or the browser bundle.
- Do not expose the development server or preview build to the public internet without separate protection.
- This template does not provide server-side authentication, authorization, an API, or access controls.
- Report suspected vulnerabilities under the [security policy](SECURITY.md), not in a public issue.

## Contributing and license

Read the [contribution guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md) before submitting changes. The project is licensed under [AGPL-3.0-or-later](LICENSE).
