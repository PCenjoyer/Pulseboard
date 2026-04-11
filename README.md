# Pulseboard

<p align="center">
  <img src="https://img.shields.io/badge/deployed-render-46E3B7?style=flat-square&logo=render&logoColor=white" alt="Deployed on Render" />
  <img src="https://img.shields.io/badge/node-%3E%3D16-green?style=flat-square&logo=node.js" alt="Node.js" />
  <img src="https://img.shields.io/badge/react-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/typescript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
  <img src="https://img.shields.io/badge/vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/tests-39%20passed-brightgreen?style=flat-square" alt="Tests" />
  <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT License" />
</p>

<p align="center">
  <b>Дашборд для мониторинга веб-производительности - мини-аналог Lighthouse / PageSpeed Insights</b><br/>
  Запускай аудиты, отслеживай тренды метрик, сравнивай сайты между собой.
</p>

<p align="center">
  <a href="https://pulseboard-9i0d.onrender.com"><strong>→ Открыть демо</strong></a>
</p>

---

## Возможности

- **Дашборд** - запуск аудита по URL, оценки по категориям (Performance, Accessibility, SEO, Best Practices), Core Web Vitals, радарная диаграмма и конкретные рекомендации
- **История** - графики трендов с масштабированием (Brush zoom), временные ряды по каждой метрике
- **Сравнение** - сравнение двух сайтов бок о бок: синхронизированная прокрутка и bar-диаграмма

## Стек технологий

| Слой | Технологии |
|---|---|
| Фронтенд | React 19, TypeScript 5.7, React Router 7 |
| Стейт / данные | TanStack React Query 5 |
| Графики | Recharts 2 |
| Стили | CSS Modules + CSS Custom Properties (тёмная тема через `prefers-color-scheme`) |
| Сборка | Vite 6 |
| Тесты | Jest 29 + React Testing Library + userEvent |
| Мок-сервер | Express 4 |

## Быстрый старт

```bash
# Клонировать репозиторий
git clone https://github.com/PCenjoyer/Pulseboard.git
cd Pulseboard

# Установить зависимости
npm install

# Настроить переменные окружения
cp .env.example .env

# Запустить фронтенд + мок-сервер одновременно
npm run dev:full
```

- Фронтенд: `http://localhost:5173`
- API-сервер: `http://localhost:3001`

## Скрипты

| Команда | Описание |
|---|---|
| `npm run dev` | Запуск Vite dev-сервера |
| `npm run server` | Запуск мок API-сервера |
| `npm run dev:full` | Запуск фронтенда и сервера одновременно |
| `npm run build` | Сборка проекта (TypeScript + Vite) |
| `npm run preview` | Предпросмотр production-сборки |
| `npm test` | Запуск тестов |
| `npm run test:watch` | Тесты в watch-режиме |
| `npm run test:coverage` | Тесты с отчётом покрытия |

## Структура проекта

```
Pulseboard/
├── public/               # Статические файлы
├── src/
│   ├── api/              # API-клиент и функции запросов
│   ├── components/       # Переиспользуемые компоненты (ScoreGauge, MetricCard, UrlInput, ...)
│   ├── hooks/            # React Query хуки (useAudits, useHistory, useCompare, ...)
│   ├── pages/            # Страницы (Dashboard, History, Compare)
│   ├── types/            # TypeScript интерфейсы
│   └── utils/            # Утилиты (расчёт оценок, форматирование)
├── server/
│   ├── index.js          # Express мок-сервер
│   └── data.js           # Генератор тестовых данных
├── .env.example
├── vite.config.ts
├── jest.config.ts
└── tsconfig.json
```

## API-эндпоинты (мок-сервер)

| Метод | URL | Описание |
|---|---|---|
| `GET` | `/api/audits` | Список аудитов (опц. `?url=`) |
| `POST` | `/api/audits` | Запуск нового аудита |
| `GET` | `/api/audits/:id` | Получение аудита по ID |
| `GET` | `/api/audits/compare` | Сравнение двух URL (`?urlA=&urlB=`) |
| `GET` | `/api/history/:url` | История аудитов для URL |

## Тесты

39 тестов покрывают все ключевые компоненты и хуки:

```bash
npm test
# или с отчётом о покрытии
npm run test:coverage
```

## Лицензия

Распространяется под лицензией [MIT](./LICENSE).
