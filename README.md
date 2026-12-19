# Clutch Faceit

Telegram-бот и мини-приложение для WalkerX (приватный сервер Standoff 2, версия 0.28.0).

Всё работает на Cloudflare одним Worker'ом:

- `public/` — мини-приложение (собирается из дизайна командой `npm run build:web`);
- `/api/*` — сервер мини-приложения: аккаунты, аватарки, прогресс;
- `/tg/webhook` — бот (`/start` и кнопка «Играть»);
- данные лежат в Durable Object `Hub` (SQLite). Когда появится VPS с PostgreSQL, таблицы переедут туда один в один.

Каждый push в `main` Cloudflare выкладывает сам.

## Первый запуск (один раз)

1. **Подключить репозиторий.** dash.cloudflare.com → Workers & Pages → Create → Import a repository → GitHub → `clutch`.
   Имя проекта: `clutch`. Build command оставить пустым, Deploy command: `npx wrangler deploy`. Нажать Deploy.
2. **Токен бота.** Worker `clutch` → Settings → Variables and Secrets → Add: тип **Secret**, имя `BOT_TOKEN`, значение — токен из @BotFather.
   Токен никогда не кладётся в репозиторий и не отправляется в чат.
3. **Домен.** Worker `clutch` → Settings → Domains & Routes → Add → Custom domain → `app.clutchfaceit.com`.
4. **Подключить бота.** Открыть `https://app.clutchfaceit.com/tg/setup`: страница должна написать «Бот подключён».
5. В Telegram открыть бота → `/start` → «Играть».

## Разработка

```bash
npm install
printf 'BOT_TOKEN=123456:TEST\n' > .dev.vars   # локальный фейковый токен, файл в .gitignore
npm run build:web                              # design/ → public/
npm run dev                                    # http://127.0.0.1:8787
npm run check                                  # проверка типов
```

Вне Telegram мини-приложение открывается в демо-режиме (без сервера).
