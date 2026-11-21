# Triangle

Triangle — стартовый шаблон для приложений на Vue и Nuxt. В репозитории собраны минимальное приложение и переиспользуемый слой Localzet с готовыми компонентами, раскладками, composable-функциями и настройками Tailwind CSS.

Triangle помогает быстро начать интерфейсную часть приложения. В шаблон не входят API, база данных, авторизация, хранение сессий или готовая production-инфраструктура.

[English version](README.en.md) · [Документация Nuxt](https://nuxt.com/docs/4.x) · [Обсуждения и поддержка](SUPPORT.md)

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

Чтобы создать проект из последнего опубликованного шаблона, используйте установщик в пустой целевой папке:

```sh
mkdir my-triangle-app
cd my-triangle-app
bash <(curl -fsSL https://raw.githubusercontent.com/localzet/Triangle/main/install.sh)
```

Установщик требует Git и Node.js. Он откажется копировать шаблон в непустой каталог и устанавливает зависимости из зафиксированного lockfile.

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

Рабочая область использует pnpm. Приложение расширяет `layers/localzet`; в обеих конфигурациях Nuxt явно задан `srcDir: '.'`, чтобы сохранить существующую структуру исходников.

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

Production-сборка запускается командой `node app/.output/server/index.mjs` из корня приложения. Перед публикацией заново выполните `pnpm install --frozen-lockfile` и `pnpm test`. GitHub Actions проверяет минимальные поддерживаемые версии Node.js 22, 24 и 26, а также PowerShell-установщик на Windows.

## Настройка

- `app/app.config.ts` задаёт заголовок приложения. Общие значения Localzet и схему конфигурации можно найти в `layers/localzet/app.config.ts` и `layers/localzet/nuxt.schema.ts`.
- `layers/localzet/nuxt.config.ts` подключает Shuriken UI и уведомления. Tailwind CSS 4 настраивается через `layers/localzet/assets/css/main.css`.
- Компоненты, composable-функции и layouts слоя доступны приложению через механизм Nuxt layers.

Проверяйте доступные параметры в типах и реализации слоя: пример конфигурации сам по себе не гарантирует поведение стороннего компонента.

## Безопасность и ограничения

- Не помещайте секреты в `app.config.ts`, исходники, переменные `NUXT_PUBLIC_*` или браузерную сборку.
- Не включайте dev server или preview build в публичный интернет без отдельной защиты.
- Шаблон не добавляет серверную аутентификацию, авторизацию, API или ограничения доступа.
- Сообщайте о найденных уязвимостях по правилам [политики безопасности](SECURITY.md), а не через публичный issue.

## Участие и лицензия

Перед отправкой изменений прочитайте [правила участия](CONTRIBUTING.md) и [кодекс поведения](CODE_OF_CONDUCT.md). Лицензия проекта — [AGPL-3.0-or-later](LICENSE).
