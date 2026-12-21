# Clutch Faceit — notes for Claude

Owner writes in Russian from a phone. Reply in Russian, short.

## Rules
- Never put the bot token in the repo, in chat or in logs. It lives only as the Cloudflare secret `BOT_TOKEN` (local: `.dev.vars`, ignored).
- The sandbox cannot reach api.telegram.org, api.cloudflare.com or the deployed site. Test locally with `wrangler dev` + headless Chrome; the owner tests in Telegram.
- Deploy (Workers Builds is NOT connected: Cloudflare could not link GitHub from the owner's phone). The repo is public, so:
  1. `npm run build:web`, `npx wrangler deploy --dry-run --outdir dist` (delete dist/*.map, dist/README.md), `python3 tools/deploy_manifest.py`, commit, push.
  2. Cloudflare connector `execute`: import the repo into Artifacts (namespace `clutch`, new repo name per deploy, e.g. `app-<short sha>`, POST .../repos/<name>/import {url: https://github.com/m52527423-create/Clutch.git, branch: main, depth: 1}).
  3. Read deploy/manifest.json via .../raw/main/..., assets-upload-session, upload buckets (base64 FormData), PUT /workers/scripts/clutch with bindings HUB (DO class Hub) + ASSETS + AI (type ai, reads match screenshots) + BROWSER (type browser, draws group cards), migrations v1 new_sqlite_classes [Hub] (only on first deploy; later omit or use old_tag), assets.config.run_worker_first [/api/*, /tg/*] and assets.config._headers = contents of public/_headers (manifest `headers`; the file itself is not uploaded), keep_bindings [secret_text, secret_key].
- Account 3c74e31444201b5c35224d0abf5d2d3d, zone clutchfaceit.com b3754a228cd804aae5fb11fd348ebc81, custom domain app.clutchfaceit.com -> Worker clutch.

## Layout
- `src/worker.ts` — routes: `/api/*`, `/tg/webhook`, `/tg/setup`, static files from `public/`.
- `src/hub.ts` — Durable Object `Hub` (single instance `main`, SQLite): players, bot_users, client_errors.
- `src/telegram.ts` — initData HMAC check, webhook secret, Bot API calls.
- `src/matchreg.ts` — match registration in the registrars' group (Беру → Зарегистрировать → screenshot read by Workers AI → K A D template → side → ELO preview → confirm/undo).
- `src/admin.ts` — roles (owner = creator of the bound registrars' group; admin, game_reg, anticheat, support), admin panel API, punishments with notices, tickets, broadcast. Local testing: `DEV_OWNER=<tg id>` in `.dev.vars`.
- `src/botui.ts` — premium emoji ids, `dm()` private messages with an app button, МСК time.
- `src/hubposts.ts` + `src/cards.ts` — public group t.me/clutchhubwx (players must join it at registration): `/hub` in the group creates closed topics Ranked / История игр / Выигрыши (`/hub ranked|history|wins` inside an existing topic binds it, `/hub off` unbinds). Cards are HTML pages screenshotted by Browser Run `env.BROWSER.quickAction('screenshot')`, queued in Hub `post_queue` and posted by the Hub alarm one every 11 s (Workers Free: 1 quick action / 10 s, 10 min a day; text after 110 a day). Card assets and fonts: `design/assets/card/` → `/card/*`. Local: `wrangler dev` can't download Chrome here, preview cards with local Chrome (see qa/cards.mts); `POST /api/dev/setting` works only with DEV_OWNER.
- `src/shop.ts` + `src/nickcolor.ts` (`src/nickcolors.json`, also read by the generator) — paid services for Telegram Stars (XTR): nick change, gradient nick 30/90 days (colour changes free during the term), unwarn, stats reset (K/D, AVG, wins, winrate from 0; matches, history, ELO stay: players.base_played/base_wins). /api/shop/buy → Hub order + createInvoiceLink → app openInvoice → webhook pre_checkout_query (checked again) → successful_payment → Hub.orderPay; if it can't apply, refundStarPayment. The webhook's allowed_updates gain pre_checkout_query on the first purchase (ensurePayUpdates). Local test: with DEV_OWNER the invoice is skipped (link 'dev'), pay via fake updates to /tg/webhook (qa/pay.mjs). Generator: `design/gen` shop_srv.py; nick holes are wrapped in `<span class="{{xNc}}">` by build_app.py.
- `src/staff.ts` — private staff group: `/staff` (project owner/admin) creates closed topics logs, Выплата голды / скинов, Челы регаются, Пики, Отчет, Скрины матчей, Отменённые матчи (`/staff <kind>` inside an existing topic binds it, `/staff status|off`). Logs: punishments (also to the public group's «Наказание» topic, bound with `/hub` there), lifts, roles, ELO edits, Stars purchases, broadcasts. 3/3 warns → 2 h search ban by System (Bot), warns burn (Hub.punish). After registration the registrars' topic is deleted (bot needs «Удалять сообщения») and the result goes to «Скрины матчей» with «Отменить регистрацию» (callback su:<id>) → «Отменённые матчи» with «Перерегистрировать» (rr:<id>, new topic in the registrars' group). Reports: cron `0 21 * * *` (00:00 МСК), set on deploy with PUT …/workers/scripts/clutch/schedules; local: POST /api/dev/report (DEV_OWNER). Sample render: qa/staff.mts.
- `src/econ.ts` + `src/catalog.json` (written by `design/gen` export_catalog.py) — server economy: coins, cases, prize wheel (+1 spin per 3 matches), 7-day daily reward, frame/banner purchases, coin packs for Stars (pack0–3), items table (skins own → pending → paid). Routes `GET /api/econ`, `econ/case|spin|buy|withdraw`, `daily/claim`. Skin withdrawal goes to staff «Выплата голды / скинов» with «Выдано» / «Отклонить» (po:ok|no:<id>). The app keeps only fEq/bEq in progress. Client: generator `econ_ui.py` (state `bagL`, overlay `bag`). Test: qa/econ.mjs, qa/po.mjs, qa/econui.mjs. Staff posts: names open the person's chat (`personLink`, `actor`).
- `src/elo.ts` — ELO, levels 1–10, calibration (10 matches, cap 1530 = level 7). Rules in project doc claude/elo.md.
- Generator `more_ui.py` (+ `rules_src.md`): «Ещё» menu, rules, support, settings, invite, notifications, ban screen, admin panel. Server calls via `srv_(path, body)` (demo data in the canvas, real API in app.js).
- `design/assets/maps/` — map pictures (served as /maps/*.webp).
- `web/src/runtime.js` — renders `.dc.html` screens (holes `{{x}}`, `<sc-if>`, `<sc-for>`, `onX` props, `ref`) without the design canvas.
- `web/src/app.js` — Telegram setup, scaling the 390px design to the phone, server hooks (registration, avatar, progress).
- `tools/build_web.py` — `design/canvas/Welcome.dc.html` + `design/assets` → `public/` (hashed file names).
- `design/gen` — Python generator of the canvas screens (absolute paths `/home/claude/gen`, `/home/claude/clutch-bg/project`; use `tools/design_sync.sh restore|in`). Main entry: `python3 build_app.py`.
- Design canvas artifact (claude.ai): slug `f0318962-95ab-48bc-b3cf-77e1e526ce5b`.

## Status
- Real: Telegram login, registration (unique nick and WalkerX ID), avatar, friends, match result → registrars' group → ELO, shop services for Stars, server economy (coins, cases, wheel, daily, inventory, skin withdrawal), staff group and reports.
- Demo (client-only simulation): lobbies, party, friends list in the match flow, rating.
- Next: live lobbies over WebSocket in `Hub`, real friends and party.
