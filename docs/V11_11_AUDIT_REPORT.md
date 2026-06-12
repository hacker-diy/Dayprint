# Dayprint V11.11 Audit Report

## Исправлено

- Обновлён service worker cache name: `dayprint-v11-11-pwa-audit-fixes`.
- В precache добавлены локальные assets, которые уже лежат в проекте: `apple-touch-icon-192.png`, `apple-touch-icon-512.png`, `assets/emblems/emblems.json`.
- Исправлена обработка сохранённой даты из `localStorage`: некорректная дата больше не принимается как валидное состояние.
- Усилен PNG export/share fallback: `canvas.toBlob` теперь имеет dataURL fallback, а отсутствие `File` не валит flow.
- Убран мелкий CSS-дубль `display: inline-flex` в `.hero-kicker`.
- Обновлены version notes под V11.11.

## Не менялось

- Расчёт возраста.
- Расчёт западного знака.
- Расчёт китайского знака и таблица китайского Нового года.
- Picker-логика выбора даты.
- Звук.
- Manifest values: `start_url`, `scope`, `display`, `orientation`.
- Общая standalone PWA-архитектура.

## Проверено

- ZIP source структура.
- HTML asset paths.
- Duplicate ids.
- Missing `getElementById`.
- CSS braces/comments balance.
- JS syntax via `node --check app.js`.
- Service worker syntax via `node --check sw.js`.
- Manifest JSON parse.
- Service worker precache paths.
- 24 PNG emblem assets: 512×512 RGBA with alpha.
- Runtime smoke through stub DOM: app load, DOMContentLoaded, render result, zodiac boundary, Chinese New Year boundary, saved date validation.

## Ограничение

Полноценный browser screenshot/runtime audit в Chromium в этой среде не подтвердился: Chromium зависает/падает в sandbox environment. Поэтому реальная проверка установки на iPhone/PWA остаётся ручной финальной проверкой.
