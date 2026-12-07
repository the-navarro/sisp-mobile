// Renderiza retratos com o próprio jogo: abre index.html (todas as dependências de js/14-retratos.js),
// injeta os parâmetros PDX do caso (avatares_extras.js) e chama av(id, tamanho) para cada id.
// Gera, por id: <id>_<tam>.png (com fundo colorido, como no jogo) e <id>_busto_<tam>.png (fundo transparente,
// NOBG=1 do jogo: o busto sem moldura, para a fila e as cenas).
// Uso: node render_retratos.js <repo> <extras.js> <saida_dir> <tamanho> id1 id2 ...
// Chromium do Playwright local (sem chave, sem rede externa). O rosto é o do renderer do jogo, nunca redesenhado.
const path = require('path'), fs = require('fs'), url = require('url');
// Playwright: usa o do ambiente (require) ou o caminho/Chromium informados por variável de ambiente.
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || '/opt/node22/lib/node_modules/playwright')); }
const CHROME = process.env.CHROME_EXEC || '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
(async () => {
  const [repo, extras, outDir, sizeS, ...ids] = process.argv.slice(2);
  const size = parseInt(sizeS || '900', 10);
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch({ executablePath: CHROME });
  const pg = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
  const errs = [];
  pg.on('pageerror', e => { if (!/tainted/.test(String(e))) errs.push(String(e)); });
  await pg.goto(url.pathToFileURL(path.join(repo, 'index.html')).href, { waitUntil: 'load' });
  await pg.addScriptTag({ content: fs.readFileSync(extras, 'utf8') });
  await pg.addStyleTag({ content: 'html,body{background:transparent!important}' });
  await pg.evaluate(() => {
    document.documentElement.style.background = 'transparent'; document.body.style.background = 'transparent';
    const d = document.createElement('div'); d.id = 'box';
    d.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;background:#000';
    document.body.appendChild(d);
    // esconde a tela do jogo (logo, fundo): só o retrato fica na captura
    for (const c of [...document.body.children]) if (c !== d) c.style.display = 'none';
    document.body.style.background = 'transparent';
  });
  for (const id of ids) {
    for (const nobg of [0, 1]) {
      const h = await pg.evaluate(([id, s, nb]) => { NOBG = nb; try { return av(id, s); } finally { NOBG = 0; } }, [id, size, nobg]);
      await pg.evaluate(h => { const b = document.getElementById('box'); b.innerHTML = h; b.style.background = 'transparent'; }, h);
      
      const el = await pg.$('#box > *');
      const name = nobg ? `${id}_busto_${size}.png` : `${id}_${size}.png`;
      await el.screenshot({ path: path.join(outDir, name), omitBackground: !!nobg });
    }
    console.log('ok', id);
  }
  if (errs.length) console.log('ERROS JS:', errs.slice(0, 3));
  await b.close();
})().catch(e => { console.error('FALHA', e); process.exit(1); });
