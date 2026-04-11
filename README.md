# Pulseboard

<div align="center">

[![Vercel](https://img.shields.io/badge/deployed-vercel-black?style=flat-square&logo=vercel)](https://pulseboard-9i0d.onrender.com)
[![Node.js](https://img.shields.io/badge/node-%3E%3D16-green?style=flat-square&logo=node.js)](https://nodejs.org)

**Дашборд для мониторинга веб-производительности сайтов**

[Перейти на сайт](https://pulseboard-9i0d.onrender.com)

</div>

Дашборд для мониторинга веб-производительности сайтов — мини-аналог Lighthouse / PageSpeed Insights.

Позволяет запускать аудит любого URL, отслеживать историю метрик и сравнивать результаты двух сайтов.

## Возможности

- **Дашборд** — запуск аудита, отображение оценок (производительность, доступность, SEO, лучшие практики), Core Web Vitals, радарная диаграмма, рекомендации
- **История** — графики трендов оценок с масштабированием (Brush zoom), временные ряды по каждой метрике
- **Сравнение** — сравнение двух URL с синхронизированной прокруткой и bar-диаграммой

## Стек технологий

| Слой | Технологии |
|------|-----------|
| Фронтенд | React 19, TypeScript 5.7, React Router 7 |
| Стейт / данные | TanStack React Query 5 |
| Графики | Recharts 2 |
| Стили | CSS Modules + CSS Custom Properties (тёмная тема через `prefers-color-scheme`) |
| Сборка | Vite 6 |
| Тесты | Jest 29 + React Testing Library + userEvent |
| Мок-сервер | Express 4 |

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск фронтенда + мок-сервера одновременно
npm run dev:full
```

Фронтенд будет доступен на `http://localhost:5173`, API-сервер — на `http://localhost:3001`.

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm run dev` | Запуск Vite dev-сервера |
| `npm run server` | Запуск мок API-сервера |
| `npm run dev:full` | Запуск фронтенда и сервера одновременно |
| `npm run build` | Сборка проекта (TypeScript + Vite) |
| `npm run preview` | Предпросмотр production-сборки |
| `npm test` | Запуск тестов |
| `npm run test:watch` | Тесты в watch-режиме |
| `npm run test:coverage` | Тесты с покрытием |

## Структура проекта

```
src/
  api/          — клиент и функции для работы с API
  components/   — переиспользуемые компоненты (ScoreGauge, MetricCard, UrlInput, ...)
  hooks/        — React Query хуки (useAudits, useHistory, useCompare, ...)
  pages/        — страницы (Dashboard, History, Compare)
  types/        — TypeScript интерфейсы
  utils/        — утилиты (расчёт оценок, форматирование)
server/
  index.js      — Express мок-сервер
  data.js        — генератор тестовых данных
```

## API-эндпоинты (мок-сервер)

| Метод | URL | Описание |
|-------|-----|----------|
| GET | `/api/audits` | Список аудитов (опц. `?url=`) |
| POST | `/api/audits` | Запуск нового аудита |
| GET | `/api/audits/:id` | Получение аудита по ID |
| GET | `/api/audits/compare` | Сравнение двух URL (`?urlA=&urlB=`) |
| GET | `/api/history/:url` | История аудитов для URL |

## Тесты

39 тестов покрывают все ключевые компоненты:

```bash
npm test
```

## Лицензия

MIT
