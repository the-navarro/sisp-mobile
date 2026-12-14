// Renderiza quadros de uma cena (SVG no Chromium, 900x1600) para PNG bruto.
// Uso: node render.js <video> <saida_dir> <i0> <i1> [--t=0.5,1.0]   (i0..i1-1 = índices de quadro a 24 fps)
const path = require('path'), fs = require('fs'), url = require('url');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || '/opt/node22/lib/node_modules/playwright')); }
const CHROME = process.env.CHROME_EXEC || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
(async () => {
  const args = process.argv.slice(2);
  const [video, out, a, b] = args;
  const ts = (args.find(x => x.startsWith('--t=')) || '').slice(4).split(',').filter(Boolean).map(Number);
  fs.mkdirSync(out, { recursive: true });
  const br = await chromium.launch({ executablePath: CHROME });
  const pg = await br.newPage({ viewport: { width: 450, height: 800 }, deviceScaleFactor: 2 });
  pg.on('pageerror', e => console.error('ERRO JS', String(e).slice(0, 300)));
  pg.on('console', m => { if (m.type() === 'error') console.error('console', m.text().slice(0, 200)); });
  await pg.goto(url.pathToFileURL(path.join(__dirname, 'page.html')).href);
  await pg.evaluate(() => window.PRONTO);
  const lista = ts.length ? ts.map(t => [`t${t.toFixed(2).padStart(5, '0')}`, t]) : Array.from({ length: +b - +a }, (_, k) => [`f${String(+a + k).padStart(4, '0')}`, (+a + k) / 24]);
  // aquecimento (carrega imagens do cache)
  await pg.evaluate(([v]) => window.draw(v, 0.5), [video]); await pg.waitForTimeout(250);
  for (const [nome, t] of lista) {
    await pg.evaluate(([v, t]) => window.draw(v, t), [video, t]);
    await pg.screenshot({ path: path.join(out, nome + '.png') });
  }
  await br.close();
})().catch(e => { console.error('FALHA', e); process.exit(1); });
