# Vnuchoke Themes — Obsidian

![Vnuchoke Themes](screenshot.png)

Личная коллекция цветовых схем для Obsidian (Desktop и Mobile) с переключением палитр через **Style Settings**.

## Включённые схемы

- **Primer Dark** (по умолчанию) — обновлённая палитра Primer Dark, подчёркивание `h1`/`h2`, фикс размера шрифта таблиц в popout-окнах, стилизация `<kbd>`, Properties, Callouts, Canvas и Bases.

## Установка через BRAT (ПК, телефон, планшет)

1. Установите плагины **BRAT** и (для выбора между будущими схемами) **Style Settings**.
2. Откройте **Settings → BRAT → Beta Theme List → Add beta theme**.
3. Вставьте:
   ```text
   https://github.com/Vnuchoke/obsidian-themes
   ```
4. Выберите **Vnuchoke Themes** в **Settings → Appearance → Themes**.

## Как добавить новую схему

1. Добавьте файл `src/schemes/<slug>.css` с переменными `body.vnuchoke-scheme-<slug>.theme-dark { ... }` (или `.theme-light`).
2. Добавьте опцию в `src/settings-header.css` (`vnuchoke-scheme` → `options`).
3. Запустите `npm run build` и `npm run verify`, обновите версию в `manifest.json` и `package.json`.
4. Запушьте тег `X.Y.Z` (без префикса `v`!) — GitHub Actions создаст релиз с `manifest.json` и `theme.css`, и BRAT обновит тему на всех устройствах.

## Лицензия

MIT — см. [LICENSE](LICENSE) и [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
