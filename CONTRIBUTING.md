# Contributing

Thanks for helping improve Triangle. Keep changes focused and verify user-visible behavior against the actual Nuxt app and Localzet layer.

## Before opening a pull request

1. Open an issue for a large feature or a change to the public layer API.
2. Create a branch from `main` and use a Conventional Commit title.
3. Keep generated files, build output, secrets, and unrelated formatting out of the diff.
4. Add or update checks when behavior changes, and update both README languages when setup or runtime requirements change.

Use the supported Node.js and pnpm versions from `package.json`, then run:

```sh
pnpm install --frozen-lockfile
pnpm test
```

`pnpm run lint:fix` edits files; review its diff before committing. `pnpm test` runs read-only lint, dependency audit, unit tests, typecheck, a production build, installer protection, and an HTTP smoke test. If you run `pnpm run test:integration` by itself, build first with `pnpm run build`; it uses `app/.output`.

GitHub Actions also parses `install.ps1` and checks its non-empty target guard on Windows. Run that check locally with `pwsh -NoProfile -File tests/integration/installer-protection.ps1` when PowerShell is available.

## Review expectations

- Describe the problem, behavior change, compatibility impact, and verification performed.
- For UI changes, include before/after screenshots at desktop and narrow viewport sizes when layout changes.
- For dependency changes, record the package versions and any migration required by the supported Node.js range.
- Do not include secrets, production data, generated `.nuxt` output, or `node_modules`.

## Security reports

Do not file a public issue for a suspected vulnerability. Follow [SECURITY.md](SECURITY.md).
