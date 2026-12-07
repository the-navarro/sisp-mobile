// Renderiza retratos com o próprio jogo: abre index.html (todas as dependências de js/14-retratos.js),
// injeta os parâmetros PDX do caso (avatares_extras.js) e chama av(id, tamanho) para cada id.
// Uso: node render_retratos.js <repo> <extras.js> <saida_dir> <tamanho> id1 id2 ...
// Chromium do Playwright local (sem chave, sem rede externa). O rosto é o do renderer do jogo.
const path = require('path'), fs = require('fs'), url = require('url');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [repo, extras, outDir, sizeS, ...ids] = process.argv.slice(2);
  const size = parseInt(sizeS || '512', 10);
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' });
  const pg = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto(url.pathToFileURL(path.join(repo, 'index.html')).href, { waitUntil: 'load' });
  await pg.addScriptTag({ content: fs.readFileSync(extras, 'utf8') });
  await pg.evaluate(() => { const d = document.createElement('div'); d.id = 'box'; d.style.cssText = 'position:fixed;left:0;top:0;background:#000;z-index:99999'; document.body.appendChild(d); });
  for (const id of ids) {
    const h = await pg.evaluate(([id, s]) => av(id, s), [id, size]);
    await pg.evaluate(h => { document.getElementById('box').innerHTML = h; }, h);
    const el = await pg.$('#box > *');
    await el.screenshot({ path: path.join(outDir, id + '.png') });
    console.log('ok', id);
  }
  if (errs.length) console.log('ERROS JS (primeiros):', errs.slice(0, 3));
  await b.close();
})().catch(e => { console.error('FALHA', e); process.exit(1); });
