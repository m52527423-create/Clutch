# Clutch Faceit — notes for Claude

Owner writes in Russian from a phone. Reply in Russian, short.

## Rules
- Never put the bot token in the repo, in chat or in logs. It lives only as the Cloudflare secret `BOT_TOKEN` (local: `.dev.vars`, ignored).
- The sandbox cannot reach api.telegram.org, api.cloudflare.com or the deployed site. Test locally with `wrangler dev` + headless Chrome; the owner tests in Telegram.
- Deploy = push to `main`; Cloudflare Workers Builds runs `npx wrangler deploy`. `public/` is committed prebuilt.

## Layout
- `src/worker.ts` — routes: `/api/*`, `/tg/webhook`, `/tg/setup`, static files from `public/`.
- `src/hub.ts` — Durable Object `Hub` (single instance `main`, SQLite): players, bot_users, client_errors.
- `src/telegram.ts` — initData HMAC check, webhook secret, Bot API calls.
- `web/src/runtime.js` — renders `.dc.html` screens (holes `{{x}}`, `<sc-if>`, `<sc-for>`, `onX` props, `ref`) without the design canvas.
- `web/src/app.js` — Telegram setup, scaling the 390px design to the phone, server hooks (registration, avatar, progress).
- `tools/build_web.py` — `design/canvas/Welcome.dc.html` + `design/assets` → `public/` (hashed file names).
- `design/gen` — Python generator of the canvas screens (absolute paths `/home/claude/gen`, `/home/claude/clutch-bg/project`; use `tools/design_sync.sh restore|in`). Main entry: `python3 build_app.py`.
- Design canvas artifact (claude.ai): slug `f0318962-95ab-48bc-b3cf-77e1e526ce5b`.

## Status
- Real: Telegram login, registration (unique nick and WalkerX ID), avatar, coins/frames/banners progress (client-reported, to be made server-side).
- Demo (client-only simulation): lobbies, party, friends, match flow, rating, cases.
- Next: live lobbies over WebSocket in `Hub`, real friends and party, server-side economy.
