// Renderiza retratos do jogo (js/01-avatares.js + js/14-retratos.js + parâmetros extras) em PNG.
// Uso: node render_retratos.js <repo> <extras.js> <saida_dir> <tamanho> id1 id2 ...
// Usa o Chromium do Playwright (sem chave, sem rede externa). O rosto é o do próprio renderer do jogo.
const path = require('path'), fs = require('fs');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [repo, extras, outDir, sizeS, ...ids] = process.argv.slice(2);
  const size = parseInt(sizeS || '512', 10);
  fs.mkdirSync(outDir, { recursive: true });
  const read = f => fs.readFileSync(f, 'utf8');
  const html = `<!doctype html><html><body style="margin:0;background:#000"><div id=box></div></body></html>`;
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' });
  const pg = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.setContent(html);
  for (const f of ['js/01-avatares.js', 'js/06-audio-voz.js', 'js/14-retratos.js']) {
    await pg.addScriptTag({ content: read(path.join(repo, f)) });
  }
  await pg.addScriptTag({ content: read(extras) });
  for (const id of ids) {
    const h = await pg.evaluate(([id, s]) => av(id, s), [id, size]);
    await pg.evaluate(h => { document.getElementById('box').innerHTML = h; }, h);
    const el = await pg.$('#box > *');
    await el.screenshot({ path: path.join(outDir, id + '.png'), omitBackground: false });
    console.log('ok', id);
  }
  if (errs.length) console.log('ERROS JS:', errs.slice(0, 5));
  await b.close();
})().catch(e => { console.error('FALHA', e); process.exit(1); });
