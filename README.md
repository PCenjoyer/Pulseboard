# Pulseboard

<p align="center">
  <img src="https://img.shields.io/badge/deployed-render-46E3B7?style=flat-square&logo=render&logoColor=white" alt="Deployed on Render" />
  <img src="https://img.shields.io/badge/node-%3E%3D20.6-green?style=flat-square&logo=node.js" alt="Node.js" />
  <img src="https://img.shields.io/badge/react-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/typescript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
  <img src="https://img.shields.io/badge/vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/tests-39%20passed-brightgreen?style=flat-square" alt="Tests" />
  <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT License" />
</p>

<p align="center">
  <b>Дашборд для мониторинга веб-производительности на базе Google PageSpeed Insights</b><br/>
  Запускай реальные аудиты Lighthouse по URL, отслеживай тренды метрик, сравнивай сайты между собой. 
(Первый аудит с задержкой около 20 секунд) 
</p>

<p align="center">
  <a href="https://pulseboard-9i0d.onrender.com"><strong>Открыть демо</strong></a>
</p>

---

## Возможности

- **Дашборд** — запуск аудита по URL, оценки по категориям (Performance, Accessibility, SEO, Best Practices), Core Web Vitals, радарная диаграмма и конкретные рекомендации
- **История** — графики трендов с масштабированием (Brush zoom), временные ряды по каждой метрике
- **Сравнение** — сравнение двух сайтов бок о бок: синхронизированная прокрутка и bar-диаграмма
- **Реальные данные** — бэкенд вызывает Google PageSpeed Insights API и маппит ответ Lighthouse (оценки, метрики, проблемы доступности, рекомендации) в структуру фронтенда

## Стек технологий

| Слой | Технологии |
|---|---|
| Фронтенд | React 19, TypeScript 5.7, React Router 7 |
| Стейт / данные | TanStack React Query 5 |
| Графики | Recharts 2 |
| Стили | CSS Modules + CSS Custom Properties (тёмная тема через `prefers-color-scheme`) |
| Сборка | Vite 6 |
| Тесты | Jest 29 + React Testing Library + userEvent |
| Бэкенд | Node.js 20.6+, Express 4, Google PageSpeed Insights API |

## Быстрый старт

```bash
# Клонировать репозиторий
git clone https://github.com/PCenjoyer/Pulseboard.git
cd Pulseboard

# Установить зависимости
npm install

# Настроить переменные окружения
cp .env.example .env
# Открыть .env и вставить ключ PAGESPEED_API_KEY (см. ниже)

# Запустить фронтенд + API-сервер одновременно
npm run dev:full
```

- Фронтенд: `http://localhost:5173`
- API-сервер: `http://localhost:3001`

## Переменные окружения

| Переменная | Где нужна | Назначение |
|---|---|---|
| `PAGESPEED_API_KEY` | Бэкенд (`.env` или Render Environment) | Ключ Google PageSpeed Insights API. Без него сервер попадает в общую анонимную квоту и быстро ловит 429 |
| `VITE_API_URL` | Фронтенд (только в production-сборке) | Полный URL развёрнутого API-сервиса, например `https://pulseboard-api.onrender.com`. В dev-режиме Vite проксирует `/api` на `localhost:3001`, поэтому локально оставьте пустым |

### Получить ключ PageSpeed Insights

1. Откройте [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials)
2. Создайте проект (если нет), включите [PageSpeed Insights API](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
3. **Create Credentials → API key**, скопируйте значение
4. Рекомендуется ограничить ключ: **Restrict key → API restrictions → PageSpeed Insights API**

Бесплатная квота с ключом — 25 000 запросов/день, биллинг подключать не нужно.

## Скрипты

| Команда | Описание |
|---|---|
| `npm run dev` | Запуск Vite dev-сервера |
| `npm run server` | Запуск API-сервера (загружает `.env` через флаг `--env-file-if-exists`) |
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
│   ├── index.js          # Express API-сервер
│   └── data.js           # Интеграция с PageSpeed Insights и маппинг Lighthouse → AuditResult
├── .env.example
├── vite.config.ts
├── jest.config.ts
└── tsconfig.json
```

## API-эндпоинты

| Метод | URL | Описание |
|---|---|---|
| `GET` | `/api/audits` | Список аудитов (опц. `?url=`, `?limit=`) |
| `POST` | `/api/audits` | Запуск нового аудита через PageSpeed Insights (15–40 сек) |
| `GET` | `/api/audits/:id` | Получение аудита по ID |
| `GET` | `/api/audits/compare` | Сравнение двух URL (`?urlA=&urlB=`) |
| `GET` | `/api/history/:url` | История аудитов для URL |

## Хранение данных

Аудиты хранятся в памяти процесса (`audits = []` в [server/data.js](server/data.js)) — это осознанный компромисс ради простоты деплоя. Следствия:

- История не переживает рестарт сервиса
- На бесплатном тире Render сервис засыпает после ~15 минут простоя, после пробуждения история пуста
- Локальный и задеплоенный инстансы имеют независимые истории

Для персистентного хранения можно подключить Postgres (Render даёт один бесплатный инстанс) и переписать запросы в `data.js` на SQL.

## Деплой на Render

Проект рассчитан на два сервиса в одном репозитории:

1. **Static Site** — фронтенд
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment: `VITE_API_URL` = URL API-сервиса
2. **Web Service** — API
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm run server`
   - Environment: `PAGESPEED_API_KEY` = ваш ключ PSI

Файл `.env` в репозиторий не коммитится (`.gitignore`) — на Render используйте раздел **Environment** в настройках сервиса.

## Тесты

39 тестов покрывают ключевые компоненты и хуки:

```bash
npm test
# или с отчётом о покрытии
npm run test:coverage
```

## Лицензия

Распространяется под лицензией [MIT](./LICENSE).
