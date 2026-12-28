// The badges of the week by a nick (28.12): an orange hexagon, a star = «Игрок недели», two players = «Пати недели». node tools/weekbadge/make.mjs [folder with puppeteer-core]
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs';
const req = createRequire((process.argv[2] || '/home/claude/qa') + '/package.json'), puppeteer = (await import(pathToFileURL(req.resolve('puppeteer-core')).href)).default;
const hex = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i - Math.PI / 2; return `${(64 + 50 * Math.cos(a)).toFixed(2)} ${(64 + 50 * Math.sin(a)).toFixed(2)}`; }).join('L');
const star = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 5 * i - Math.PI / 2, r = i % 2 ? 13.5 : 30; return `${(64 + r * Math.cos(a)).toFixed(2)} ${(65.5 + r * Math.sin(a)).toFixed(2)}`; }).join('L');
const mark = { w: `<path d="M${star}Z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`,
  u: `<g fill="#fff"><circle cx="49" cy="50" r="12"/><path d="M27 88c0-14 9.500-22.500 22-22.500S71 74 71 88c0 2-1.400 3.500-3.500 3.500h-37C28.400 91.500 27 90 27 88z"/><circle cx="80" cy="50" r="12"/><path d="M78 91.500h19.500c2.100 0 3.500-1.500 3.500-3.500 0-14-8.800-22.500-21-22.500-3.300 0-6.300.6-9 1.800 4.500 5 7 11.900 7 20.700z"/></g>` };
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] }), p = await b.newPage(); await p.setViewport({ width: 128, height: 128 });
for (const [k, n] of [['w', 'player'], ['u', 'party']]) { await p.setContent(`<style>*{margin:0}</style><svg width="128" height="128" viewBox="0 0 128 128"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFA03A"/><stop offset="1" stop-color="#FF4A00"/></linearGradient></defs><path d="M${hex}Z" fill="url(#g)" stroke="url(#g)" stroke-width="24" stroke-linejoin="round"/>${mark[k]}</svg>`);
  await p.screenshot({ path: new URL(`../../design/assets/bd_week_${n}.webp`, import.meta.url).pathname, type: 'webp', quality: 95, omitBackground: true }); }
await b.close();
