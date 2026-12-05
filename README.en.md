# Triangle

Triangle is a Nuxt 4 and Vue 3 workspace for building web interfaces. It contains a starter application and a reusable Localzet layer with UI components and layouts, composables, and Tailwind CSS 4 styling.

Triangle accelerates frontend development. It does not provide an API, database, authentication, authorization, session storage, or production infrastructure.

[Русская версия](README.md) · [Nuxt documentation](https://nuxt.com/docs/4.x) · [Support](SUPPORT.md)

## What is included

- `app/` — a Nuxt example application with SSR build and static generation.
- `layers/localzet/` — a Nuxt layer with components, layouts, composables, Shuriken UI configuration, and a notification module.
- `install.sh` and `install.ps1` — installers for the latest GitHub release into an empty directory.

The example app includes the layer with `extends: ['../layers/localzet']`; this path is for an app inside the workspace. The separate `@localzet/triangle-layer` package is not published to npm yet, so installing it by that name in an external project is not available. Before integrating the layer, check its Nuxt requirements and dependencies in `layers/localzet/package.json`.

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

To create an app from the latest GitHub release, run the installer in an empty target directory. It checks Node.js, downloads the latest release tag, removes `.git` from the copied template, and installs dependencies from the lockfile.

```sh
mkdir my-triangle-app
cd my-triangle-app
bash <(curl -fsSL https://raw.githubusercontent.com/localzet/Triangle/main/install.sh)
```

The installers require Git, Node.js, and npm; the Bash installer also requires `curl`. On Windows, download the script outside the target directory:

```powershell
$installer = Join-Path $env:TEMP 'triangle-install.ps1'
Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/localzet/Triangle/main/install.ps1' -OutFile $installer
New-Item -ItemType Directory -Path .\my-triangle-app
pwsh -NoProfile -File $installer -TargetPath .\my-triangle-app
```

Both installers refuse to copy into a non-empty directory. They install a published GitHub release, not uncommitted files from the current branch.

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

The workspace uses pnpm. The app extends `layers/localzet`; both Nuxt configurations explicitly set `srcDir: '.'` to preserve the existing source layout. The root package `@localzet/triangle` and the layer package `@localzet/triangle-layer` have separate manifests at `package.json` and `layers/localzet/package.json`.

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

Run the production SSR build with `node app/.output/server/index.mjs` from the repository root. `pnpm generate` creates a static site; hosting is configured separately. If you run `pnpm run test:integration` by itself, build first with `pnpm run build`: the smoke test uses `app/.output`.

Before submitting changes, run `pnpm install --frozen-lockfile` and `pnpm test`. GitHub Actions checks Node.js 22.22.3, 24.15.0, and 26.0.0. A separate Windows job checks that the PowerShell installer refuses a non-empty target directory.

## Configuration

- `app/app.config.ts` sets the app title. Shared Localzet values and their schema live in `layers/localzet/app.config.ts` and `layers/localzet/nuxt.schema.ts`.
- `layers/localzet/nuxt.config.ts` enables Shuriken UI and notifications. Tailwind CSS 4 and its theme are configured in `layers/localzet/assets/css/main.css`.
- Layer components, composables, and layouts are available through Nuxt's layer mechanism.

Verify options against the layer's types and implementation: a configuration example alone does not guarantee third-party behavior.

## Security and boundaries

- Do not put secrets in `app.config.ts`, source files, `NUXT_PUBLIC_*` variables, or the browser bundle.
- Do not expose the development server or preview build to the public internet without separate protection.
- This template does not provide server-side authentication, authorization, an API, or access controls.
- Report suspected vulnerabilities under the [security policy](SECURITY.md), not in a public issue.

## Contributing and license

Read the [contribution guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md) before submitting changes. The project is licensed under [AGPL-3.0-or-later](LICENSE).
