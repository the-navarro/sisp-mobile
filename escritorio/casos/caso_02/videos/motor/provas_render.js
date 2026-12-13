// Rasteriza, com o próprio jogo, as provas desenhadas do caso e5 (evsvg de js/13-arte-provas-cenas.js
// e casos/reservado-e5-arte.js). Fundo transparente, 2x (480 x 360), para colar nos quadros em PIL.
// Uso: PLAYWRIGHT_MODULE=/caminho/playwright node provas_render.js <repo> <saida_dir> id1 id2 ...
// Chromium do Playwright local. Sem chave, sem rede externa. A prova é a do jogo, nunca redesenhada.
const path = require('path'), fs = require('fs'), url = require('url');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || '/opt/node22/lib/node_modules/playwright')); }
const CHROME = process.env.CHROME_EXEC || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
(async () => {
  const [repo, outDir, ...ids] = process.argv.slice(2);
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch({ executablePath: CHROME });
  const pg = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 2 });
  await pg.goto(url.pathToFileURL(path.join(repo, 'index.html')).href, { waitUntil: 'load' });
  await pg.waitForFunction(() => typeof evsvg === 'function' && typeof AR === 'object', { timeout: 30000 });
  await pg.addStyleTag({ content: 'html,body{background:transparent!important}' });
  await pg.evaluate(() => {
    const d = document.createElement('div'); d.id = 'box';
    d.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;width:240px;height:180px;background:transparent';
    document.body.appendChild(d);
    for (const c of [...document.body.children]) if (c !== d) c.style.display = 'none';
  });
  for (const id of ids) {
    const h = await pg.evaluate(i => evsvg(i, 'evt'), id);
    await pg.evaluate(h => {
      const d = document.getElementById('box'); d.innerHTML = h;
      const s = d.querySelector('svg'); s.setAttribute('width', 240); s.setAttribute('height', 180);
      s.style.display = 'block';
    }, h);
    const el = await pg.$('#box > svg');
    await el.screenshot({ path: path.join(outDir, `${id}.png`), omitBackground: true });
    console.log('ok', id);
  }
  await b.close();
})().catch(e => { console.error('FALHA', e); process.exit(1); });
