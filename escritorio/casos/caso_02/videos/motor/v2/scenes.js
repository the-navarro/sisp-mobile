// Cenas b0 a b5 do caso 02 (e5). Cada função recebe t (segundos) e devolve o SVG interno (450x800).
const SCENES = {};
const mix = (c0, c1, u) => `rgb(${c0.map((v, i) => Math.round(lerp(v, c1[i], clamp(u)))).join(',')})`;
const DEFS_COMUNS = `<defs>
 <linearGradient id="gRoupa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fa9c0"/><stop offset=".5" stop-color="#9cc4d8"/><stop offset="1" stop-color="#7aa2b8"/></linearGradient>
 <linearGradient id="gCil" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e5116"/><stop offset=".35" stop-color="#e3b552"/><stop offset=".6" stop-color="#b3841f"/><stop offset="1" stop-color="#5a3f10"/></linearGradient></defs>`;

// ======================= TÚNEL (b3) =======================
const TF = 320, TVY = 372, TEYE = 1.6, TSP = 0.3, TR = 1.3; // distância focal, horizonte, altura dos olhos, linha de imposta (Y = -0.3), raio da abóbada
const TP = (X, Y, z) => [225 + X * TF / z, TVY + Y * TF / z];
const TZS = [1.0, 2.05, 2.75, 3.55, 4.5, 5.55, 6.7];
function tunelCena(t, o = {}) {
  let s = '';
  const sh = z => clamp(1 - (z - 1.4) / 6.2);                    // 1 perto, 0 longe
  const stone = (z, k = 0) => mix([14, 24, 38], [78 + k * 8, 106 + k * 6, 128 + k * 4], Math.pow(sh(z), 0.9));
  s += rect(0, 0, 450, 800, '#050a12');
  // parede do fundo (porta de ferro) em z = 6.7
  const zf = TZS[TZS.length - 1];
  const [fx0, fy0] = TP(-TR, TEYE, zf), [fx1] = TP(TR, TEYE, zf), [, fyt] = TP(0, -TSP - TR, zf);
  s += poly([TP(-TR, TEYE, zf), TP(-TR, -TSP, zf), ...Array.from({ length: 13 }, (_, i) => { const a = Math.PI - i * Math.PI / 12; return TP(TR * Math.cos(a), -TSP - TR * Math.sin(a), zf); }), TP(TR, -TSP, zf), TP(TR, TEYE, zf)], '#0a131d');
  // a luz de dentro da adega, por trás das grades
  const dz = zf - 0.02;
  const dA = TP(-0.95, TEYE, dz), dB = TP(0.95, TEYE, dz);
  const dt = (X, Y) => TP(X, Y, dz);
  const arco = [];
  for (let i = 0; i <= 12; i++) { const a = Math.PI - i * Math.PI / 12; arco.push(dt(0.95 * Math.cos(a), -0.55 - 0.95 * Math.sin(a))); }
  const dpoly = [dt(-0.95, TEYE), dt(-0.95, -0.55), ...arco, dt(0.95, -0.55), dt(0.95, TEYE)];
  s += `<defs>${rg('gAdega', dt(0, 0.3)[0], dt(0, 0.3)[1], 70, [[0, '#7fd0f0', 0.55], [0.5, '#2e6c8c', 0.35], [1, '#0b1c2a', 0.9]])}</defs>`;
  s += poly(dpoly, '#07111a') + poly(dpoly, 'url(#gAdega)');
  for (let i = -9; i <= 9; i++) { const X = i * 0.1; const a = dt(X, TEYE), b = dt(X, -0.55 - Math.sqrt(Math.max(0, 0.9025 - X * X))); s += line(a[0], a[1], b[0], b[1], '#273746', 2.2) + line(a[0] - 0.6, a[1], b[0] - 0.6, b[1], '#7d93a6', 0.8, 'opacity=".7"'); }
  for (const Y of [-0.2, 0.55, 1.2]) { const a = dt(-0.95, Y), b = dt(0.95, Y); s += line(a[0], a[1], b[0], b[1], '#2b3947', 2.6); }
  s += `<path d="${'M' + dpoly.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z" fill="none" stroke="#3a4a5a" stroke-width="3.2" stroke-linejoin="round"/>`;
  // cadeado aberto
  const cd = dt(0.5, 0.6);
  s += `<g transform="translate(${f(cd[0])} ${f(cd[1])})">${rect(-3.4, -1, 6.8, 6, '#b8bfca', 'rx="1.2"')}<path d="M-2.2 -1V-4a2.2 2.2 0 0 1 4.4 0" fill="none" stroke="#c9d0da" stroke-width="1.3" transform="translate(3 -2) rotate(28)"/></g>`;
  // paredes, piso e abóbada contínuos (gradientes), depois pedras, nervuras e luz
  const zn = 1.0;
  s += `<defs>${lg('gPiso', 0, 372, 0, 800, [[0, '#0a1a26'], [0.35, '#16394a'], [1, '#2b6479']])}${lg('gParL', -190, 0, 215, 0, [[0, '#4a6e8a'], [0.55, '#233e55'], [1, '#0b1826']])}${lg('gParR', 640, 0, 235, 0, [[0, '#476a86'], [0.55, '#223b52'], [1, '#0b1826']])}${rg('gAbob', 225, 372, 330, [[0, '#0a1622'], [0.4, '#1f3a52'], [1, '#456a88']])}</defs>`;
  const arcN = [], arcF = [];
  for (let i = 0; i <= 18; i++) { const a = i * Math.PI / 18; arcN.push(TP(TR * Math.cos(a), -TSP - TR * Math.sin(a), zn)); arcF.push(TP(TR * Math.cos(a), -TSP - TR * Math.sin(a), zf)); }
  s += poly([...arcN, ...arcF.slice().reverse()], 'url(#gAbob)');
  s += poly([TP(-TR, TEYE, zn), TP(-TR, -TSP, zn), TP(-TR, -TSP, zf), TP(-TR, TEYE, zf)], 'url(#gParL)');
  s += poly([TP(TR, TEYE, zn), TP(TR, -TSP, zn), TP(TR, -TSP, zf), TP(TR, TEYE, zf)], 'url(#gParR)');
  s += poly([TP(-TR, TEYE, zn), TP(TR, TEYE, zn), TP(TR, TEYE, zf), TP(-TR, TEYE, zf)], 'url(#gPiso)');
  for (const X of [-TR, TR]) {
    for (let r = 0; r < 5; r++) {
      const Y0 = TEYE - r * 0.38, Y1 = Y0 - 0.38;
      let z = zn + (r % 2) * 0.22, i = 0;
      while (z < zf) {
        const zb = Math.min(zf, z + 0.44 + 0.12 * rnd(r * 7 + i * 3 + (X > 0 ? 50 : 0)));
        const rr = rnd(r * 13 + i * 5 + (X > 0 ? 71 : 0));
        const q = [TP(X, Y0, z), TP(X, Y1, z), TP(X, Y1, zb), TP(X, Y0, zb)];
        s += poly(q, rr > 0.5 ? '#7fa6c4' : (rr > 0.25 ? '#0a1824' : '#46647e'), `opacity="${f(0.05 + 0.12 * Math.abs(rr - 0.5))}"`);
        s += poly(q, 'none', 'stroke="#050d16" stroke-width="1" stroke-opacity=".6" stroke-linejoin="round"');
        z = zb; i++;
      }
    }
  }
  for (let z = zn; z < zf; z += 0.3) { const a = TP(-TR, TEYE, z), b = TP(TR, TEYE, z); s += line(a[0], a[1], b[0], b[1], '#06121b', 1.1, 'opacity=".5"'); }
  for (let X = -TR; X <= TR + 0.01; X += 0.43) { const a = TP(X, TEYE, zn), b = TP(X, TEYE, zf); s += line(a[0], a[1], b[0], b[1], '#06121b', 1, 'opacity=".4"'); }
  for (const [X, z, rw, rd, c] of [[-0.7, 1.9, 0.5, 0.35, '#5da6c8'], [0.55, 3.1, 0.55, 0.4, '#5da6c8'], [-0.3, 4.2, 0.4, 0.3, '#6bb4d4'], [0.1, 2.5, 0.35, 0.22, '#5da6c8'], [-0.95, 3.3, 0.3, 0.3, '#5da6c8']]) {
    const p = TP(X, TEYE, z);
    s += ell(p[0], p[1], rw * TF / z, rd * TF / z * 0.22, '#0e2a3a', 'opacity=".9"');
    s += ell(p[0], p[1] - 1, rw * TF / z * 0.86, rd * TF / z * 0.15, c, 'opacity=".28"');
    s += ell(p[0] - rw * TF / z * 0.3, p[1] - rd * TF / z * 0.05, rw * TF / z * 0.3, 1.2, '#e8f6ff', 'opacity=".35"');
  }
  for (const [X, z, rw] of [[0.9, 2.2, 0.35], [-0.45, 3.7, 0.3], [0.3, 1.7, 0.3]]) { const p = TP(X, TEYE, z); s += ell(p[0], p[1], rw * TF / z, rw * TF / z * 0.16, '#3d2f22', 'opacity=".55"'); }
  for (const z of [1.35, 1.95, 2.7, 3.5, 4.45, 5.5]) {
    const arc = [];
    for (let i = 0; i <= 14; i++) { const a = i * Math.PI / 14; arc.push(TP(TR * Math.cos(a), -TSP - TR * Math.sin(a), z)); }
    const ringPts = [TP(-TR, TEYE, z), TP(-TR, -TSP, z), ...arc, TP(TR, -TSP, z), TP(TR, TEYE, z)];
    const rw = Math.max(1.8, 74 / z);
    s += `<path d="${'M' + ringPts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}" fill="none" stroke="${mix([22, 38, 54], [92, 122, 146], sh(z))}" stroke-width="${f(rw)}" stroke-linejoin="round"/>`;
    s += `<path d="${'M' + ringPts.map(p => f(p[0] + (p[0] < 225 ? rw * 0.3 : -rw * 0.3)) + ' ' + f(p[1])).join('L')}" fill="none" stroke="#bfe0f4" stroke-opacity="${f(0.2 * sh(z))}" stroke-width="${f(Math.max(0.8, rw * 0.14))}"/>`;
    const mp = TP(-TR, 0.5 + 0.3 * Math.sin(z * 5), z + 0.3), mq = TP(TR, 0.3 + 0.4 * Math.cos(z * 4), z + 0.3);
    s += ell(mp[0], mp[1], 70 / z, 60 / z, '#2a7a58', 'opacity=".3" filter="url(#b8)"');
    s += ell(mq[0], mq[1], 60 / z, 70 / z, '#2a6a7a', 'opacity=".28" filter="url(#b8)"');
    const rp = TP(TR, -0.4, z + 0.2); s += rect(rp[0] - 3 / z * 3, rp[1], 5 / z * 3, 150 / z, '#8a4a22', 'opacity=".22" filter="url(#b2)"');
  }
  for (const [Y, c, w] of [[-0.3, '#5f7a52', 0.07], [0.42, '#4d6479', 0.05]]) {
    const q = [TP(TR - 0.03, Y - w / 2, zn), TP(TR - 0.03, Y - w / 2, zf), TP(TR - 0.03, Y + w / 2, zf), TP(TR - 0.03, Y + w / 2, zn)];
    s += poly(q, c) + poly([q[0], q[1], TP(TR - 0.03, Y - w * 0.15, zf), TP(TR - 0.03, Y - w * 0.15, zn)], '#d8ecd0', 'opacity=".3"') + poly([TP(TR - 0.03, Y + w * 0.2, zn), TP(TR - 0.03, Y + w * 0.2, zf), q[2], q[3]], '#04101a', 'opacity=".4"');
    for (const z of [2.2, 3.6, 5.2]) { const a = TP(TR - 0.03, Y - w * 0.75, z), b = TP(TR - 0.03, Y + w * 0.75, z); s += line(a[0], a[1], b[0], b[1], '#222d36', 2.4 * 2.2 / z); }
  }
  // lâmpadas gaiola (pendem do ápice)
  const lamp = (z, X = 0) => {
    const p = TP(X, -TSP - TR + 0.28, z), sc = 320 / z * 0.18;
    const flick = 0.92 + 0.08 * Math.sin(t * 11 + z * 3);
    let r = glow(p[0], p[1] + sc * 0.5, 190 / z * 1.2, '#ffc766', 0.55 * flick);
    r += glow(p[0], p[1] + sc * 0.5, 50 / z * 1.4, '#fff1c2', 0.9 * flick);
    r += line(p[0], p[1] - 40 / z, p[0], p[1] - sc * 0.4, '#1a232d', 1.4);
    r += `<g transform="translate(${f(p[0])} ${f(p[1])})">${rect(-sc * 0.5, -sc * 0.35, sc, sc * 0.9, '#ffe9a8', 'rx="2"')}${rect(-sc * 0.5, -sc * 0.35, sc, sc * 0.9, 'none', `stroke="#26303a" stroke-width="${f(Math.max(0.8, sc * 0.1))}" rx="2"`)}${line(0, -sc * 0.35, 0, sc * 0.55, '#26303a', sc * 0.08)}${rect(-sc * 0.6, -sc * 0.5, sc * 1.2, sc * 0.2, '#26303a', 'rx="1"')}</g>`;
    return r;
  };
  s += lamp(5.1) + lamp(3.0);
  for (const [z, X] of [[2.2, 1.22], [4.0, -1.22]]) { const p = TP(X, -0.5, z); s += glow(p[0], p[1], 150 / z * 1.5, '#ff9a3c', 0.5) + glow(p[0], p[1], 36 / z * 1.5, '#ffe2a0', 0.9) + rect(p[0] - 4 * 3 / z, p[1] - 5 * 3 / z, 8 * 3 / z, 10 * 3 / z, '#ffd9a0', 'rx="2"'); }
  // reflexos da luz na poça (faixas verticais) e brilho do piso
  for (const z of [5.1, 3.0]) {
    const p = TP(0, TEYE, z);
    s += glowE(p[0], p[1] + 55 / z * 2.2, 18 * 4 / z, 110 / z * 2, '#ffd27a', 0.38);
  }
  // linhas de ondas na água
  for (let i = 0; i < 9; i++) {
    const z = 1.6 + i * 0.62, y = TVY + TF * TEYE / z, a = 0.05 + 0.09 * Math.sin(t * 1.7 + i * 1.3) ** 2;
    const x0 = 225 - 300 / z * 1.2, x1 = 225 + 300 / z * 1.2;
    s += `<path d="M${f(x0)} ${f(y)}Q${f(225 + 20 * Math.sin(t + i))} ${f(y - 2.4 * 4 / z)} ${f(x1)} ${f(y)}" fill="none" stroke="#a9d8f0" stroke-opacity="${f(a)}" stroke-width="${f(1.4 + 2.6 / z)}"/>`;
  }
  // gotas do teto que caem e fazem círculos na poça
  for (const [Xd, zd, per, ph] of [[-0.45, 2.9, 1.7, 0.2], [0.55, 4.0, 2.3, 1.1], [-0.1, 2.2, 2.9, 2.0]]) {
    const tt = ((t + ph) % per) / per, fall = 0.28;
    const top = TP(Xd, -TSP - TR + 0.02, zd), fl = TP(Xd, TEYE, zd);
    if (tt < fall) { const u = tt / fall, y = lerp(top[1], fl[1], u * u); s += ell(top[0], y, 1.3, 2.8, '#cfeaff', 'opacity=".85"'); }
    else { const u = (tt - fall) / (1 - fall); if (u < 0.5) { const rr = 3 + u * 60 / zd, aa = 0.6 * (1 - u / 0.5); s += ell(fl[0], fl[1], rr, rr * 0.28, 'none', `stroke="#cfeaff" stroke-width="1.2" opacity="${f(aa)}"`); } }
  }
  return s;
}
// medidor da maré na parede esquerda, em perspectiva (unidades em centímetros)
function medidorMare(t, destaque) {
  const zc = 2.25, Yb = 0.72, wx = -TR + 0.03;
  const P = (u, v) => TP(wx, Yb - v / 100, zc + (u - 20) / 100);
  const o = P(0, 0), pu = P(1, 0), pv = P(0, -1);
  const m = `matrix(${f(pu[0] - o[0])} ${f(pu[1] - o[1])} ${f(pv[0] - o[0])} ${f(pv[1] - o[1])} ${f(o[0])} ${f(o[1])})`;
  const lvl = 20 + 0.5 * Math.sin(t * 2), K = 1.9;
  let g = `<g transform="${m}">`;
  g += rect(-5, -104, 50, 112, '#0a121b', 'rx="4"');
  g += rect(-2.6, -101.5, 45.2, 107, '#d8dfe0', 'rx="3"');
  g += rect(-2.6, -101.5, 45.2, 107, 'none', 'stroke="#2b5b82" stroke-width="2.4" rx="3"');
  g += rect(3, -92, 10, 90, '#10202c', 'rx="2"');
  g += rect(4.2, -lvl * K, 7.6, lvl * K, '#38b6e8');
  g += rect(4.2, -lvl * K - 0.8, 7.6, 1.6, '#d3f4ff');
  for (let i = 0; i <= 45; i += 5) { const y = -i * K; g += line(14, y, i % 10 === 0 ? 22 : 18, y, '#17232d', i % 10 === 0 ? 1.3 : 0.8); }
  for (const [v, tx] of [[10, '0,10'], [20, '0,20'], [30, '0,30'], [40, '0,40']]) g += text(23, -v * K + 3.4, tx, 8.6, destaque && v === 20 ? '#0b5d86' : '#243746', 'font-weight="700"');
  g += `<path d="M1 ${-30 * K}H41" stroke="#c64a2a" stroke-width="1.6" stroke-dasharray="3.5 2.5"/>`;
  g += `<path d="M1 ${-lvl * K}H41" stroke="#1c8fc4" stroke-width="1.5" opacity="${destaque ? 1 : 0.6}"/>`;
  g += text(4, -101.5 + 9, 'MARÉ', 6.8, '#2b5b82', 'font-weight="700" letter-spacing="1"');
  g += '</g>';
  return { svg: g, pc: P(20, 24), pn: P(20, lvl * K) };
}

SCENES.b3 = function (t) {
  const dur = 7;
  let s = DEFS_COMUNS;
  // câmera: zoom lento + tremor no golpe
  const zoom = lerp(1.0, 1.075, ease(t / dur));
  let sx = 0, sy = 0;
  if (t > 3.0 && t < 3.5) { const k = (1 - (t - 3.0) / 0.5); sx = Math.sin(t * 90) * 5 * k; sy = Math.cos(t * 70) * 4 * k; }
  let w = tunelCena(t);
  // personagens
  const fz = 3.3, fs = 320 / fz, fx = 225 + 0.05 * fs, fy = TVY + TEYE * fs;      // pés do Capitão
  const sc = fs * 1.78 / 98.5;
  // queda do Capitão
  const psi = t < 3.0 ? 0 : t < 3.15 ? lerp(0, 5, (t - 3.0) / 0.15) : lerp(5, 88, Math.pow(prog(t, 3.15, 3.8), 2.2)) - 3 * prog(t, 3.9, 4.3) * (t < 4.3 ? 1 : 0) - (t >= 4.3 ? 3 : 0);
  const dxc = -30 * prog(t, 3.15, 3.9);
  // lanterna na mão do Capitão (gaiola de luz)
  const lanx = 18, lany = -40;
  const andar = t < 1.2 ? Math.sin(t * 7) * 0.4 : 0;
  const capSvg = `<g transform="translate(${f(dxc)} 0) rotate(${f(-psi)} ${f(fx)} ${f(fy)})">${capitao({ x: fx, y: fy, s: sc, lean: 2 - 2 * prog(t, 0, 1) + (t > 3 ? -3 : 0), hands: { 1: [lanx, lany], '-1': [-11, -44] }, rim: '#88a8c8' })}
    <g transform="translate(${f(fx + lanx * sc)} ${f(fy + (lany + 5) * sc)})">${glow(0, 0, 70 * sc / 1.5, '#ffbc55', 0.7)}${rect(-4 * sc / 1.4, -5 * sc / 1.4, 8 * sc / 1.4, 10 * sc / 1.4, '#ffe9a8', 'rx="1.5"')}${rect(-4 * sc / 1.4, -5 * sc / 1.4, 8 * sc / 1.4, 10 * sc / 1.4, 'none', 'stroke="#2a323c" stroke-width="1.1" rx="1.5"')}</g></g>`;
  // sombra / reflexo do Capitão
  const sombraCap = ell(fx + dxc * 0.5 - (psi / 88) * 40, fy + 2, 26 + 60 * (psi / 88), 5, '#02060a', 'opacity=".55" filter="url(#b2)"');
  // quepe que voa no golpe
  let quepe = '';
  if (t >= 3.02) {
    const u = (t - 3.02) / 0.9, qx = lerp(fx - 5, fx - 105, easeOut(u)), qy = fy - 160 * sc / 1.78 + (-70 * Math.sin(Math.min(1, u) * Math.PI) + 170 * u * u * 0.7) * 0.8;
    const qa = u * 360 * 0.9;
    quepe = `<g transform="translate(${f(qx)} ${f(Math.min(qy, fy + 6))}) rotate(${f(Math.min(qa, 380))})">${path('M-9 2Q-9 -9 0 -9Q9 -9 9 2Z', '#0a1018', 'stroke="#88a8c8" stroke-width="1"')}${rect(-11, 1, 22, 3.4, '#0a1018', 'rx="1.5" stroke="#88a8c8" stroke-width=".8"')}${rect(-9, -2, 18, 1.4, '#c9a24a')}</g>`;
  }
  // Dora
  const ds = 320 / 2.55 * 1.7 / 98.5, dxp = kf(t, [[0, 1.5], [1.7, 0.6], [7, 0.58]]), dX = 225 + dxp * 320 / 2.55, dY = TVY + TEYE * 320 / 2.55;
  const rest = [11, -44];
  const hR = kf(t, [[0, rest], [1.7, rest], [2.45, [7, -106]], [2.88, [8, -108]], [3.08, [-27, -58]], [3.9, [-24, -54]], [5.0, [-9, -42]], [7, [-9, -42]]]);
  const resp = Math.sin(t * 2.6) * 0.5;
  const doraO = {
    x: dX, y: dY, s: ds, lean: t > 3.1 ? -3 : 1, P: [0.5 * Math.sin(t * 0.9), -50 + resp * 0.3 + (t < 1.7 ? Math.abs(Math.sin(t * 6)) * -0.8 : 0)],
    hands: { 1: hR, '-1': [-12.5, -43 + resp] }, fecha: { 1: 1, '-1': 0.7 },
    feet: { '-1': [-6.5, -2.4], 1: [6.5, -2.4] }, fem: true, rabo: 2 * Math.sin(t * 4.2) * (t > 3.0 ? 1.6 : 1),
    seg: { 1: (W0, u, s2) => ({ antes: chaveInglesa(W0, Math.atan2(u[1], u[0]) * 180 / Math.PI - 90, s2) }) }
  };
  const doraSvg = dora(doraO);
  const reflexo = `<g transform="translate(0 ${f(2 * dY + 6)}) scale(1 -1)" opacity=".2" filter="url(#b2)">${doraSvg}</g>`;
  const sombraD = ell(dX, dY + 2, 30, 6, '#02060a', 'opacity=".6" filter="url(#b2)"');
  // medidor
  const med = medidorMare(t, t > 5.3);
  // composição do mundo (câmera)
  let mundo = w + sombraCap + sombraD + med.svg + reflexo + capSvg + quepe + doraSvg;
  // anéis de destaque (no mundo)
  const door = TP(0, 0.5, TZS[TZS.length - 1]);
  mundo += anel(door[0], door[1], 62, 62, easeOut(prog(t, 4.3, 5.0)), t, 1);
  mundo += anel(med.pn[0], med.pn[1], 32, 40, easeOut(prog(t, 5.4, 6.1)), t, 1);
  // etiqueta "0,20 m" ligada ao medidor
  const eA = ease(prog(t, 5.8, 6.3));
  if (eA > 0) {
    const ex = 150, ey = med.pn[1] - 70;
    mundo += `<g opacity="${f(eA)}">${path(`M${f(ex - 62)} ${f(ey - 14)}H${f(ex + 62)}V${f(ey + 14)}H${f(ex - 62)}Z`, '#f4ecd2', 'stroke="#1d1a14" stroke-width="1.2" rx="3"')}${text(ex, ey + 6, 'MARÉ 0,20 m', 15, '#1d1a14', 'text-anchor="middle" font-weight="700"')}</g>`;
  }
  mundo += poeira(t, 36, 5, '#cfe6ff', 0.45, 80, 600);
  // flash do golpe
  let flash = '';
  if (t >= 2.98 && t < 3.25) flash = `<rect width="450" height="800" fill="#fff6dc" opacity="${f(0.6 * (1 - prog(t, 3.0, 3.2)))}"/>`;
  s += `<g transform="${cam(225, 380, zoom, sx, sy)}">${mundo}</g>`;
  s += flash + titulo('22h30', 'A BAIXA-MAR NO TÚNEL', t);
  return s;
};

// ======================= b0: FILA DE RECONHECIMENTO =======================
const FILA = [['graca', 'GRAÇA', 'MEIRELES'], ['lauro', 'LAURO', 'CARDIM'], ['dora', 'DORA', 'FALCÃO'], ['irene', 'IRENE', 'MACIEL'], ['gastao', 'GASTÃO', 'AMARAL'], ['bernardo', 'BERNARDO', 'LESSA']];
const FILA_ON = [1.0, 1.6, 2.2, 2.8, 3.4, 4.0];   // seis cartões, 0,6 s cada, na ordem Graça, Lauro, Dora, Irene, Gastão, Bernardo
const REV = 5.2;                                    // batida do 'reveal' no jogo (cutTimer: 5200 ms)
function fundoSalaFila(t) {
  let s = rect(0, 0, 450, 800, '#050a12');
  s += `<defs>${lg('gFl', 0, 0, 0, 800, [[0, '#14263d'], [0.55, '#0a1424'], [1, '#04070d']])}${rg('gFr', 225, 120, 380, [[0, '#35577d', 0.75], [1, '#35577d', 0]])}</defs>`;
  s += rect(0, 0, 450, 800, 'url(#gFl)') + rect(0, 0, 450, 800, 'url(#gFr)');
  // parede de tijolo escuro com fiadas
  for (let y = 140; y < 620; y += 26) s += line(0, y, 450, y, '#0b1626', 1, 'opacity=".8"');
  for (let r = 0; r < 19; r++) for (let x = (r % 2) * 22; x < 450; x += 44) s += line(x, 140 + r * 26, x, 166 + r * 26, '#0b1626', 1, 'opacity=".55"');
  // silhueta do farol ao fundo, com a luz varrendo a parede
  s += rect(0, 548, 450, 252, '#050a12', 'opacity=".55"') + rect(0, 548, 450, 2, '#2d4663');
  const ang = -Math.PI / 2 + 1.15 * Math.sin(t * 0.55);
  s += feixe(225, 218, ang, 70, 620, '#ffd696', 0.22, 'b8');
  s += feixe(225, 218, ang + Math.PI, 70, 620, '#ffd696', 0.1, 'b8');
  s += glow(225, 218, 70, '#ffe2a8', 0.5);
  return s;
}
SCENES.b0 = function (t) {
  const dur = 9;
  let s = DEFS_COMUNS;
  const zoom = kf(t, [[0, 1.0], [REV, 1.02], [9, 1.09]]);
  let mundo = fundoSalaFila(t);
  const pre = ease(prog(t, 4.55, 4.95)) * (1 - ease(prog(t, REV, REV + 0.12)));   // pausa de tensão: tudo escurece um pouco
  const cx = [88, 225, 362], cy = [246, 458];
  const ate = ease(prog(t, REV, REV + 0.9));      // foco na Dora a partir da batida
  let cartas = '', ordem = [0, 1, 3, 4, 5, 2];
  for (const i of ordem) {
    const [id, nome, sob] = FILA[i];
    const col = i % 3, row = Math.floor(i / 3);
    const on = ease(prog(t, FILA_ON[i], FILA_ON[i] + 0.45));
    const pop = on > 0 && t < FILA_ON[i] + 0.9 ? 1 + 0.05 * Math.sin(prog(t, FILA_ON[i], FILA_ON[i] + 0.9) * Math.PI) : 1;
    let x = cx[col], y = cy[row], k = pop, dim = 0;
    if (i === 2) { x = lerp(x, 225, ate); y = lerp(y, 330, ate); k = lerp(pop, 1.72, ate) * (1 + 0.012 * Math.sin((t - REV) * 2.2) * ate); }
    else dim = ate * 0.8;
    const bright = on * (1 - dim) * (1 - 0.5 * pre);
    const sx = 65;
    const cl = `cl${i}`;
    // cone de luz da lâmpada sobre o cartão
    const lampY = row === 0 ? 158 : 372;
    let cone = '';
    if (on > 0) cone = feixe(cx[col], lampY + 6, Math.PI / 2, 66, 190, '#ffe2b0', 0.5 * on * (1 - dim * 0.8), 'b4');
    let c = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)})">`;
    c += rect(-sx - 5, -sx - 5, 2 * sx + 10, 2 * sx + 10, '#0a1018', 'rx="8"');
    c += `<defs><clipPath id="${cl}"><rect x="${-sx}" y="${-sx}" width="${2 * sx}" height="${2 * sx}" rx="5"/></clipPath></defs>`;
    c += `<g clip-path="url(#${cl})">${img(id + '_600', -sx, -sx, 2 * sx, 2 * sx)}${rect(-sx, -sx, 2 * sx, 2 * sx, '#02050a', `opacity="${f(0.88 - 0.88 * bright)}"`)}</g>`;
    c += rect(-sx - 2, -sx - 2, 2 * sx + 4, 2 * sx + 4, 'none', `stroke="${on > 0.5 ? '#e0b85a' : '#5a4a26'}" stroke-width="${f(on > 0.5 ? 3 : 2)}" rx="7"`);
    if (on > 0.5) c += rect(-sx - 2, -sx - 2, 2 * sx + 4, 2 * sx + 4, 'none', `stroke="#ffe29a" stroke-width="7" opacity="${f(0.22 * on)}" rx="7" filter="url(#b4)"`);
    // plaquinha de número
    c += rect(-sx + 4, -sx + 4, 22, 17, 'rgba(10,16,24,.82)', 'rx="3"') + text(-sx + 15, -sx + 17, String(i + 1), 13, on > 0.3 ? '#f4e3b2' : '#6b5d3a', 'text-anchor="middle" font-weight="700"', MONO);
    // nome
    c += `<g opacity="${f(on * (i === 2 ? 1 - ate : 1 - dim))}">${text(0, sx + 24, nome, 17, '#f1e6c4', 'text-anchor="middle" font-weight="700" letter-spacing="1.6"', SERIF)}${text(0, sx + 40, sob, 10.5, '#c2a76a', 'text-anchor="middle" letter-spacing="3"', SERIF)}</g>`;
    c += '</g>';
    if (i !== 2 && dim > 0) c = `<g opacity="${f(1 - dim * 0.7)}" filter="url(#b2)">${c}</g>`;
    // lâmpada
    const lamp = `<g transform="translate(${cx[col]} ${lampY})">${rect(-4, -22, 8, 14, '#222c38')}${poly([[-17, -8], [17, -8], [10, 6], [-10, 6]], '#2d3a4a', 'stroke="#0a1018"')}${rect(-8, 5, 16, 3, on > 0 ? '#fff0c4' : '#3a4452')}</g>`;
    if (i === 2) cartas += lamp + cone + c; else cartas = lamp + cone + c + cartas;
    if (on > 0) cartas += glow(cx[col], lampY + 8, 34, '#ffe4a8', 0.7 * on * (1 - dim));
  }
  mundo += cartas;
  // pausa de tensão: feixe de luz varre os cartões (4,6 a 5,2 s)
  const vu = prog(t, 4.55, REV);
  if (vu > 0 && vu < 1) mundo += feixe(225, -40, Math.PI / 2 + 0.75 * (1 - 2 * vu), 95, 760, '#ffe6b8', 0.42 * Math.sin(vu * Math.PI), 'b8');
  // foco sobre a Dora: escurece os outros em volta (vinheta em torno do cartão)
  mundo += `<defs>${rg('gFoco', 225, 330, 330, [[0, '#02050a', 0], [0.45, '#02050a', 0.1], [1, '#02050a', 0.82]])}</defs>` + rect(-60, -60, 570, 920, 'url(#gFoco)', `opacity="${f(ate)}"`);
  // anel dourado (desenha em 0,7 s) com pulso de brilho, halo e nome em destaque
  const rr = easeOut(prog(t, REV, REV + 0.7));
  const pul = ate > 0.99 ? 0.5 + 0.5 * Math.sin((t - REV) * 2.6) : 0;
  mundo += glow(225, 330, 210, '#ffd27a', ate * (0.16 + 0.12 * pul));
  mundo += anel(225, 330, 166, 166, rr, t, 1);
  mundo += `<g opacity="${f(ease(prog(t, REV + 0.25, REV + 0.85)))}" transform="translate(0 ${f((1 - ease(prog(t, REV + 0.25, REV + 0.85))) * 8)})">${text(225, 552, 'DORA FALCÃO', 31, '#fbf0cc', 'text-anchor="middle" font-weight="700" letter-spacing="2.6"', SERIF)}${line(112, 570, 338, 570, '#e0b85a', 1.6, 'opacity=".85"')}</g>`;
  // clarão curto na batida
  mundo += rect(-60, -60, 570, 920, '#fff2cf', `opacity="${f(0.38 * (1 - prog(t, REV, REV + 0.18)) * (t >= REV ? 1 : 0))}"`);
  mundo += poeira(t, 40, 9, '#ffe9b8', 0.45, 100, 600);
  // escurecimento da pausa de tensão
  mundo += rect(-60, -60, 570, 920, '#02050a', `opacity="${f(0.34 * pre)}"`);
  s += `<g transform="${cam(225, 330, zoom)}">${mundo}</g>`;
  // título do alto
  const ta = ease(prog(t, 0.15, 1.1));
  s += `<g opacity="${f(ta)}"><rect x="0" y="0" width="450" height="120" fill="url(#scrim)"/>${text(225, 78, 'FILA DE RECONHECIMENTO', 17.5, '#9db4cb', 'text-anchor="middle" letter-spacing="5.4"', SERIF)}${line(120, 94, 330, 94, '#c9a24a', 1, 'opacity=".7"')}${text(225, 114, 'Inquérito nº 05', 11, '#7d93a8', 'text-anchor="middle" letter-spacing="2"', MONO)}</g>`;
  return s;
};

// ======================= b1: PRISÃO =======================
function polaroidSvg(k, caption = true) {
  // polaroid 330x420 centrada na origem
  let c = `<g>`;
  c += rect(-165 + 5, -210 + 8, 330, 420, '#000', 'opacity=".4" filter="url(#b8)" rx="4"');
  c += rect(-165, -210, 330, 420, '#f3eedd', 'rx="4"') + rect(-165, -210, 330, 420, 'none', 'stroke="#cfc6aa" stroke-width="1.5" rx="4"');
  c += `<defs><clipPath id="clpol"><rect x="-141" y="-186" width="282" height="282"/></clipPath></defs><g clip-path="url(#clpol)">${img('dora_600', -141, -186, 282, 282)}</g>`;
  c += rect(-141, -186, 282, 282, 'none', 'stroke="#1a2530" stroke-width="2"');
  c += text(0, 124, 'Dora Falcão', 31, '#1f1c16', 'text-anchor="middle" font-weight="700"', SERIF);
  c += text(0, 150, 'Técnica em sinalização náutica', 13.5, '#4a443a', 'text-anchor="middle"', MONO);
  c += text(0, 174, 'Inquérito nº 05', 12.5, '#6d6450', 'text-anchor="middle" letter-spacing="1.4"', MONO);
  // tachinha vermelha
  c += circ(0, -204, 7, '#c0281e') + circ(-2, -206, 2.4, '#ff8a7a') + ell(3, -197, 7, 2.5, '#000', 'opacity=".25"');
  return c + '</g>';
}
SCENES.b1 = function (t) {
  let s = DEFS_COMUNS;
  // parede da sala de delegacia: persianas com luz quente varrendo
  s += rect(0, 0, 450, 800, '#060c14');
  s += `<defs>${lg('gB1', 0, 0, 0, 800, [[0, '#1a2c42'], [0.5, '#0d1a2a'], [1, '#05080e']])}</defs>` + rect(0, 0, 450, 800, 'url(#gB1)');
  // outros polaroids ao fundo (desfocados)
  const fundoPol = [['graca', 60, 220, -9], ['lauro', 392, 210, 8], ['irene', 70, 520, 7], ['gastao', 386, 530, -7], ['bernardo', 225, 66, 3]];
  let bg = '';
  for (const [id, x, y, r] of fundoPol) {
    bg += `<g transform="translate(${x} ${y}) rotate(${r}) scale(0.5)"><rect x="-165" y="-210" width="330" height="420" fill="#d8d2bb" rx="4"/><g>${img(id + '_600', -141, -186, 282, 282)}</g><rect x="-100" y="124" width="200" height="14" fill="#7a735f"/><rect x="-70" y="150" width="140" height="9" fill="#9a937b"/></g>`;
  }
  s += `<g opacity=".32" filter="url(#b4)">${bg}</g>`;
  // listras de luz de persiana (diagonais)
  const dsl = (t * 14) % 70;
  let bars = '';
  for (let k = -4; k < 10; k++) bars += `<polygon points="${k * 70 + dsl},0 ${k * 70 + 30 + dsl},0 ${k * 70 + 330 + dsl},800 ${k * 70 + 300 + dsl},800"/>`;
  s += `<g fill="#ffcf8a" opacity=".07" style="mix-blend-mode:screen">${bars}</g>`;
  s += glow(225, 330, 330, '#2b5a82', 0.22);
  const fase1 = t < 3.5;
  if (fase1) {
    const z = lerp(1.06, 1.0, ease(prog(t, 0, 3.2)));
    const sz = 410 * z;
    const a = ease(prog(t, 0.15, 0.9));
    s += `<g opacity="${f(a)}">${rect(225 - sz / 2 - 6, 340 - sz / 2 - 6, sz + 12, sz + 12, '#0a121b', 'rx="6"')}<defs><clipPath id="cp1"><rect x="${f(225 - sz / 2)}" y="${f(340 - sz / 2)}" width="${f(sz)}" height="${f(sz)}" rx="3"/></clipPath></defs><g clip-path="url(#cp1)">${img('dora_600', 225 - sz / 2, 340 - sz / 2, sz, sz)}`;
    // varredura de luz (faixa vertical que passa duas vezes)
    for (const [t0, t1] of [[0.7, 2.0], [2.2, 3.2]]) {
      if (t > t0 && t < t1) { const x = lerp(225 - sz / 2 - 60, 225 + sz / 2 + 60, (t - t0) / (t1 - t0)); s += `<defs>${lg('gSw' + t0, x - 55, 0, x + 55, 0, [[0, '#fff', 0], [0.5, '#fff6d8', 0.55], [1, '#fff', 0]])}</defs><rect x="${f(x - 55)}" y="${f(340 - sz / 2)}" width="110" height="${f(sz)}" fill="url(#gSw${t0})" style="mix-blend-mode:screen"/>`; }
    }
    // linhas de varredura finas
    for (let y = 0; y < sz; y += 6) s += rect(225 - sz / 2, 340 - sz / 2 + y, sz, 1, '#000', 'opacity=".16"');
    s += `</g>${rect(225 - sz / 2, 340 - sz / 2, sz, sz, 'none', 'stroke="#e0b85a" stroke-width="2" rx="3" opacity=".7"')}`;
    // marcas de canto de enquadramento
    for (const [sx0, sy0] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const px = 225 + sx0 * (sz / 2 + 12), py = 340 + sy0 * (sz / 2 + 12); s += `<path d="M${f(px)} ${f(py - sy0 * 22)}V${f(py)}H${f(px - sx0 * 22)}" fill="none" stroke="#e0b85a" stroke-width="2.4"/>`; }
    s += '</g>';
  }
  // flash da fotografia
  const flashA = t >= 3.4 && t < 3.95 ? (t < 3.55 ? prog(t, 3.4, 3.55) : 1 - prog(t, 3.55, 3.95)) : 0;
  if (t >= 3.5) {
    const u = ease(prog(t, 3.6, 4.5));
    const cy = lerp(-240, 330, easeOut(prog(t, 3.6, 4.4)));
    const ang = lerp(14, -3, u);
    const pol = `<g transform="translate(225 ${f(cy)}) rotate(${f(ang)})">${polaroidSvg()}</g>`;
    // impacto do carimbo
    const tc = 5.5;
    let shk = '';
    if (t > tc && t < tc + 0.5) { const k = 1 - (t - tc) / 0.5; shk = `translate(${f(Math.sin(t * 95) * 7 * k)} ${f(Math.cos(t * 80) * 6 * k)})`; }
    let carimbo = '';
    if (t >= tc - 0.2) {
      const u2 = prog(t, tc - 0.2, tc);
      const k = lerp(3.4, 1.0, u2 * u2), al = ease(prog(t, tc - 0.2, tc - 0.05));
      const rb = 'M-150 -56H150V56H-150Z';
      carimbo = `<g transform="translate(214 398) rotate(-13) scale(${f(k * 1.2)})" opacity="${f(al * 0.96)}" filter="url(#tinta)" style="mix-blend-mode:multiply">
        <rect x="-158" y="-62" width="316" height="124" rx="10" fill="none" stroke="#c4271c" stroke-width="9"/>
        <rect x="-146" y="-50" width="292" height="100" rx="5" fill="none" stroke="#c4271c" stroke-width="2.6"/>
        <text x="0" y="31" text-anchor="middle" font-size="96" font-weight="700" fill="#c4271c" font-family="${MONO}" letter-spacing="2">PRESA</text></g>`;
      if (t >= tc && t < tc + 0.5) {
        const k2 = (t - tc) / 0.5;
        carimbo += `<circle cx="214" cy="398" r="${f(40 + 230 * k2)}" fill="none" stroke="#ffcdb8" stroke-width="${f(5 * (1 - k2))}" opacity="${f(0.7 * (1 - k2))}"/>`;
        carimbo += rect(0, 0, 450, 800, '#ff3b2a', `opacity="${f(0.2 * (1 - k2))}" style="mix-blend-mode:screen"`);
      }
    }
    s += `<g transform="${shk}">${pol}${carimbo}</g>`;
  }
  s += poeira(t, 30, 21, '#ffe9b8', 0.4, 0, 640);
  if (flashA > 0) s += rect(0, 0, 450, 800, '#fffbe8', `opacity="${f(0.92 * flashA)}"`);
  return s;
};

// ======================= CASA DE MÁQUINAS (b5) =======================
function relogio(cx, cy, r, hh, mm, glowOn = 0) {
  let s = circ(cx, cy, r + 4, '#2a2218') + circ(cx, cy, r + 2, '#8a6d2b') + circ(cx, cy, r, '#efe7d0');
  s += circ(cx, cy, r, 'none', 'stroke="#c8bd9c" stroke-width="1"');
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, l = i % 3 === 0 ? 6 : 3.4; s += line(cx + Math.sin(a) * (r - 2), cy - Math.cos(a) * (r - 2), cx + Math.sin(a) * (r - 2 - l), cy - Math.cos(a) * (r - 2 - l), '#2a2218', i % 3 === 0 ? 2 : 1.2); }
  const ah = (hh % 12 + mm / 60) * Math.PI / 6, am = mm * Math.PI / 30;
  const cor = glowOn > 0 ? '#c8ffc0' : '#1c1812';
  if (glowOn > 0) s += `<g filter="url(#b2)" opacity="${f(glowOn)}">${line(cx, cy, cx + Math.sin(ah) * r * 0.5, cy - Math.cos(ah) * r * 0.5, '#8aff9a', 4)}${line(cx, cy, cx + Math.sin(am) * r * 0.78, cy - Math.cos(am) * r * 0.78, '#8aff9a', 3)}</g>`;
  s += line(cx, cy, cx + Math.sin(ah) * r * 0.5, cy - Math.cos(ah) * r * 0.5, cor, 3.4, 'stroke-linecap="round"');
  s += line(cx, cy, cx + Math.sin(am) * r * 0.78, cy - Math.cos(am) * r * 0.78, cor, 2.4, 'stroke-linecap="round"');
  s += circ(cx, cy, 2.6, '#8a6d2b');
  return s;
}
function manometro(cx, cy, r, v) { // v de 0 a 1
  let s = circ(cx, cy, r + 3, '#1b262c') + circ(cx, cy, r + 1.4, '#9aa8ad') + circ(cx, cy, r, '#e9e4d2');
  for (let i = 0; i <= 8; i++) { const a = (-130 + i * 32.5) * Math.PI / 180; s += line(cx + Math.sin(a) * (r - 1), cy - Math.cos(a) * (r - 1), cx + Math.sin(a) * (r - 4.4), cy - Math.cos(a) * (r - 4.4), '#2a2a2a', 1); }
  s += path(`M${cx + Math.sin(0.4 * Math.PI) * (r - 3)} ${cy - Math.cos(0.4 * Math.PI) * (r - 3)}`, 'none');
  const a = (-130 + v * 260) * Math.PI / 180;
  s += line(cx, cy, cx + Math.sin(a) * (r - 3), cy - Math.cos(a) * (r - 3), '#b3261e', 1.8, 'stroke-linecap="round"') + circ(cx, cy, 2.2, '#222');
  s += `<path d="M${f(cx - r * 0.6)} ${f(cy - r * 0.3)}A${f(r * 0.65)} ${f(r * 0.65)} 0 0 1 ${f(cx + r * 0.1)} ${f(cy - r * 0.64)}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".5"/>`;
  return s;
}
function casaMaquinas(t, o) {
  // o: k (luz 0..1), btn {liga, desliga} (0..1 pressionado), v (0..1 rotação/ponteiros), hh, mm
  const k = o.k, v = o.v;
  let s = '';
  s += `<defs>${lg('gMw', 0, 140, 0, 600, [[0, '#26394a'], [0.55, '#1b2e3c'], [1, '#13222c']])}${lg('gMb', 0, 330, 0, 560, [[0, '#2f5557'], [1, '#213f43']])}${lg('gMf', 0, 540, 0, 800, [[0, '#3a4650'], [0.5, '#232c34'], [1, '#12171d']])}${lg('gCab', 30, 0, 190, 0, [[0, '#496d70'], [0.5, '#5a8386'], [1, '#3b5c5f']])}${lg('gGen', 0, 340, 0, 540, [[0, '#d6a43d'], [0.5, '#a67a22'], [1, '#6b4a14']])}</defs>`;
  s += rect(0, 0, 450, 600, 'url(#gMw)');
  // tijolos/painéis da parede
  for (let x = 0; x <= 450; x += 90) s += line(x, 150, x, 330, '#0f1c27', 2, 'opacity=".7"') + line(x + 3, 150, x + 3, 330, '#4a6478', 1, 'opacity=".35"');
  s += rect(0, 330, 450, 230, 'url(#gMb)') + rect(0, 326, 450, 6, '#d8d0b0', 'opacity=".75"') + rect(0, 332, 450, 3, '#0e2023', 'opacity=".6"');
  for (let x = 20; x < 450; x += 60) { s += circ(x, 345, 1.8, '#d8d0b0', 'opacity=".45"'); }
  // piso de concreto com faixa de segurança
  s += rect(0, 556, 450, 244, 'url(#gMf)') + rect(0, 556, 450, 3, '#0a0e12') ;
  for (let x = -40; x < 500; x += 36) s += poly([[x, 566], [x + 18, 566], [x + 4, 578], [x - 14, 578]], '#c9a02e', 'opacity=".75"') ;
  // tubulação do teto
  for (const [y, c] of [[160, '#9a3a2e'], [178, '#c4982a'], [194, '#3d6e9c']]) {
    s += rect(0, y, 450, 12, c) + rect(0, y + 1.5, 450, 3, '#fff', 'opacity=".25"') + rect(0, y + 8, 450, 4, '#000', 'opacity=".25"');
    for (const x of [60, 200, 340]) s += rect(x, y - 3, 8, 18, '#1a232c');
  }
  s += rect(412, 160, 14, 260, '#9a3a2e') + rect(412, 160, 4, 260, '#fff', 'opacity=".2"') + rect(408, 300, 22, 8, '#1a232c');
  // painel de comando (esquerda)
  s += rect(26, 246, 168, 304, '#0d1a1d', 'rx="6"') + rect(30, 250, 160, 296, 'url(#gCab)', 'rx="5"');
  s += rect(30, 250, 160, 10, '#7aa5a8', 'opacity=".5"');
  for (const [cx0, vv] of [[66, 0.72], [110, 0.55], [154, 0.64]]) s += manometro(cx0, 296, 17, o.k > 0.5 ? vv * (0.9 + 0.1 * Math.sin(t * 7 + cx0)) : 0.02 + vv * 0.0);
  // LEDs
  const led = (x, y, c, on) => circ(x, y, 4.2, on ? c : '#162225') + (on ? glow(x, y, 15, c, 0.7) : '') + circ(x, y, 4.2, 'none', 'stroke="#0a1214" stroke-width="1.4"');
  s += led(52, 338, '#4be08a', k > 0.5) + led(70, 338, '#f2b24a', k > 0.5 && Math.sin(t * 4) > 0) + led(88, 338, '#e84a4a', k < 0.5 && Math.sin(t * 6) > 0);
  s += text(112, 342, 'GERADOR', 8.4, '#cfe0dc', 'letter-spacing="1.6" font-weight="700"');
  // caixa FEIXE LIGA / DESLIGA
  s += rect(40, 366, 140, 100, '#10181c', 'rx="6"') + rect(44, 370, 132, 92, '#1d2a30', 'rx="4"');
  s += rect(52, 376, 116, 15, '#0a1014', 'rx="2"') + text(110, 388, 'FEIXE', 11, k > 0.5 ? '#e8dcb4' : '#6a6450', 'text-anchor="middle" letter-spacing="3" font-weight="700"');
  const bt = (x, y, c0, c1, dn, lab, on) => {
    const dy = dn * 3;
    return circ(x, y + 3, 19, '#05090b') + circ(x, y + dy, 17, c1) + circ(x, y + dy - 1, 14, c0) + ell(x - 4, y + dy - 6, 7, 4, '#fff', `opacity="${on ? 0.38 : 0.12}"`) + text(x, y + 36, lab, 8.6, '#d7d0b4', 'text-anchor="middle" font-weight="700" letter-spacing="1"');
  };
  s += bt(76, 425, '#2fae5e', '#14683a', o.btn.liga, 'LIGA', k > 0.5);
  s += bt(146, 425, '#d63a2e', '#7c1a14', o.btn.desliga, 'DESLIGA', k > 0.5);
  // chave de comando e cabos
  for (let i = 0; i < 4; i++) s += rect(50 + i * 28, 484, 12, 22, '#101a1e', 'rx="2"') + rect(52 + i * 28, 486 + (i === 1 ? 10 : 0), 8, 9, '#c8c8c0', 'rx="2"');
  s += rect(40, 520, 140, 22, '#142126', 'rx="2"') + text(110, 535, 'CAP 16 · FAROL BRANCO', 8, '#8aa4a6', 'text-anchor="middle" letter-spacing="1.4"');
  s += path('M170 250C196 300 200 360 188 420', 'none', 'stroke="#101a1e" stroke-width="5"') + path('M176 250C206 310 210 380 196 440', 'none', 'stroke="#2a3a40" stroke-width="3.4"');
  // gerador (direita)
  s += rect(296, 500, 150, 54, '#262e35') + rect(296, 500, 150, 6, '#4a5560') + rect(290, 548, 162, 10, '#171c21');
  s += rect(310, 372, 126, 134, 'url(#gCil)', 'rx="12"');
  for (let i = 0; i < 9; i++) s += rect(318 + i * 13.2, 376, 3.2, 126, '#3a2a0c', 'opacity=".55"') + rect(321 + i * 13.2, 376, 1.4, 126, '#ffe9a8', 'opacity=".28"');
  s += rect(302, 392, 12, 94, '#4a4f56', 'rx="3"') + rect(432, 400, 12, 80, '#4a4f56', 'rx="3"');
  // volante / ventoinha que gira
  const rotA = o.rot;
  s += circ(372, 330, 38, '#171c21') + circ(372, 330, 35, '#4b525b') + circ(372, 330, 31, '#262c33');
  for (let i = 0; i < 6; i++) { const a = rotA + i * Math.PI / 3; s += `<path d="M372 330L${f(372 + Math.cos(a - 0.22) * 30)} ${f(330 + Math.sin(a - 0.22) * 30)}A30 30 0 0 1 ${f(372 + Math.cos(a + 0.22) * 30)} ${f(330 + Math.sin(a + 0.22) * 30)}Z" fill="#6f7882"/>`; }
  s += circ(372, 330, 6, '#c9a24a') + circ(372, 330, 2.4, '#3a2a0c');
  if (v > 0.7) s += `<circle cx="372" cy="330" r="33" fill="none" stroke="#9fb4c8" stroke-width="3" opacity="${f(0.25 * (v - 0.7) / 0.3)}"/>`;
  s += rect(330, 436, 84, 40, '#161b20', 'rx="3"') + text(372, 450, 'GERADOR', 8.6, '#d9c27a', 'text-anchor="middle" letter-spacing="2" font-weight="700"') + rect(338, 456, 68, 10, '#0a0f12', 'rx="2"') + rect(340, 458, 64 * clamp(v), 6, k > 0.5 ? '#4be08a' : '#2a3a2a', 'rx="1"');
  s += rect(400, 286, 12, 52, '#3d4650') + rect(400, 286, 3, 52, '#aab6c2', 'opacity=".45"');
  // relógio de parede
  s += relogio(262, 236, 30, o.hh, o.mm, k < 0.5 ? 1 : 0);
  // lâmpada gaiola pendurada
  const lx = 128, ly = 222;
  s += line(lx, 130, lx, ly - 14, '#0b1014', 2.2);
  s += poly([[lx - 14, ly - 14], [lx + 14, ly - 14], [lx + 9, ly - 22], [lx - 9, ly - 22]], '#1d252c');
  s += ell(lx, ly, 13, 15, k > 0.5 ? '#ffe9a8' : '#3d3a30') + ell(lx, ly, 13, 15, 'none', 'stroke="#10161a" stroke-width="2"') + line(lx, ly - 15, lx, ly + 15, '#10161a', 1.6) + line(lx - 13, ly, lx + 13, ly, '#10161a', 1.6);
  // luz da lâmpada (varia com k)
  if (k > 0.02) {
    s += glow(lx, ly, 300, '#ffc766', 0.55 * k);
    s += glow(lx, ly, 70, '#fff1c2', 0.85 * k);
    s += feixe(lx, ly + 10, Math.PI / 2, 130, 380, '#ffd27a', 0.28 * k, 'b8');
  }
  // poça de óleo com reflexo
  s += ell(250, 640, 150, 24, '#0b1217', 'opacity=".5"');
  if (k > 0.02) s += glowE(130, 590, 60, 12, '#ffd27a', 0.42 * k);
  return s;
}
function janelaFarol(t, k) { return ''; }

SCENES.b5 = function (t) {
  // luz do galpão: acesa, apaga às 2,6 s (00h00:03), volta às 6,3 s (00h25:10)
  const apaga = 2.62, volta = 6.3;
  let k = 1;
  if (t >= apaga && t < volta) k = 0.05 + 0.05 * Math.max(0, 1 - (t - apaga) * 5);
  else if (t >= volta) { const u = t - volta; k = u < 0.08 ? 0.9 : u < 0.16 ? 0.1 : u < 0.26 ? 1 : u < 0.34 ? 0.35 : 1; }
  if (t >= apaga - 0.02 && t < apaga + 0.04) k = 0.5;
  const kk = t < apaga ? 1 : t < volta ? 0 : 1;
  // botões
  const desl = t >= 2.5 && t < 2.62 ? prog(t, 2.5, 2.6) : (t >= 2.62 && t < 3.1 ? 1 - prog(t, 2.9, 3.1) : 0);
  const liga = t >= 6.15 && t < 6.3 ? prog(t, 6.15, 6.28) : (t >= 6.3 && t < 6.8 ? 1 - prog(t, 6.6, 6.8) : 0);
  // rotação do volante: roda rápido, para em ~1,6 s após o corte, volta com o religamento
  let vel = 0; // rad/s
  if (t < apaga) vel = 14; else if (t < volta) vel = 14 * Math.max(0, 1 - (t - apaga) / 1.5) ** 2; else vel = 14 * ease(prog(t, volta, volta + 1.0));
  // integral aproximada da rotação (numérica simples)
  let rot = 0; for (let tt = 0; tt < t; tt += 1 / 48) { let vv; if (tt < apaga) vv = 14; else if (tt < volta) vv = 14 * Math.max(0, 1 - (tt - apaga) / 1.5) ** 2; else vv = 14 * ease(prog(tt, volta, volta + 1.0)); rot += vv / 48; }
  const v = clamp(vel / 14);
  // relógio: 00h00 -> 00h25 durante a escuridão
  const mm = t < 3.0 ? 0 : t < 5.5 ? 25 * ease(prog(t, 3.0, 5.5)) : 25;
  const zoom = kf(t, [[0, 1.04], [2.2, 1.12], [4.0, 1.08], [6.0, 1.14], [9, 1.08]]);
  const foco = t < 4.5 ? [150, 400] : [150, 420];
  let s = DEFS_COMUNS;
  let mundo = casaMaquinas(t, { k: kk === 1 ? k : 0.0 + (k < 0.5 ? 0 : k), v, btn: { liga, desliga: desl }, rot, hh: 0, mm });
  // Dora
  const rest = [-12.5, -42];
  const alvoDes = [-0.5 + (146 - 205) / 2.3, 0], // placeholder (calculado abaixo)
    ds = 2.3, dx0 = 205, dy0 = 565;
  const toU = (px, py) => femMaoInv([(px - dx0) / ds, (py - dy0) / ds]);
  const pDes = toU(146, 425 + desl * 3), pLig = toU(76, 425 + liga * 3);
  let hL;
  if (t < 1.3) hL = rest;
  else if (t < 2.5) hL = kf(t, [[1.3, rest], [2.3, [pDes[0] + 4, pDes[1] - 2]], [2.5, pDes]]);
  else if (t < 3.0) hL = kf(t, [[2.5, pDes], [2.62, pDes], [3.0, [pDes[0] + 3, pDes[1] - 4]]]);
  else if (t < 4.9) hL = [pDes[0] + 3, pDes[1] - 4];
  else if (t < 6.1) hL = kf(t, [[4.9, [pDes[0] + 3, pDes[1] - 4]], [5.9, [pLig[0] + 3, pLig[1] - 3]], [6.15, pLig]]);
  else if (t < 6.8) hL = kf(t, [[6.15, pLig], [6.3, pLig], [6.8, [pLig[0] + 4, pLig[1] - 5]]]);
  else hL = kf(t, [[6.8, [pLig[0] + 4, pLig[1] - 5]], [7.8, rest]]);
  const resp = Math.sin(t * 2.4) * 0.4;
  const doraO = { x: dx0, y: dy0, s: ds, lean: -2, P: [0.6 * Math.sin(t * 0.9) + 0.3, -50 + resp * 0.3], hands: { '-1': hL, 1: [12, -42 + resp] }, fecha: { '-1': 0.55, 1: 0.35 }, feet: { '-1': [-7, -2.4], 1: [7, -2.4] }, fem: true, rabo: 1.8 * Math.sin(t * 2.4), contorno: true };
  const d = dora(doraO);
  // quando escuro, Dora fica quase só silhueta (apenas luz do relógio)
  const esc = kk === 0 ? 0.9 : (t >= volta && t < volta + 0.4 ? 0.35 : 0);
  mundo += ell(dx0, dy0 + 3, 40, 7, '#02060a', 'opacity=".6" filter="url(#b2)"') + d;
  // escurece o ambiente quando a luz cai (menos LEDs/relógio, que ficam acima)
  const dark = t < apaga ? 0 : t < volta ? 0.84 : (t < volta + 0.5 ? 0.84 * (1 - (k > 0.5 ? 1 : 0.2)) : 0);
  let sceneDark = rect(0, 0, 450, 800, '#020509', `opacity="${f(t >= apaga && t < volta ? 0.78 : (t >= volta && t < volta + 0.4 ? 0.84 * (1 - k) : 0))}"`);
  // brilho verde do relógio e LED vermelho no escuro (em cima da escuridão)
  let brilhos = '';
  if (t >= apaga && t < volta) {
    brilhos += glow(262, 236, 50, '#8aff9a', 0.22) + glow(88, 338, 14, '#e84a4a', 0.4 * (Math.sin(t * 6) > 0 ? 1 : 0)) + `<g opacity=".55">${relogio(262, 236, 30, 0, mm, 1)}</g>`;
    brilhos = `<g opacity="${f(Math.min(1, (t - apaga) * 3))}">${brilhos}</g>`;
  }
  // anéis e registro
  let anéis = '';
  anéis += anel(146, 425, 30, 30, easeOut(prog(t, 1.7, 2.35)), t, 1 - prog(t, 3.0, 3.4));
  anéis += anel(76, 425, 30, 30, easeOut(prog(t, 5.5, 6.1)), t, 1 - prog(t, 6.9, 7.3));
  // registro da chave (prova do jogo) entra após o religamento
  let reg = '';
  const rA = ease(prog(t, 7.0, 7.7));
  if (rA > 0) {
    const rx = lerp(520, 322, easeOut(prog(t, 7.0, 7.8))), ry = 290;
    reg += `<g opacity="${f(rA)}" transform="translate(${f(rx)} ${f(ry)}) rotate(4)">${rect(-100, -100, 200, 190, '#000', 'opacity=".3" filter="url(#b8)" rx="10" transform="translate(6 8)"')}${img('gerador', -112, -84, 225, 169)}</g>`;
    reg += anel(rx - 2, ry - 2, 72, 74, easeOut(prog(t, 7.6, 8.3)), t, 1);
    const tg = ease(prog(t, 8.2, 8.7));
    reg += `<g opacity="${f(tg)}"><rect x="236" y="384" width="84" height="22" rx="4" fill="#f4ecd2" stroke="#1d1a14"/>${text(278, 399.5, '00:00:03', 13, '#1d1a14', 'text-anchor="middle" font-weight="700"', MONO)}<rect x="326" y="384" width="84" height="22" rx="4" fill="#f4ecd2" stroke="#1d1a14"/>${text(368, 399.5, '00:25:10', 13, '#1d1a14', 'text-anchor="middle" font-weight="700"', MONO)}</g>`;
  }
  mundo += sceneDark + brilhos + anéis + reg;
  mundo += poeira(t, 26, 61, '#ffe9b8', 0.4 * (k > 0.5 ? 1 : 0.3), 150, 560);
  const cx0 = foco[0], cy0 = foco[1];
  s += `<g transform="${cam(225, 400, zoom, 0, 0)}">${mundo}</g>`;
  // flash de contator ao ligar
  if (t >= volta && t < volta + 0.12) s += rect(0, 0, 450, 800, '#fff6dc', `opacity="${f(0.25 * (1 - prog(t, volta, volta + 0.12)))}"`);
  // título: 00h00 -> 00h25
  const sw = ease(prog(t, 5.0, 5.7));
  if (sw < 1) s += `<g opacity="${f(1 - sw)}">${titulo('00h00', 'A LUZ PARA A MÃO', t)}</g>`;
  if (sw > 0) s += `<g opacity="${f(sw)}">${titulo('00h25', 'A LUZ VOLTA À MÃO', 99)}</g>`;
  return s;
};

// ======================= ESCADA DE SERVIÇO EM CARACOL (b4) =======================
const ESC = { cx: 225, R: 128, r0: 22, rise: 40, dth: 40, ry: 0.27, yb: 528 };
function pontoHelice(th, r, p, alt = 0) { // th em graus (0 = direita, 90 = frente), p = degraus subidos
  const a = th * Math.PI / 180;
  const y = ESC.yb - ((th - 90) / ESC.dth - p) * ESC.rise + alt;
  return [ESC.cx + r * Math.cos(a), y + ESC.ry * r * Math.sin(a)];
}
function escadaCena(t, p) {
  let s = '';
  // fundo: parede cilíndrica de pedra, com janelas
  s += `<defs>${lg('gEw', 0, 0, 450, 0, [[0, '#0a141f'], [0.18, '#1d3248'], [0.5, '#2b4a63'], [0.82, '#1d3248'], [1, '#0a141f']])}</defs>`;
  s += rect(0, 0, 450, 800, 'url(#gEw)');
  const sc = p * ESC.rise;                      // rolagem do mundo
  for (let y = -80; y < 900; y += 46) {
    const yy = ((y + sc) % 46 + 46) % 46 + Math.floor((y + sc) / 46) * 0 + y - ((y + sc) % 46 + 46) % 46 + ((y + sc) % 46 + 46) % 46;
  }
  const rowH = 44, off = sc % rowH;
  for (let r = -2; r < 20; r++) {
    const y = r * rowH + off, k = Math.floor((r * rowH - sc) / rowH);
    s += line(0, y, 450, y, '#07101a', 1.4, 'opacity=".7"');
    for (let x = ((k % 2) ? 0 : 34) - 68; x < 520; x += 68) { const cxx = x; const dist = Math.abs(cxx - 225) / 225; s += line(cxx, y, cxx, y + rowH, '#07101a', 1.2, `opacity="${f(0.35 + 0.35 * dist)}"`); }
  }
  // luz do luar na parede (vinda da janela da direita)
  // janelas em arco, rolando com a subida
  const janela = (yc, lado) => {
    const x = lado > 0 ? 372 : 78, w = 74, h = 120;
    let j = `<g transform="translate(${x} ${f(yc)})">`;
    j += `<defs><clipPath id="cj${lado}${Math.round(yc)}"><path d="M${-w / 2} ${h / 2}V${-h / 2 + w / 2}A${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h / 2 + w / 2}V${h / 2}Z"/></clipPath>${lg('gSea' + lado + Math.round(yc), 0, -h / 2, 0, h / 2, [[0, '#14304f'], [0.5, '#2a5f86'], [0.62, '#0f3556'], [1, '#07182b']])}</defs>`;
    j += `<path d="M${-w / 2 - 8} ${h / 2 + 4}V${-h / 2 + w / 2}A${w / 2 + 8} ${w / 2 + 8} 0 0 1 ${w / 2 + 8} ${-h / 2 + w / 2}V${h / 2 + 4}Z" fill="#0a1017"/>`;
    j += `<g clip-path="url(#cj${lado}${Math.round(yc)})">${rect(-w / 2, -h / 2, w, h, `url(#gSea${lado}${Math.round(yc)})`)}`;
    j += circ(14, -26, 11, '#fff7da') + glow(14, -26, 46, '#cfe6ff', 0.55);
    for (let i = 0; i < 6; i++) j += rect(-w / 2, 6 + i * 8, w, 1.4, '#cfe6ff', `opacity="${f(0.22 - i * 0.025)}"`);
    j += poly([[8, 2], [20, 2], [28, 58], [-4, 58]], '#fff3c4', 'opacity=".13"');
    for (const [sx0, sy0] of [[-20, -44], [-4, -30], [24, -48], [-26, -20]]) j += circ(sx0, sy0, 1, '#fff', 'opacity=".8"');
    j += `</g>`;
    j += `<path d="M${-w / 2} ${h / 2}V${-h / 2 + w / 2}A${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h / 2 + w / 2}V${h / 2}Z" fill="none" stroke="#6c7c8c" stroke-width="3"/>${line(0, -h / 2, 0, h / 2, '#3a4856', 2.4)}${line(-w / 2, -8, w / 2, -8, '#3a4856', 2.4)}`;
    j += rect(-w / 2 - 10, h / 2, w + 20, 7, '#46586a') + glow(0, 0, 150, '#a8d0ff', 0.18);
    return j + '</g>';
  };
  for (const [y0, lado] of [[150, 1], [350, -1], [550, 1], [750, -1], [-50, -1], [-250, 1]]) { const yy = y0 + (sc % 800); const y2 = ((yy + 300) % 1000) - 300; s += janela(y2, lado); }
  // lâmpada de parede âmbar
  const ly = (((260 + sc) % 600) + 600) % 600;
  s += glow(60, ly, 110, '#ffb347', 0.5) + circ(60, ly, 7, '#ffe6a8') + rect(52, ly - 4, 4, 8, '#111');
  // cano vertical enferrujado
  s += rect(14, 0, 10, 800, '#3a2a22') + rect(14, 0, 3, 800, '#9a7a5a', 'opacity=".4"');
  for (let y = -40 + (sc % 120); y < 800; y += 120) s += rect(10, y, 18, 8, '#1c1410');
  // ---- escada ----
  const nI = 15, front = [], back = [];
  for (let i = -3; i < nI; i++) {
    const th = 90 + i * ESC.dth;                         // ângulo da borda esquerda do degrau
    const th0 = th - ESC.dth / 2, th1 = th + ESC.dth / 2;
    // para o centro do degrau: seno do ângulo (>=0 = frente)
    const sin = Math.sin(th * Math.PI / 180);
    const ptsOut = [], ptsIn = [];
    for (let k = 0; k <= 5; k++) { const a = th0 + (th1 - th0) * k / 5; ptsOut.push(pontoHelice(a - 0, ESC.R, 0)); ptsIn.push(pontoHelice(a, ESC.r0, 0)); }
    // y do degrau i (centro) = yb - (i - p)*rise; recalcula com a elevação do degrau
    const yI = ESC.yb - (i - p) * ESC.rise;
    const P2 = (a, r) => { const rad = a * Math.PI / 180; return [ESC.cx + r * Math.cos(rad), yI + ESC.ry * r * Math.sin(rad)]; };
    const out = [], inn = [];
    for (let k = 0; k <= 5; k++) { const a = th0 + (th1 - th0) * k / 5; out.push(P2(a, ESC.R)); inn.push(P2(a, ESC.r0)); }
    const topo = [...out, ...inn.reverse()];
    const grosso = 9;
    const lado = [...out, ...out.slice().reverse().map(q => [q[0], q[1] + grosso])];
    const lit = 0.55 + 0.45 * Math.max(0, sin);
    const cor = `rgb(${Math.round(70 * lit + 20)},${Math.round(96 * lit + 24)},${Math.round(118 * lit + 28)})`;
    const g = { sin, yI, topo, lado, cor, th, P2, th0, th1 };
    (sin >= 0 ? front : back).push(g);
  }
  const desenhaDegrau = g => {
    let r = poly(g.lado, '#0c1824') + poly(g.topo, g.cor, 'stroke="#0b1622" stroke-width="1.2" stroke-linejoin="round"');
    // reflexo no gradeado
    r += poly(g.topo, '#d8ecff', 'opacity=".07"');
    const o1 = g.P2(g.th0, ESC.R), o2 = g.P2(g.th1, ESC.R);
    r += line(o1[0], o1[1], o2[0], o2[1], '#9db8d0', 1.6, 'opacity=".55"');
    // chapa xadrez (marcas)
    const m1 = g.P2(g.th, ESC.r0 + 30), m2 = g.P2(g.th, ESC.R - 14);
    r += line(m1[0], m1[1], m2[0], m2[1], '#0b1622', 1, 'opacity=".5"');
    return r;
  };
  back.sort((a, b) => a.sin - b.sin);
  front.sort((a, b) => a.sin - b.sin);
  for (const g of back) s += desenhaDegrau(g);
  // corrimão de trás
  const rail = (a0, a1, alt, cor, w) => { let pts = []; for (let a = a0; a <= a1; a += 3) pts.push(pontoHelice(a, ESC.R + 4, p, alt)); return `<path d="${'M' + pts.map(q => f(q[0]) + ' ' + f(q[1])).join('L')}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const thMin = 90 - (4) * ESC.dth, thMax = 90 + 15 * ESC.dth;
  // trecho de trás: ângulos com seno < 0
  for (let a = thMin; a < thMax; a += 360) {
    const k0 = Math.ceil((a) / 360);
  }
  let backRail = '', frontRail = '';
  for (let a = thMin; a < thMax; a += 3) {
    const sn = Math.sin(a * Math.PI / 180), p0 = pontoHelice(a, ESC.R + 4, p, -66), p1 = pontoHelice(a + 3, ESC.R + 4, p, -66);
    const seg = line(p0[0], p0[1], p1[0], p1[1], sn >= 0 ? '#caa45a' : '#5c4a26', sn >= 0 ? 4.6 : 3.4, 'stroke-linecap="round"');
    if (sn >= 0) frontRail += seg + line(p0[0], p0[1] - 1.4, p1[0], p1[1] - 1.4, '#ffeaa8', 1.2, 'opacity=".6"'); else backRail += seg;
  }
  // balaústres
  let bal = '';
  for (const g of back.concat(front)) {
    const q = g.P2(g.th, ESC.R + 4), top = pontoHelice(g.th, ESC.R + 4, p, -66);
    bal += line(q[0], q[1], q[0], top[1], g.sin >= 0 ? '#9a7e3e' : '#4a3a1c', g.sin >= 0 ? 2 : 1.4);
  }
  s += `<g>${bal}</g>${backRail}`;
  // coluna central
  s += rect(ESC.cx - 22, 0, 44, 800, '#12202e') + rect(ESC.cx - 22, 0, 12, 800, '#35516c', 'opacity=".55"') + rect(ESC.cx + 14, 0, 8, 800, '#06101a', 'opacity=".6"');
  for (let y = (sc % 90) - 90; y < 800; y += 90) s += rect(ESC.cx - 22, y, 44, 6, '#0b1722') + circ(ESC.cx - 14, y + 3, 1.6, '#8aa0b4') + circ(ESC.cx + 14, y + 3, 1.6, '#8aa0b4');
  for (const g of front) s += desenhaDegrau(g);
  s += frontRail;
  return s;
}
SCENES.b4 = function (t) {
  // degraus subidos: passos suaves de 0,9 s cada, de 0,8 s a 4,1 s e retomada fraca depois
  const passo = 0.9;
  const pf = (tt) => { if (tt < 0.7) return 0; const u = (tt - 0.7) / passo; const n = Math.floor(u), fr = u - n; return n + ease(fr); };
  let pClimb;
  if (t < 4.1) pClimb = pf(t); else { const base = pf(4.1); pClimb = base + (t - 4.1) * 0.12; }
  const pausa = t >= 4.1;
  const p = pClimb;
  const ciclo = ((p % 1) + 1) % 1, passoN = Math.floor(p);
  const levanta = pausa ? 0 : Math.sin(ciclo * Math.PI);        // altura do pé em movimento
  const quem = passoN % 2 === 0 ? 1 : -1;                       // perna que sobe
  let s = DEFS_COMUNS;
  const cz = lerp(1.0, 1.06, t / 7);
  let mundo = escadaCena(t, p);
  // Dora
  const ds = 2.25, dx0 = 236, dy0 = 540;
  const bob = pausa ? 0 : -2.2 * Math.sin(ciclo * Math.PI);
  const feet = { '-1': [-6.5 + (quem === -1 ? 2.2 * levanta : 0), -2.4 - (quem === -1 ? 13 * levanta : 0)], 1: [6.5 + (quem === 1 ? -2.2 * levanta : 0), -2.4 - (quem === 1 ? 13 * levanta : 0)] };
  // mão direita no corrimão; esquerda com a lanterna
  const hR = kf(t, [[0, [20, -52]], [0.8, [21, -56]], [4.0, [22, -57]], [7, [22, -57]]]);
  const hL = [-13 + (pausa ? 0 : 1.2 * Math.sin(ciclo * Math.PI * 2)), -52 + (pausa ? 0 : 1.2 * Math.sin(ciclo * Math.PI))];
  const flash = (W0, u, s2) => {
    const ang = -32;
    return { antes: `<g transform="translate(${f(W0[0])} ${f(W0[1])}) rotate(${ang})"><rect x="${f(-2.2 * s2)}" y="${f(-14 * s2)}" width="${f(4.4 * s2)}" height="${f(15 * s2)}" rx="${f(1.2 * s2)}" fill="#1a2128" stroke="#5d6a76" stroke-width="0.6"/><rect x="${f(-3 * s2)}" y="${f(-18 * s2)}" width="${f(6 * s2)}" height="${f(4.6 * s2)}" rx="${f(1 * s2)}" fill="#9aa6b4"/><rect x="${f(-2.4 * s2)}" y="${f(-18.6 * s2)}" width="${f(4.8 * s2)}" height="${f(1.4 * s2)}" fill="#fff4c8"/></g>` };
  };
  const doraO = { x: dx0, y: dy0, s: ds, lean: 1.5 + 2 * levanta * quem, P: [quem * 1.0 * levanta, -50 + bob], hands: { 1: hR, '-1': hL }, fecha: { 1: 1, '-1': 0.8 }, feet, seg: { '-1': flash }, fem: true, rabo: 2.5 * Math.sin(ciclo * Math.PI * 2) * (pausa ? 0 : 1) };
  const dSvg = dora(doraO);
  // lanterna: cone de luz
  const J = juntas(doraO), wl = [dx0 + J.W[-1][0] * ds, dy0 + J.W[-1][1] * ds];
  const fl = [wl[0] - 3, wl[1] - 14 * ds * 0.84];
  const cone = feixe(fl[0], fl[1], -Math.PI / 2 - 0.5, 70, 420, '#ffe8a8', 0.5, 'b4');
  // sombra no degrau
  mundo += cone + ell(dx0, dy0 + 6, 38, 7, '#02060a', 'opacity=".55" filter="url(#b2)"');
  // marcas de lama: pegadas e gotas nos degraus de baixo
  let lama = '';
  for (let i = 0; i < 6; i++) { const yy = 548 + i * 40 + ((p * 40) % 40) - 40; const xx = 190 + (i % 2) * 70 - ((i * 13) % 20); lama += ell(xx, yy, 11, 3.4, '#6b4a2a', 'opacity=".75"') + ell(xx + 2, yy - 1, 5, 1.6, '#8a6a42', 'opacity=".6"'); }
  mundo += `<g>${lama}</g>`;
  mundo += dSvg;
  // anel nas luvas (mão direita no corrimão) + prova das luvas
  const hp = [dx0 + J.W[1][0] * ds, dy0 + J.W[1][1] * ds];
  let extra = anel(hp[0], hp[1] + 4, 26, 26, easeOut(prog(t, 4.2, 4.9)), t, 1);
  const pA = ease(prog(t, 4.9, 5.5));
  if (pA > 0) {
    extra += `<g opacity="${f(pA)}" transform="translate(${f(lerp(70, 108, pA))} 440) rotate(-4)">${rect(-86, -70, 172, 150, '#000', 'opacity=".35" filter="url(#b8)" rx="12" transform="translate(5 7)"')}${rect(-86, -70, 172, 150, '#1b2733', 'rx="12" stroke="#e0b85a" stroke-width="2"')}${img('luvas', -90, -72, 180, 135)}</g>`;
    extra += anel(108, 440, 104, 88, easeOut(prog(t, 5.3, 6.0)), t, 1);
  }
  mundo += extra;
  mundo += poeira(t, 36, 3, '#cfe0ff', 0.4, 140, 600);
  s += `<g transform="${cam(225, 400, cz, 0, 0)}">${mundo}</g>`;
  s += titulo('22h45', 'A ESCADA DE SERVIÇO', t);
  return s;
};

// ======================= b2: RÁDIO DO FAROL (corte do farol: lanterna em cima, casa de máquinas embaixo) =======================
function lenteFresnel(cx, cy, t) {
  let s = '';
  s += `<defs>${lg('gLe', cx - 52, 0, cx + 52, 0, [[0, '#7a5a1c'], [0.3, '#f0d27a'], [0.55, '#c99b36'], [1, '#6a4c14']])}${rg('gNu', cx, cy, 60, [[0, '#ffffff', 1], [0.25, '#fff0b8', 0.95], [1, '#ffcf6a', 0]])}</defs>`;
  // pedestal de latão
  s += rect(cx - 34, cy + 72, 68, 16, 'url(#gLe)', 'rx="3"') + rect(cx - 22, cy + 56, 44, 18, '#8a6a22') ;
  // três camadas de anéis prismáticos (cilindro de vidro)
  s += rect(cx - 54, cy - 82, 108, 156, '#15283c', 'rx="8" opacity=".55"');
  for (let i = 0; i < 12; i++) {
    const y = cy - 80 + i * 13.2, w = 54 - Math.abs(i - 5.5) * 1.0;
    const tier = Math.abs(i - 5.5);
    s += path(`M${f(cx - w)} ${f(y)}Q${f(cx)} ${f(y + 8 + tier * 0.4)} ${f(cx + w)} ${f(y)}V${f(y + 8)}Q${f(cx)} ${f(y + 16 + tier * 0.4)} ${f(cx - w)} ${f(y + 8)}Z`, '#bfe2f4', `opacity="${f(0.22 + 0.04 * (i % 2))}" stroke="#e9f8ff" stroke-width=".7"`);
  }
  // lente central (olho de boi): anéis concêntricos
  for (const [r, c, a] of [[40, '#2a6a8a', 0.55], [33, '#7fc4e0', 0.5], [26, '#bfe8f6', 0.55], [19, '#e8f8ff', 0.7], [12, '#ffffff', 0.9]]) s += circ(cx, cy, r, c, `opacity="${a}" stroke="#f5fdff" stroke-width=".8"`);
  s += circ(cx, cy, 42, 'none', 'stroke="url(#gLe)" stroke-width="5"');
  s += circ(cx, cy, 6, '#fff') + glow(cx, cy, 90, '#ffe9a0', 0.8) + glow(cx, cy, 36, '#ffffff', 0.9);
  // armação de latão (barras verticais)
  for (const dx of [-54, -18, 18, 54]) s += rect(cx + dx - 2.6, cy - 86, 5.2, 168, 'url(#gLe)') ;
  s += rect(cx - 58, cy - 90, 116, 9, 'url(#gLe)', 'rx="3"') + rect(cx - 58, cy + 74, 116, 9, 'url(#gLe)', 'rx="3"');
  return s;
}
function mesaNav(x, y) {
  let s = '';
  s += rect(x, y, 190, 12, '#6b4424', 'rx="2"') + rect(x, y, 190, 3, '#a8733f') + rect(x + 6, y + 12, 8, 50, '#3a2412') + rect(x + 176, y + 12, 8, 50, '#3a2412') + rect(x + 6, y + 36, 178, 5, '#3a2412');
  // carta náutica
  s += `<g transform="rotate(-3 ${x + 130} ${y - 2})">${rect(x + 96, y - 6, 74, 9, '#efe3c1')}${line(x + 100, y - 3, x + 164, y - 1, '#8a7a5a', 0.8)}${circ(x + 150, y - 2, 3, 'none', 'stroke="#b3261e" stroke-width=".9"')}</g>`;
  // luminária de mesa
  s += line(x + 168, y, x + 172, y - 30, '#2a2420', 2.4) + poly([[x + 160, y - 30], [x + 186, y - 30], [x + 180, y - 40], [x + 166, y - 40]], '#3b6a4a') + glow(x + 173, y - 26, 48, '#ffd27a', 0.5);
  return s;
}
function receptor(x, y, t, on, knobA, chiado) {
  let s = rect(x, y, 112, 100, '#0b1316', 'rx="7"') + rect(x + 3, y + 3, 106, 94, '#3a4b4d', 'rx="5"') + rect(x + 3, y + 3, 106, 6, '#6f8587', 'opacity=".5"');
  // grelha do alto-falante
  s += rect(x + 10, y + 12, 62, 50, '#101a1c', 'rx="3"');
  for (let i = 0; i < 8; i++) s += rect(x + 14, y + 17 + i * 5.6, 54, 2.2, '#2a3c3e', 'rx="1"');
  // visor
  s += rect(x + 76, y + 12, 28, 20, '#06100c', 'rx="2"') + text(x + 90, y + 26, on ? '22:14' : '--:--', 10, on ? '#7dffb0' : '#294a38', 'text-anchor="middle" font-weight="700"', MONO);
  s += glow(x + 90, y + 22, 18, '#7dffb0', on ? 0.35 : 0);
  // botões
  s += circ(x + 90, y + 52, 3, on ? '#e84a4a' : '#321414');
  s += `<g transform="translate(${f(x + 92)} ${f(y + 74)}) rotate(${f(knobA)})">${circ(0, 0, 12.5, '#10181a')}${circ(0, 0, 10.5, '#8a959c')}${circ(0, 0, 10.5, 'none', 'stroke="#d5dde2" stroke-width=".8"')}${rect(-1.3, -10, 2.6, 8, '#1a2326', 'rx="1"')}</g>`;
  for (let i = 0; i < 9; i++) { const a = (-120 + i * 30) * Math.PI / 180; s += line(x + 92 + Math.sin(a) * 15, y + 74 - Math.cos(a) * 15, x + 92 + Math.sin(a) * 18, y + 74 - Math.cos(a) * 18, '#d5dde2', 1); }
  s += rect(x + 12, y + 70, 50, 20, '#10181a', 'rx="2"') + text(x + 37, y + 84, 'CAP 16', 9, '#7a9a9a', 'text-anchor="middle" letter-spacing="1.4"');
  // antena
  s += line(x + 100, y, x + 100, y - 18, '#9aa8ad', 2);
  return s;
}
SCENES.b2 = function (t) {
  let s = DEFS_COMUNS;
  const cz = lerp(1.0, 1.05, t / 7);
  let m = `<defs>${lg('gSk', 0, 0, 0, 160, [[0, '#050a18'], [1, '#13305a']])}${lg('gFd', 0, 600, 0, 800, [[0, '#101b28'], [1, '#05090f']])}</defs>` + rect(0, 0, 450, 800, '#050a12');
  m += rect(0, 0, 450, 165, 'url(#gSk)');
  for (let i = 0; i < 26; i++) m += circ(rnd(i * 2.3) * 450, rnd(i * 5.1) * 120, 0.7 + rnd(i) * 0.8, '#fff', `opacity="${f(0.3 + 0.5 * Math.pow(Math.sin(t * 1.2 + i), 2))}"`);
  m += glow(372, 140, 160, '#7fa6d8', 0.18);
  // moldura de pedra do farol (corte) e fundação
  m += rect(0, 140, 450, 470, '#0c1622');
  m += rect(0, 600, 450, 200, 'url(#gFd)');
  for (let r = 0; r < 6; r++) { const y = 606 + r * 30; m += line(0, y, 450, y, '#04080d', 1.6, 'opacity=".8"'); for (let x = (r % 2) * 40 - 10; x < 460; x += 80) m += line(x, y, x, y + 30, '#04080d', 1.4, 'opacity=".7"'); }
  m += rect(0, 598, 450, 6, '#2a3a4c') + rect(0, 598, 450, 2, '#6b82a0', 'opacity=".5"');
  // mar batendo na base
  for (let i = 0; i < 5; i++) m += `<path d="M0 ${740 + i * 12}q30 ${-6 + 4 * Math.sin(t * 1.6 + i)} 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#7fb8d8" stroke-opacity="${f(0.16 - i * 0.025)}" stroke-width="2"/>`;
  // ---- sala da lanterna (140..338)
  m += `<defs>${lg('gCeu', 0, 160, 0, 335, [[0, '#0a1630'], [0.62, '#1c3f6a'], [0.64, '#0c2a48'], [1, '#06162a']])}${lg('gCob', 0, 140, 0, 166, [[0, '#4f9a84'], [1, '#2a5a4c']])}</defs>`;
  m += rect(8, 160, 434, 178, 'url(#gCeu)');
  // lua e estrelas
  m += circ(372, 205, 15, '#fff6d8') + glow(372, 205, 70, '#cfe6ff', 0.55) + circ(366, 201, 15, 'none');
  for (let i = 0; i < 22; i++) m += circ(14 + rnd(i * 3) * 420, 166 + rnd(i * 7) * 96, 0.9 + rnd(i) * 0.7, '#fff', `opacity="${f(0.4 + 0.5 * Math.pow(Math.sin(t * 1.5 + i), 2))}"`);
  // mar e brilho da lua
  for (let i = 0; i < 7; i++) m += rect(340 + (i % 2) * 6, 266 + i * 8, 64 - i * 4, 1.6, '#fff1c4', `opacity="${f(0.35 - i * 0.04)}"`);
  // painéis de vidro e montantes de latão
  for (let i = 0; i <= 5; i++) m += rect(8 + i * 86.8 - 2.4, 160, 4.8, 178, 'url(#gLe)');
  m += rect(8, 160, 434, 7, 'url(#gLe)') + rect(8, 266, 434, 3.4, 'url(#gLe)', 'opacity=".9"');
  m += rect(0, 140, 450, 22, 'url(#gCob)') + path('M0 162L225 140L450 162', 'none', 'stroke="#d6b062" stroke-width="3"');
  for (let i = 0; i < 9; i++) m += line(i * 56, 162, 225 + (i - 4) * 8, 144, '#2a5a4c', 1.4, 'opacity=".8"');
  // reflexos diagonais no vidro
  m += `<g opacity=".08" fill="#dff1ff">${poly([[40, 168], [70, 168], [20, 330], [-10, 330]], '#dff1ff')}${poly([[250, 168], [262, 168], [212, 330], [200, 330]], '#dff1ff')}${poly([[390, 168], [412, 168], [362, 330], [340, 330]], '#dff1ff')}</g>`;
  // feixes da lanterna (giram devagar)
  const ba = 0.12 * Math.sin(t * 1.0);
  m += feixe(285, 245, -0.06 + ba, 34, 380, '#ffe7a0', 0.55, 'b8') + feixe(285, 245, Math.PI + 0.06 - ba, 34, 300, '#ffe7a0', 0.4, 'b8');
  m += lenteFresnel(285, 245, t);
  // piso de madeira da lanterna
  m += rect(8, 322, 434, 16, '#4a2e18') + rect(8, 322, 434, 3, '#b3834a') + line(8, 330, 442, 330, '#2a180c', 1);
  for (let x = 30; x < 440; x += 52) m += line(x, 322, x, 338, '#2a180c', 1);
  // Capitão (silhueta) atrás da mesa de navegação, falando no rádio
  const fala = ease(prog(t, 1.2, 1.6)) * (1 - ease(prog(t, 5.2, 5.6)));
  const cs = 1.52, cx0 = 170, cy0 = 336;
  const mic = kf(t, [[0, [-12, -62]], [1.0, [-12, -62]], [1.5, [-5, -80]], [5.2, [-5, -80]], [5.8, [-12, -62]]]);
  m += capitao({ x: cx0, y: cy0, s: cs, lean: 4, hands: { '-1': mic, 1: [14, -58] }, rim: '#8fb0d4' });
  m += mesaNav(22, 286);
  // microfone na mão: cordão até o rádio
  const mp = [cx0 + mic[0] * cs, cy0 + mic[1] * cs];
  m += `<path d="M${f(mp[0])} ${f(mp[1])}Q${f((mp[0] + 98) / 2)} ${f(mp[1] + 54)} 98 276" fill="none" stroke="#0b0f14" stroke-width="2"/>` + rect(mp[0] - 3, mp[1] - 5, 6, 10, '#0b0f14', 'rx="2"');
  // rádio do jogo (prova) sobre a mesa
  m += `<g transform="translate(98 280)">${img('radio', -62, -92, 124, 93)}</g>`;
  // balão de fala do Capitão
  if (fala > 0) m += balao(190, 194, 'FAROL BRANCO · 22h14', cx0 + 4, cy0 - 112 * cs * 0.78 + 10, fala, 12.5);
  // ondas de rádio saindo do rádio
  for (let i = 0; i < 3; i++) { const u = ((t * 0.9 - i * 0.33) % 1 + 1) % 1; if (t > 1.5 && t < 5.4) m += `<path d="M${f(98 - 8 - u * 30)} ${f(262)}a${f(20 + u * 30)} ${f(20 + u * 30)} 0 0 0 0 ${f(0.01)}" fill="none"/>` + `<circle cx="98" cy="268" r="${f(14 + u * 34)}" fill="none" stroke="#ffd27a" stroke-width="1.6" opacity="${f(0.7 * (1 - u))}"/>`; }
  // ---- laje de pedra entre os andares
  m += rect(0, 338, 450, 22, '#1a2430') + rect(0, 338, 450, 4, '#4a5a6c') + rect(0, 356, 450, 5, '#06090e');
  for (let x = 22; x < 450; x += 48) m += circ(x, 349, 2.1, '#8a99a8');
  // cabo que desce do rádio ao receptor
  const caboPts = 'M60 286 C 30 300 28 330 30 350 L30 392';
  m += `<path d="${caboPts}" fill="none" stroke="#06090d" stroke-width="5"/><path d="${caboPts}" fill="none" stroke="#c9a24a" stroke-width="1.6" stroke-dasharray="1 5" stroke-linecap="round"/>`;
  // pulsos dourados descendo pelo cabo
  if (t > 1.5 && t < 5.6) for (let i = 0; i < 4; i++) { const u = ((t * 0.55 - i * 0.25) % 1 + 1) % 1; const yy = lerp(290, 396, u); m += circ(30 - 2 * Math.sin(u * 3.14) * 0, yy, 3, '#ffe29a') + glow(30, yy, 12, '#ffd27a', 0.7); }
  // ---- casa de máquinas (360..600)
  m += `<defs>${lg('gLw', 0, 361, 0, 600, [[0, '#24424a'], [1, '#183036']])}</defs>`;
  m += rect(0, 361, 450, 240, 'url(#gLw)') + rect(0, 560, 450, 50, '#1f272e') + rect(0, 558, 450, 3, '#0a0e12');
  for (let x = -40; x < 500; x += 36) m += poly([[x, 575], [x + 18, 575], [x + 5, 585], [x - 13, 585]], '#c9a02e', 'opacity=".65"');
  for (let x = 0; x < 450; x += 75) m += line(x, 361, x, 558, '#0f2227', 2, 'opacity=".6"');
  m += rect(0, 372, 450, 9, '#9a3a2e') + rect(0, 372, 450, 2.4, '#fff', 'opacity=".22"') + rect(0, 386, 450, 8, '#c4982a') + rect(0, 386, 450, 2, '#fff', 'opacity=".22"');
  // gerador à direita
  m += rect(354, 470, 90, 90, '#262e35') + rect(346, 546, 104, 12, '#171c21') + rect(358, 410, 84, 92, 'url(#gCil)', 'rx="10"') ;
  for (let i = 0; i < 7; i++) m += rect(364 + i * 11.6, 414, 2.8, 84, '#3a2a0c', 'opacity=".55"');
  m += rect(370, 438, 54, 18, '#161b20', 'rx="2"') + text(397, 450, 'GERADOR', 7.6, '#d9c27a', 'text-anchor="middle" letter-spacing="1.4" font-weight="700"');
  // relógio na parede (22h14)
  m += relogio(318, 440, 28, 10, 14, 0);
  // lâmpada pendurada
  m += line(250, 394, 250, 424, '#0b1014', 2) + ell(250, 434, 11, 13, '#ffe9a8') + ell(250, 434, 11, 13, 'none', 'stroke="#10161a" stroke-width="2"') + glow(250, 436, 150, '#ffc766', 0.4) + glow(250, 436, 40, '#fff1c2', 0.7);
  // receptor de rádio (parede, à esquerda)
  const knobA = kf(t, [[0, 0], [2.9, 0], [3.7, 70], [7, 70]]);
  const on = t > 1.7;
  const chiaT = t > 1.6 && t < 3.7;
  m += receptor(18, 418, t, on, knobA, chiaT);
  // chiado: ondas saindo do alto-falante
  if (on) {
    for (let i = 0; i < 3; i++) { const u = ((t * 1.1 - i * 0.33) % 1 + 1) % 1; m += `<path d="M${f(86 + u * 26)} ${f(448 - 8 - u * 8)}q${f(5 + u * 4)} ${f(8 + u * 8)} 0 ${f(16 + u * 16)}" fill="none" stroke="#ffd27a" stroke-width="2" opacity="${f(0.8 * (1 - u))}" stroke-linecap="round"/>`; }
    if (chiaT) { let z = 'M22 400'; for (let i = 0; i < 18; i++) z += `L${22 + i * 6} ${f(400 + (rnd(Math.floor(t * 18) * 5 + i) - 0.5) * 12)}`; m += `<path d="${z}" fill="none" stroke="#7dffb0" stroke-width="1.2" opacity=".75"/>`; }
  }
  // Dora
  const ds = 1.95, dx0 = 160, dy0 = 582;
  const kn = femMaoInv([(110 - dx0) / ds, (492 - dy0) / ds]);            // botão do receptor
  const hL = kf(t, [[0, [-12.5, -42]], [2.2, [-12.5, -42]], [2.9, [kn[0] + 3, kn[1] - 3]], [3.1, kn], [3.7, [kn[0] - 1, kn[1] + 1]], [4.4, [kn[0] + 4, kn[1] - 6]], [5.4, [kn[0] + 4, kn[1] - 6]], [6.2, [-12, -50]]]);
  const doraO = { x: dx0, y: dy0, s: ds, lean: 2, P: [0.6 * Math.sin(t * 0.8), -50 + Math.sin(t * 2.4) * 0.2], hands: { '-1': hL, 1: [12, -42] }, fecha: { '-1': 0.5, 1: 0.35 }, fem: true, rabo: 1.8 * Math.sin(t * 2.6) };
  m += ell(dx0, dy0 + 3, 32, 6, '#02060a', 'opacity=".6" filter="url(#b2)"') + dora(doraO);
  // anel dourado no rádio
  const a0 = easeOut(prog(t, 3.9, 4.6));
  m += anel(98, 252, 58, 54, a0, t, 1);
  s += `<g transform="${cam(225, 380, cz, 0, 0)}">${m}${poeira(t, 28, 17, '#ffe9b8', 0.4, 150, 560)}</g>`;
  s += titulo('22h14', 'O RÁDIO DO FAROL', t);
  return s;
};
