// Vídeos provisórios do fim de um caso comum (assets/v/<caso>_b0 a b5, .mp4 e .jpg).
// Servem para a tela não ficar preta enquanto os vídeos animados não chegam.
// Uso: node tools/cenas-provisorias.js http://localhost:8765 c7 c8 c9
// Precisa de Playwright e ffmpeg. Cada vídeo é uma aproximação lenta (zoom) sobre uma imagem:
//   b0 fila de reconhecimento, b1 ficha do preso, b2 a b5 reconstrução (cena e prova em destaque).
const {chromium} = require('playwright');
const {execFileSync} = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const URL = (process.argv[2] || 'http://localhost:8765') + '/index.html';
const IDS = process.argv.slice(3);
const OUT = path.join(__dirname, '..', 'assets', 'v');
const W = 900, H = 1600;
const DUR = {b0: 9, b1: 8, b2: 7, b3: 7, b4: 7, b5: 8};

const page = (inner, bg) => `<!doctype html><meta charset=utf-8><body style="margin:0;width:${W}px;height:${H}px;overflow:hidden;background:${bg || '#0b1018'};position:relative;font-family:Arial,sans-serif">${inner}</body>`;

function video(png, saida, seg, fx, fy, z1) {
  const d = Math.round(seg * 24);
  const vf = `zoompan=z='1+(${z1 - 1})*on/${d}':x='min(max(${fx}*iw-iw/zoom/2,0),iw-iw/zoom)':y='min(max(${fy}*ih-ih/zoom/2,0),ih-ih/zoom)':d=${d}:s=450x800:fps=24,fade=t=in:st=0:d=0.5,fade=t=out:st=${seg - 0.6}:d=0.6,format=yuv420p`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-loop', '1', '-i', png, '-vf', vf, '-t', String(seg), '-c:v', 'libx264', '-profile:v', 'main', '-crf', '30', '-movflags', '+faststart', '-an', saida + '.mp4']);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '1', '-i', saida + '.mp4', '-frames:v', '1', '-q:v', '4', saida + '.jpg']);
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: W, height: H}});
  await p.goto(URL);
  await p.waitForFunction(() => typeof CASES !== 'undefined' && typeof av === 'function');
  await p.waitForTimeout(1500);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cenas-'));
  for (const id of IDS) {
    const info = await p.evaluate(id => {
      const c = CASES.find(x => x.id === id), R = (typeof RECON !== 'undefined' ? RECON : {})[id] || [];
      const culp = c.SUALL.find(z => z.id === c.sol[0]);
      return {linha: c.SUALL.filter(z => !z.w).map(z => z.id), culp: culp.id, nome: culp.n, papel: culp.r, num: c.num, recon: R.map(r => ({k: r[0], ids: r[1]}))};
    }, id);
    // b0: fila de reconhecimento
    const fila = info.linha, n = fila.length, sw = Math.min(150, Math.floor((W - 80) / n));
    const alturas = Array.from({length: 9}, (_, i) => `<div style="position:absolute;left:0;right:0;top:${520 + i * 50}px;height:2px;background:#ffffff18"></div>`).join('');
    const faces = (await Promise.all(fila.map((f, i) => p.evaluate(([f, s]) => av(f, s, 3), [f, sw])))).map((svg, i) => `<div style="position:absolute;left:${40 + i * ((W - 80) / n) + ((W - 80) / n - sw) / 2}px;top:${860 + (i % 3) * 14}px;width:${sw}px;text-align:center;${fila[i] === info.culp ? 'filter:drop-shadow(0 0 18px #eaa73c)' : 'opacity:.8'}">${svg}<div style="margin:8px auto 0;width:44px;padding:6px 0;background:#d8d4ca;color:#10131a;font-weight:700;font-size:26px;border-radius:6px">${i + 1}</div></div>`).join('');
    await p.setContent(page(alturas + faces));
    fs.writeFileSync(path.join(tmp, 'b0.png'), await p.screenshot());
    const ci = fila.indexOf(info.culp);
    video(path.join(tmp, 'b0.png'), path.join(OUT, `${id}_b0`), DUR.b0, (40 + (ci + .5) * ((W - 80) / n)) / W, .62, 1.6);
    // b1: ficha do preso
    const grande = await p.evaluate(([f]) => av(f, 520, 3), [info.culp]);
    await p.setContent(page(`<div style="position:absolute;left:190px;top:190px;width:520px;height:520px">${grande}</div><div style="position:absolute;left:150px;top:820px;width:600px;background:#f4f1ea;border-radius:10px;padding:34px 30px;text-align:center;color:#1b1e26;box-shadow:0 20px 60px #000"><div style="font:22px monospace;color:#5a5a60">${info.num}</div><div style="font-size:56px;font-weight:700;margin:10px 0">${info.nome}</div><div style="font:26px monospace;color:#5a5a60">${info.papel}</div><div style="position:absolute;right:14px;top:-44px;transform:rotate(-8deg);background:#f4f1ea88;border:6px solid #c0283a;color:#c0283a;padding:6px 18px;font-weight:900;font-size:46px;letter-spacing:4px">PRESO</div></div>`, '#161c2a'));
    fs.writeFileSync(path.join(tmp, 'b1.png'), await p.screenshot());
    video(path.join(tmp, 'b1.png'), path.join(OUT, `${id}_b1`), DUR.b1, .5, .4, 1.25);
    // b2 a b5: reconstrução
    for (let i = 0; i < 4; i++) {
      const r = info.recon[i];
      if (!r) continue;
      const html = await p.evaluate(([r, W, H]) => {
        const s = SCN[r.k];
        if (!s) return null;
        const sw = H * 360 / 230, h = s.h || {}, f = h[r.ids[0]] || [180, 140, .2];
        const left = Math.min(0, Math.max(W - sw, W / 2 - f[0] / 360 * sw));
        const sc = H / 230;
        const items = r.ids.filter(k => h[k] && EVA[k]).map((k, j) => {
          const [x, y, z] = h[k], k2 = z * sc;
          return `<g transform="translate(${x} ${y})">${j === 0 ? `<ellipse rx="${120 * z * 1.2}" ry="${90 * z * 1.2}" fill="none" stroke="#eaa73c" stroke-width="2.4"/>` : ''}<g transform="scale(${z})"><g transform="translate(-120 -90)">${art(k)}</g></g></g>`;
        }).join('');
        return `<svg viewBox="0 0 360 230" style="position:absolute;left:${left}px;top:0;width:${sw}px;height:${H}px">${s.b}${items}</svg><div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,transparent 40%,#000a 100%)"></div>`;
      }, [r, W, H]);
      if (!html) continue;
      await p.setContent(page(html, '#000'));
      await p.waitForTimeout(700);
      const png = path.join(tmp, `b${i + 2}.png`);
      fs.writeFileSync(png, await p.screenshot());
      video(png, path.join(OUT, `${id}_b${i + 2}`), DUR['b' + (i + 2)], .5, .55, 1.3);
    }
    console.log(id, 'ok');
  }
  await b.close();
})();
