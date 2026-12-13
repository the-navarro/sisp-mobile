// Teste automático dos casos: abre o jogo num navegador, joga cada caso do começo ao fim
// (coleta, perícia, perguntas, deduções) e desenha todas as telas a cada rodada.
// FALHA (impede a mudança) se: aparecer erro de código, alguma pergunta ou prova ficar
// impossível de alcançar, ou uma ligação vier de um suspeito que ainda não está no caso.
// AVISA (não impede) quando um laudo cita uma prova que só aparece num local posterior,
// ou quando uma hora da Cronologia não aparece em nenhuma fala ou laudo.
// Uso: node tools/teste-casos.js [endereço]   (padrão: http://localhost:8123)
const {chromium} = require('playwright');
const URL = (process.argv[2] || 'http://localhost:8123') + '/index.html';
const CASOS = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'e1', 'e2', 'e3', 'e4', 'e5'];

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({viewport: {width: 390, height: 844}})).newPage();
  const errosPagina = [];
  p.on('pageerror', e => errosPagina.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => typeof startCase === 'function' && typeof render === 'function');
  let falhas = 0, avisos = 0;
  for (const id of CASOS) {
    const r = await p.evaluate(async id => {
      localStorage.removeItem('sisp_errlog');
      META.onb = 1; META.pl = {n: 'Teste', g: 'f'}; ONS = null; META.ams = 1; META.am = 'solo';
      if (id[0] === 'e') espGo(id, 1); else startCase(id, 1);
      S.seen = 4; S.cd1 = 1; CUT = null; S.lv = 2;
      const nome = C.n, F = [], A = [];
      const toca = () => { Object.keys(C.WV || {}).forEach(k => { try { if (/^[cq]:/.test(k) && cnd(k) && wvPend(k).length) wvAdd(k); } catch (e) { F.push('erro ao adicionar contato: ' + e.message); } }); };
      const desenha = rod => {
        for (const tab of ['phone', 'locations', 'interrogate', 'caderno', 'mindmap', 'lab']) {
          try { S.tab = tab; render(); } catch (e) { F.push(`erro ao desenhar ${tab} (rodada ${rod}): ${e.message}`); }
        }
      };
      for (let rod = 0; rod < 16; rod++) {
        for (const l of LO) if (locOpen(l.id)) {
          S.lo = S.lo || []; if (!S.lo.includes(l.id)) S.lo.push(l.id);
          for (const c of l.c) if (!S.inv.includes(c[0])) { try { S.loc = l.id; grab(c[0]); } catch (e) { F.push(`erro ao coletar ${c[0]}: ${e.message}`); } }
        }
        try { syncWaves(); toca(); } catch (e) { F.push('erro nas ondas de suspeitos: ' + e.message); }
        if (C.lock && S.inv.includes(C.lock.id)) S.dec = 1;
        (typeof toAn === 'function' ? toAn() : []).slice().forEach(i => { if (!S.an.includes(i)) S.an.push(i); });
        S.inv.forEach(i => { if (CL[i] && !S.an.includes(i)) S.an.push(i); });
        try { S.cel = S.cel || {}; Object.keys(window.CELA || {}).forEach(k => { if (k.indexOf(C.id + ':') === 0) { const ap = (window.CELA[k].apps || {}); Object.keys(ap).forEach(n => { if (ap[n] && ap[n].pin) S.cel[k + ':' + n] = 1; }); } }); } catch (e) {}
        for (let k = 0; k < 6; k++) {
          SU.forEach(s => s.q.forEach(q => { if (!S.asked.includes(q[0]) && qOk(q)) { S.asked.push(q[0]); S.tick += 2; } }));
          try { syncWaves(); toca(); } catch (e) {}
        }
        Object.keys(EV).forEach(k => {
          let ok = false; try { ok = C.EVW && C.EVW[k] && C.EVW[k](); } catch (e) {}
          if (ok && !S.asked.includes(k)) {
            if (!SU.some(x => x.id === EV[k][0])) { const m = `ligação ${k} chega antes de ${EV[k][0]} entrar no caso`; if (!F.includes(m)) F.push(m); }
            else S.asked.push(k);
          }
        });
        try { pend().forEach(x => { if (!S.ded.includes(x)) S.ded.push(x); }); } catch (e) { F.push('erro nas deduções: ' + e.message); }
        S.tick += 3;
        desenha(rod);
      }
      // o que ficou impossível de alcançar
      const todos = (C.SUALL || SU);
      todos.forEach(s => s.q.forEach(q => { if (!S.asked.includes(q[0])) F.push(`pergunta ${q[0]} (${s.n}) nunca fica disponível`); }));
      Object.keys(CL).forEach(k => { if (!CL[k].h && !S.an.includes(k) && LO.some(l => l.c.some(c => c[0] === k))) F.push(`prova ${k} (${CL[k].n}) nunca é coletada ou analisada`); });
      let log = []; try { log = JSON.parse(localStorage.getItem('sisp_errlog') || '[]'); } catch (e) {}
      log.forEach(t => F.push('erro registrado: ' + t));
      // avisos: laudo citando prova de local posterior
      const ordem = {}; LO.forEach((l, i) => l.c.forEach(c => { ordem[c[0]] = i; }));
      Object.keys(RES || {}).forEach(k => {
        if (ordem[k] == null) return;
        Object.keys(CL).forEach(o => {
          if (o === k || ordem[o] == null || ordem[o] <= ordem[k]) return;
          const n = (CL[o].n || '').toLowerCase();
          if (n.length > 8 && (RES[k] || '').toLowerCase().includes(n)) A.push(`laudo de "${CL[k].n}" cita "${CL[o].n}", que só aparece num local posterior`);
        });
      });
      // avisos: hora da Cronologia sem fonte
      const fala = id => { for (const s of todos) { const q = s.q.find(x => x[0] === id); if (q) return (q[1] || '') + ' ' + (q[3] || '') + ' ' + (s.al || ''); } return (EV[id] && EV[id][1]) || ''; };
      const U = ['zero', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
      const D = {20: 'vinte', 30: 'trinta', 40: 'quarenta', 50: 'cinquenta'};
      const num = n => n < 20 ? U[n] : D[n - n % 10] + (n % 10 ? ' e ' + U[n % 10] : '');
      const porExtenso = (h, m) => [h, h % 12 || 12].flatMap(x => { const hw = x === 0 ? 'meia-noite' : num(x); return m ? [`${hw} e ${num(m)}`] : [hw]; });
      (TL || []).forEach(t => {
        const src = t[3] || '', h = t[0];
        if (!/^\d\d:\d\d$/.test(h) || src === 'start') return;
        const txt = src.startsWith('c:') ? (RES[src.slice(2)] || '') + ' ' + ((CL[src.slice(2)] || {}).d || '') + ' ' + ((CL[src.slice(2)] || {}).n || '') : fala(src.slice(2));
        const [hh, mm] = h.split(':'), alt = [h, `${+hh}h${mm}`, `${hh}h${mm}`, `${+hh}h`, `${hh}:${mm}`, ...porExtenso(+hh, +mm)];
        if (!alt.some(x => txt.toLowerCase().includes(x))) A.push(`Cronologia ${h} "${t[1]}" não tem essa hora na fonte (${src})`);
      });
      // fim de A Noite do Farol Branco: acusação errada (pode repetir), acusação certa, epílogo, túnel, caderno e revelação
      if (id === 'e5') {
        const esp = ms => new Promise(r => setTimeout(r, ms));
        const ck = (c, m) => { if (!c) F.push('fim e5: ' + m); };
        try {
          const set = (acc, wp, mo, xq) => { S.acc = acc; S.wp = wp; S.mo = mo; (C.xq || []).forEach((q, i) => { S['x_' + q[0]] = xq ? q[3] : q[2][(q[2].indexOf(q[3]) + 1) % q[2].length]; }); };
          ck(S.ded.length >= C.solveAt, 'deduções insuficientes para o mandado (' + S.ded.length + ' de ' + C.solveAt + ')');
          ck(typeof window.e5Tunel === 'function', 'tela do túnel não registrada');
          window.e5Tunel(0); ck(!document.getElementById('e5tun') && !document.getElementById('e5desc'), 'o túnel abriu antes da acusação certa'); ck(!document.getElementById('revov'), 'revelação abriu antes da hora');
          // acusação errada: pode repetir
          set('graca', C.sol[1], C.sol[2], 1); accuse();
          ck(S.strikes === 1 && !S.won && V && !V.w, 'acusação errada devia dar "tentativa 1" sem vitória');
          ck(V && /cofre/.test(V.m || ''), 'texto de derrota por suspeito errado (Graça) não apareceu');
          set(C.sol[0], 'e5_queda', C.sol[2], 1); accuse();
          ck(S.strikes === 2 && !S.won, 'meio errado devia negar o mandado (strikes=' + S.strikes + ')');
          // acusação certa
          set(C.sol[0], C.sol[1], C.sol[2], 1); accuse();
          ck(S.won === 1 && META.done.e5, 'acusação certa não expediu o mandado');
          ck(CUT && CUT.k === 'end', 'a sequência final não começou');
          for (let k = 0; k < 6; k++) { try { CUT = {k: 'end', n: k}; render(); } catch (e) { F.push('fim e5: erro na tela final ' + k + ': ' + e.message); } }
          cutEnd(); await esp(700);
          ck(document.getElementById('espepi'), 'epílogo não abriu');
          if (window.espEpiGo) espEpiGo(); await esp(120);
          const bt = document.querySelector('#espepc .dbtn');
          ck(bt && /Descer ao túnel/.test(bt.textContent), 'botão "Descer ao túnel" não apareceu depois do epílogo');
          if (bt) bt.click(); await esp(150);
          ck(document.getElementById('e5desc'), 'tela da descida não abriu');
          const bd = () => [...document.querySelectorAll('#e5desc .mrbt')].filter(b => !b.disabled).pop();
          ck(!bd(), 'a descida deixou descer sem escolher 3 itens');
          ['lanterna', 'camera', 'luvas'].forEach(i => window.e5DescItem(i)); await esp(60);
          for (let k = 1; k <= 3; k++) { const b = bd(); ck(b, 'sem botão no passo ' + k + ' da descida'); if (b) b.click(); await esp(80); ck(document.getElementById('e5desc'), 'descida fechou cedo no passo ' + k); }
          const b4 = bd(); ck(b4 && /Continuar/.test(b4.textContent), 'sem botão Continuar no fim da descida'); if (b4) b4.click(); await esp(900);
          ck(!document.getElementById('e5desc') && !document.getElementById('e5tun'), 'descida não fechou depois do caderno');
          ck(document.getElementById('revov'), 'revAbrir() não abriu a revelação');
          ck(S.tunel === 1, 'S.tunel não gravado');
          const rv = document.getElementById('revov'); if (rv) { const at = rv.querySelector('.rvatn'); ck(at, 'sem botão Atender na ligação da Corregedora'); if (window.revFechar) revFechar(); }
        } catch (e) { F.push('fim e5: exceção ' + e.message); }
      }
      return {nome, F: [...new Set(F)], A: [...new Set(A)]};
    }, id);
    console.log(`\n${r.F.length ? '✗' : '✓'} ${r.nome}`);
    r.F.forEach(x => console.log('  FALHA: ' + x));
    r.A.forEach(x => console.log('  aviso: ' + x));
    falhas += r.F.length; avisos += r.A.length;
  }
  if (errosPagina.length) { console.log('\nErros de código na página:'); errosPagina.forEach(x => console.log('  FALHA: ' + x)); falhas += errosPagina.length; }
  console.log(`\nResultado: ${falhas} falha(s), ${avisos} aviso(s).`);
  await b.close();
  process.exit(falhas ? 1 : 0);
})();
