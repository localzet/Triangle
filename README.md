# Triangle

Triangle — рабочая область Nuxt 4 и Vue 3 для создания веб-интерфейсов. В ней есть стартовое приложение и отдельный переиспользуемый слой Localzet: UI-компоненты и раскладки, composable-функции и оформление на Tailwind CSS 4.

Проект ускоряет разработку клиентской части. Он не поставляет API, базу данных, аутентификацию, авторизацию, хранение сессий или production-инфраструктуру.

[English version](README.en.md) · [Документация Nuxt](https://nuxt.com/docs/4.x) · [Обсуждения и поддержка](SUPPORT.md)

## Что входит в репозиторий

- `app/` — пример Nuxt-приложения с SSR-сборкой и статической генерацией.
- `layers/localzet/` — Nuxt layer с компонентами, layouts, composable-функциями, настройками Shuriken UI и модулем уведомлений.
- `install.sh` и `install.ps1` — установщики последнего GitHub-релиза в пустой каталог.

Слой подключён к приложению через `extends: ['../layers/localzet']`. Этот пример рассчитан на приложение внутри workspace. Отдельный пакет `@localzet/triangle-layer` пока не опубликован в npm, поэтому установка по этому имени во внешнем проекте недоступна. Перед интеграцией сверяйте требования Nuxt и зависимости в `layers/localzet/package.json`.

## Требования

- Node.js `^22.22.3`, `^24.15.0` или `>=26.0.0`.
- pnpm `12.21.0` или новее. Версия, с которой создан lockfile, закреплена в `package.json`.
- Git — для установки шаблона через `install.sh` или `install.ps1`.

## Быстрый запуск

```sh
npm install --global pnpm@12.21.0
git clone --depth 1 https://github.com/localzet/Triangle.git
cd Triangle
pnpm install --frozen-lockfile
pnpm dev
```

Приложение открывается по адресу `http://localhost:3000`. Команда `pnpm dev` запускает Nuxt dev server. Для доступа из локальной сети задайте host явно: `pnpm --filter=app exec nuxi dev --host 0.0.0.0`; не открывайте dev server в недоверенной сети.

Чтобы создать проект из последнего GitHub-релиза, запустите установщик в пустой целевой папке. Он проверит версию Node.js, загрузит тег последнего релиза, удалит `.git` из копии шаблона и установит зависимости по lockfile.

```sh
mkdir my-triangle-app
cd my-triangle-app
bash <(curl -fsSL https://raw.githubusercontent.com/localzet/Triangle/main/install.sh)
```

Установщик требует Git, Node.js и npm; Bash-версия также требует `curl`. В Windows скачайте скрипт отдельно от целевого каталога:

```powershell
$installer = Join-Path $env:TEMP 'triangle-install.ps1'
Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/localzet/Triangle/main/install.ps1' -OutFile $installer
New-Item -ItemType Directory -Path .\my-triangle-app
pwsh -NoProfile -File $installer -TargetPath .\my-triangle-app
```

Оба установщика завершаются с ошибкой, если каталог назначения не пуст. Они загружают опубликованный GitHub-релиз, а не незакоммиченные файлы текущей ветки.

## Структура

```text
app/                    Nuxt-приложение-шаблон
layers/localzet/        общий UI-слой Localzet
  components/           компоненты интерфейса
  composables/          composable-функции и состояние интерфейса
  layouts/              раскладки приложения
  modules/              локальные Nuxt-модули
  types/                расширения типов Nuxt
```

Рабочая область использует pnpm. Приложение расширяет `layers/localzet`; в обеих конфигурациях Nuxt явно задан `srcDir: '.'`, чтобы сохранить существующую структуру исходников. Root-пакет `@localzet/triangle` и пакет слоя `@localzet/triangle-layer` описаны отдельно в `package.json` и `layers/localzet/package.json`.

## Проверки и сборка

```sh
pnpm test                 # lint, audit, unit-тесты, typecheck, build и integration tests
pnpm run test:lint        # ESLint без изменения файлов
pnpm run test:tsc         # Nuxt / TypeScript typecheck
pnpm run build            # production SSR build
pnpm run generate         # статическая генерация
pnpm run lint:fix         # исправления ESLint с изменением исходников
pnpm run clean:all        # удалить локальные build-артефакты и node_modules
```

Production SSR-сборка запускается командой `node app/.output/server/index.mjs` из корня репозитория. `pnpm generate` создаёт статический сайт; размещение и настройка хостинга выполняются отдельно. Если запускаете `pnpm run test:integration` отдельно, сначала выполните `pnpm run build`: smoke-проверка использует `app/.output`.

Перед отправкой изменений выполните `pnpm install --frozen-lockfile` и `pnpm test`. GitHub Actions проверяет Node.js 22.22.3, 24.15.0 и 26.0.0, а отдельная Windows-задача проверяет защиту PowerShell-установщика от копирования в непустой каталог.

## Настройка

- `app/app.config.ts` задаёт заголовок приложения. Общие значения Localzet и схему конфигурации можно найти в `layers/localzet/app.config.ts` и `layers/localzet/nuxt.schema.ts`.
- `layers/localzet/nuxt.config.ts` подключает Shuriken UI и уведомления. Tailwind CSS 4 и его тема настраиваются через `layers/localzet/assets/css/main.css`.
- Компоненты, composable-функции и layouts слоя доступны приложению через механизм Nuxt layers.

Проверяйте доступные параметры в типах и реализации слоя: пример конфигурации сам по себе не гарантирует поведение стороннего компонента.

## Безопасность и ограничения

- Не помещайте секреты в `app.config.ts`, исходники, переменные `NUXT_PUBLIC_*` или браузерную сборку.
- Не включайте dev server или preview build в публичный интернет без отдельной защиты.
- Шаблон не добавляет серверную аутентификацию, авторизацию, API или ограничения доступа.
- Сообщайте о найденных уязвимостях по правилам [политики безопасности](SECURITY.md), а не через публичный issue.

## Участие и лицензия

Перед отправкой изменений прочитайте [правила участия](CONTRIBUTING.md) и [кодекс поведения](CODE_OF_CONDUCT.md). Лицензия проекта — [AGPL-3.0-or-later](LICENSE).
