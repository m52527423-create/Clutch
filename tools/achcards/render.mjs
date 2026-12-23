// Draws the bot's achievement pictures: design/assets/card/ach/<id>.jpg (+ cal_1..10 for «Калибровка», one per level).
// Needs Chrome and puppeteer-core: node tools/achcards/render.mjs [folder with node_modules/puppeteer-core, default /home/claude/qa]
// After drawing them again, bump ACH_IMG_V in src/hub.ts (Telegram keeps the old file ids otherwise).
import fs from 'fs';
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { cardHtml } from './card.mjs';
const req = createRequire((process.argv[2] || '/home/claude/qa') + '/package.json');
const puppeteer = (await import(pathToFileURL(req.resolve('puppeteer-core')).href)).default;
const J = JSON.parse(fs.readFileSync(new URL('../../src/achievements.json', import.meta.url), 'utf8'));
const out = new URL('../../design/assets/card/ach/', import.meta.url).pathname; fs.mkdirSync(out, { recursive: true });
const jobs = J.list.filter((d) => d.id !== 'cal').map((d) => [d.id, d.id, 4]).concat(Array.from({ length: 10 }, (_, i) => ['cal_' + (i + 1), 'cal', i + 1]));
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await browser.newPage(); await p.setViewport({ width: 1200, height: 675, deviceScaleFactor: 1 });
const only = process.argv[3]; // e.g. pt_ : only the pictures whose name starts so
for (const [name, id, lv] of jobs) {
  if (only && !name.startsWith(only)) continue;
  await p.setContent(cardHtml(id, 'b', lv), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await new Promise((r) => setTimeout(r, 150));
  await p.screenshot({ path: out + name + '.jpg', type: 'jpeg', quality: 84 });
}
await browser.close();
console.log(jobs.length, 'pictures in', out);
