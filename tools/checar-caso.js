// Confere um caso comum montado, ANTES de entregar. Complementa o teste-casos.js (que joga o caso).
// Uso: node tools/checar-caso.js http://localhost:8765 c7 [c8 ...]
// Imprime ERRO (corrigir) e AVISO (olhar) e salva imagens para conferir com os olhos em tools/_checagem/<caso>/.
// As imagens (papel de parede, cenários com as provas, retratos) precisam ser VISTAS antes de entregar.
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const URL = (process.argv[2] || 'http://localhost:8765') + '/index.html';
const IDS = process.argv.slice(3);
const RAIZ = path.join(__dirname, '..');
const SAIDA = path.join(__dirname, '_checagem');
const existe = f => fs.existsSync(path.join(RAIZ, f.split('?')[0]));

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 390, height: 844}});
  const pagErros = [];
  p.on('pageerror', e => pagErros.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => typeof CASES !== 'undefined' && typeof av === 'function');
  await p.waitForTimeout(1500);
  // a tela de carregamento (#boot) e o desfoque do #app não podem entrar nas capturas
  await p.evaluate(() => { const b = document.getElementById('boot'); if (b) b.remove(); const a = document.getElementById('app'); if (a) { a.style.filter = ''; a.style.transition = ''; } document.body.classList.remove('bootw'); });
  let totalErros = 0;
  for (const id of IDS) {
    const E = [], A = [];
    const dados = await p.evaluate(id => {
      const ALL = CASES.concat((window.ESP || []).filter(e => !CASES.includes(e)));
      const C = ALL.find(c => c.id === id);
      if (!C) return null;
      const outros = ALL.filter(c => c.id !== id && c.SUALL).flatMap(c => c.SUALL.map(z => ({caso: c.id, id: z.id, n: z.n})));
      const attr = i => { const d = PDX[i] || {}; return {hs: d.hs, out: d.out, oc: d.oc, hc: d.hc, bg: (d.bg || [])[0], sk: d.sk, age: d.age}; };
      const ids = C.SUALL.map(z => z.id);
      const iguais = (a, b) => ['hs', 'out', 'oc', 'hc', 'bg', 'sk'].filter(k => a[k] && a[k] === b[k]).length;
      const dentro = [], fora = [];
      ids.forEach((x, i) => ids.slice(i + 1).forEach(y => { const n = iguais(attr(x), attr(y)); if (n >= 3) dentro.push(`${x} e ${y} (${n} atributos iguais)`); }));
      ids.forEach(x => ALL.filter(c => c.id !== id && c.SUALL).forEach(c => c.SUALL.forEach(z => { const n = iguais(attr(x), attr(z.id)); if (n >= 4) fora.push(`${x} e ${z.id} de ${c.id} (${n} atributos iguais)`); })));
      const semRetrato = ids.filter(x => !PDX[x]);
      const idades = ids.filter(x => PDX[x] && PDX[x].age && PDX[x].age < 18);
      const nomesRepetidos = C.SUALL.filter(z => outros.some(o => o.n === z.n)).map(z => z.n);
      // provas e perguntas
      const reais = C.LO.flatMap(l => l.c).filter(c => !c[4]);
      const proibidas = [];
      C.SUALL.forEach(s => s.q.forEach(q => reais.forEach(c => { const n = c[1].toLowerCase(); if (n.length > 8 && q[1].toLowerCase().includes(n) && q[2] !== c[0]) proibidas.push(`${q[0]} cita "${c[1]}" sem exigir a prova`); })));
      // cenas
      const cenas = C.LO.map(l => { const s = SCN[id + ':' + l.id]; const h = s && s.h || {}; return {loc: l.id, tem: !!s, imagem: !!(s && /<image href="assets/.test(s.b)), sem: l.c.filter(c => !c[4] && !h[c[0]]).map(c => c[0]), pos: Object.entries(h).map(([k, v]) => [k, v[0], v[1], v[2]])}; });
      const sobrep = [];
      cenas.forEach(c => c.pos.forEach((a, i) => c.pos.slice(i + 1).forEach(bb => { const r = (a[3] + bb[3]) * 120 * .8; if (Math.hypot(a[1] - bb[1], a[2] - bb[2]) < r * .55) sobrep.push(`${id}:${c.loc}: ${a[0]} e ${bb[0]}`); })));
      const imgs = cenas.filter(c => c.imagem).map(c => `assets/casos/${id}_loc_${c.loc}.webp`);
      // interativas
      const tipos = new Set();
      reais.forEach(c => { const m = IXM[c[0]]; if (m) { if (m.pg) tipos.add('livro'); if (m.v) tipos.add('vídeo'); if (m.col) tipos.add('digitais'); } if (SEC[c[0]]) tipos.add('detalhe escondido'); if (C.gravs && C.gravs[c[0]]) tipos.add('áudio'); });
      const texto = JSON.stringify([C.SUALL, C.RES, C.TL, C.slides, C.win, C.fail, C.paper, C.blurb]);
      const anos = (texto.match(/\b20[2-3]\d\b/g) || []).filter(a => a === '2026');
      const voz = Object.keys(C.EV || {}).flatMap(k => [`${id}_${k}`, `${id}_${k}_a`]).map(k => ({k, url: (typeof VOZ !== 'undefined' && VOZ[k]) || null}));
      const gr = C.gravs ? Object.values(C.gravs).map(g => g.src) : [];
      return {n: C.n, comum: /^c\d$/.test(id), dentro, fora, semRetrato, idades, nomesRepetidos, proibidas, cenas, sobrep, imgs, tipos: [...tipos], anos, voz, gr, ids, WP: !!WP[id]};
    }, id);
    if (!dados) { console.log(`\n${id}: não encontrado`); totalErros++; continue; }
    // arquivos
    const A_ = f => { if (!existe(f)) E.push('arquivo faltando: ' + f); };
    ['capa', 'mini', 'cartao'].forEach(t => A_(`assets/casos/${t}_${id}.webp`));
    if (dados.comum) {
      ['mp4', 'jpg', 'm4a'].forEach(e => A_(`assets/v/${id}_intro.${e}`));
      for (let i = 0; i < 6; i++) ['mp4', 'jpg'].forEach(e => A_(`assets/v/${id}_b${i}.${e}`));
    }
    dados.imgs.forEach(A_);
    dados.voz.forEach(v => { if (!v.url) A.push(`sem arquivo de voz registrado em voz.js: ${v.k} (toca voz genérica)`); else A_(v.url); });
    dados.gr.forEach(A_);
    // retratos
    dados.semRetrato.forEach(x => E.push('sem retrato: ' + x));
    dados.idades.forEach(x => E.push('idade abaixo de 18: ' + x));
    dados.nomesRepetidos.forEach(x => E.push('nome já existe em outro caso: ' + x));
    dados.dentro.forEach(x => E.push('retratos parecidos no mesmo caso: ' + x));
    dados.fora.forEach(x => A.push('retrato parecido com outro caso: ' + x));
    // texto
    dados.anos.length && E.push('o ano real 2026 aparece nos textos do caso');
    dados.proibidas.forEach(x => A.push('pergunta: ' + x));
    // cenas
    dados.cenas.forEach(c => { if (!c.tem) E.push(`sem cenário para ${c.loc}`); c.sem.forEach(k => A.push(`${c.loc}: prova ${k} sem posição no cenário`)); if (c.tem && !c.imagem && dados.comum) A.push(`${c.loc}: cenário só desenhado no código (pedir imagem)`); });
    dados.sobrep.forEach(x => A.push('provas sobrepostas no cenário: ' + x));
    if (dados.comum && dados.tipos.length < 3) E.push(`só ${dados.tipos.length} tipo(s) de prova interativa (${dados.tipos.join(', ')}); o mínimo é 3`);
    if (!dados.WP) E.push('sem papel de parede (WP)');
    // papel de parede: nada de desenho atrás dos ícones
    fs.mkdirSync(path.join(SAIDA, id), {recursive: true});
    await p.evaluate(id => { META.onb = 1; ONS = null; META.pl = {n: 'T', g: 'f'}; if (window.ARRQ) ARRQ.length = 0; MENU = 0; if (id[0] === 'e') espGo(id, 1); else startCase(id, 1); S.seen = 4; S.cd1 = 1; S.lv = 2; CUT = null; IFX = 0; S.tab = 'phone'; render(); }, id);
    await p.waitForTimeout(700);
    await p.screenshot({path: path.join(SAIDA, id, 'celular.png')});
    await p.addStyleTag({content: '.ph>*:not(.pwl){visibility:hidden!important}'});
    await p.waitForTimeout(200);
    const buf = await p.screenshot({clip: {x: 0, y: 80, width: 390, height: 260}});
    fs.writeFileSync(path.join(SAIDA, id, 'fundo_atras_dos_icones.png'), buf);
    const desvio = await p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let s = 0, n = 0, bordas = 0; const lum = i => .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]; for (let y = 1; y < c.height; y++) for (let x = 1; x < c.width; x++) { const i = (y * c.width + x) * 4; const dx = Math.abs(lum(i) - lum(i - 4)), dy = Math.abs(lum(i) - lum(i - c.width * 4)); if (dx + dy > 28) bordas++; n++; } return bordas / n * 100; }, buf.toString('base64'));
    if (desvio > 1.9) E.push(`o papel de parede tem desenho atrás dos ícones (${desvio.toFixed(2)}% de bordas; o limite é 1,9%). Desça a arte para baixo de y = 340`);
    await p.evaluate(() => { document.querySelectorAll('style').forEach(s => { if (/visibility:hidden!important/.test(s.textContent)) s.remove(); }); });
    // imagens para conferir com os olhos
    await p.setViewportSize({width: 1500, height: 900});
    await p.evaluate(({id, ids}) => {
      const ALL = CASES.concat((window.ESP || []).filter(e => !CASES.includes(e)));
      const C = ALL.find(c => c.id === id);
      document.body.style.cssText = 'margin:0;background:#111;color:#fff;font:12px sans-serif';
      const ret = '<div style="display:flex;gap:6px;padding:6px;flex-wrap:wrap">' + ids.map(i => `<div style="width:120px;text-align:center"><div style="width:120px;height:120px">${av(i, 120)}</div>${C.SUALL.find(z => z.id === i).n.split(' ')[0]}</div>`).join('') + '</div>';
      const cen = '<div style="display:grid;grid-template-columns:repeat(3,480px);gap:6px;padding:6px">' + C.LO.map(l => { const s = SCN[id + ':' + l.id]; if (!s) return ''; return `<div>${l.id}<svg viewBox="0 0 360 230" width=480 height=306 style="display:block">${s.b}${Object.entries(s.h || {}).map(([k, [x, y, z]]) => `<g transform="translate(${x} ${y})"><g transform="scale(${z})"><g transform="translate(-120 -90)">${art(k)}</g></g></g>`).join('')}</svg></div>`; }).join('') + '</div>';
      document.body.innerHTML = ret + cen;
    }, {id, ids: dados.ids});
    await p.waitForTimeout(1500);
    await p.screenshot({path: path.join(SAIDA, id, 'retratos_e_cenarios.png'), fullPage: true});
    await p.setViewportSize({width: 390, height: 844});
    await p.goto(URL);
    await p.waitForFunction(() => typeof CASES !== 'undefined' && typeof av === 'function');
    await p.waitForTimeout(800);
    console.log(`\n=== ${id} · ${dados.n}`);
    E.forEach(x => console.log('  ERRO:  ' + x));
    A.forEach(x => console.log('  aviso: ' + x));
    console.log(`  imagens para conferir: tools/_checagem/${id}/ (celular.png, retratos_e_cenarios.png)`);
    console.log(E.length ? `  ${E.length} erro(s)` : '  sem erros');
    totalErros += E.length;
  }
  if (pagErros.length) { console.log('\nerros de código na página:', pagErros); totalErros++; }
  await b.close();
  process.exit(totalErros ? 1 : 0);
})();
