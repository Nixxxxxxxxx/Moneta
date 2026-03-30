# Moneta Landing

Лендинг-прототип для платежного сервиса `Монета`, собранный на `Next.js 16 + TypeScript + Tailwind CSS 4`.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS 4
- Без backend и без обязательных env vars
- Готово для деплоя на Vercel с дефолтными настройками

## Local Run

Нужен `Node.js 20+`.

```bash
npm install
npm run dev
```

Открыть: [http://localhost:3000](http://localhost:3000)

## Scripts

- `npm run dev` — локальная разработка
- `npm run lint` — проверка ESLint
- `npm run build` — production build
- `npm run start` — запуск production-сборки

## Content

Все тексты, тарифы, контакты и ссылки вынесены в `lib/content.ts`.
Если нужно поменять ссылки на реальные кабинеты, документацию или страницы компании, удобнее всего начать именно оттуда.

## Deploy

1. Запушить репозиторий в GitHub.
2. Подключить проект в Vercel.
3. Оставить Root Directory пустым.
4. Framework Preset: `Next.js`.
5. Build и deploy пройдут без дополнительных переменных окружения.
