// Capas de destaques do Instagram (1080x1920, símbolo no centro). Uso: node perfil/destaques.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const R = join(dirname(fileURLToPath(import.meta.url)), '..'); const D = join(R, 'perfil', 'destaques');
const itens = JSON.parse(readFileSync(join(D, 'itens.json'), 'utf8'));
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined) });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const tmp = join(R, 'fonts', '_dest.html');
for (const [nome, n] of itens) {
  writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><link href="fonts.css" rel="stylesheet"><style>*{margin:0}body{width:1080px;height:1920px;background:#F4F2EE;display:flex;align-items:center;justify-content:center}
.c{width:560px;height:560px;border-radius:50%;border:2px solid #1E1D1B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;color:#1E1D1B}
.n{font:300 26px 'Inter Tight';letter-spacing:.3em;color:#8C877F}.t{font:400 74px/1.05 'Instrument Serif';text-align:center;padding:0 60px}</style></head><body><div class="c"><div class="n">${n}</div><div class="t">${nome}</div></div></body></html>`);
  await p.goto('file://' + tmp, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(D, `${n}-${nome.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.png`) });
}
await b.close(); unlinkSync(tmp);
