// Biblioteca de desenho (SVG) dos vídeos do caso 02 (e5, A Noite do Farol Branco), segunda rodada.
// Tudo é código: formas, luz e gradiente em SVG, rasterizado pelo Chromium (Playwright) em 900x1600 e reduzido
// para 450x800 no post.py (supersampling 2x). Retratos e provas vêm do jogo (img/*.png), nunca redesenhados.
// Coordenadas lógicas: 450 x 800. Terço de baixo (y > 600) fica livre de texto (legenda do jogo).
const W = 450, H = 800;
const f = n => Math.round(n * 100) / 100;
const clamp = (u, a = 0, b = 1) => Math.max(a, Math.min(b, u));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const easeOut = u => { u = clamp(u); return 1 - (1 - u) * (1 - u); };
const lerp = (a, b, u) => a + (b - a) * u;
const kf = (t, pts) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [t0, v0] = pts[i], [t1, v1] = pts[i + 1];
    if (t <= t1) {
      const u = ease(prog(t, t0, t1));
      return Array.isArray(v0) ? v0.map((a, k) => lerp(a, v1[k], u)) : lerp(v0, v1, u);
    }
  }
  return pts[pts.length - 1][1];
};
// ruído determinístico
const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const AMBAR = '#eaa73c', OURO = '#e0b85a', LUZ = '#ffd696';
const SERIF = "'DejaVu Serif',serif", SANS = "'DejaVu Sans',sans-serif", MONO = "'Liberation Mono','DejaVu Sans Mono',monospace";

// ---------- primitivas ----------
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" ${extra}/>`;
const circ = (x, y, r, fill, extra = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${extra}/>`;
const ell = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${extra}/>`;
const line = (x0, y0, x1, y1, stroke, w = 1, extra = '') => `<line x1="${f(x0)}" y1="${f(y0)}" x2="${f(x1)}" y2="${f(y1)}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
const poly = (pts, fill, extra = '') => `<polygon points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="${fill}" ${extra}/>`;
const path = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const text = (x, y, s, size, fill, extra = '', fam = SANS) => `<text x="${f(x)}" y="${f(y)}" font-size="${size}" fill="${fill}" font-family="${fam}" ${extra}>${s}</text>`;
const grp = (inner, tr = '', extra = '') => `<g ${tr ? `transform="${tr}"` : ''} ${extra}>${inner}</g>`;
const lg = (id, x0, y0, x1, y1, stops) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" ${s[2] !== undefined ? `stop-opacity="${s[2]}"` : ''}/>`).join('')}</linearGradient>`;
const rg = (id, cx, cy, r, stops) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" ${s[2] !== undefined ? `stop-opacity="${s[2]}"` : ''}/>`).join('')}</radialGradient>`;
// mancha de luz (halo) que mistura por "screen"
let _hid = 0;
const glow = (x, y, r, cor, a = 1, extra = '') => {
  const id = 'gw' + (_hid++);
  return `<defs>${rg(id, x, y, r, [[0, cor, a], [0.35, cor, a * 0.45], [1, cor, 0]])}</defs><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="url(#${id})" style="mix-blend-mode:screen" ${extra}/>`;
};
const glowE = (x, y, rx, ry, cor, a = 1) => {
  const id = 'gw' + (_hid++);
  return `<defs><radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${cor}" stop-opacity="${a}"/><stop offset="0.4" stop-color="${cor}" stop-opacity="${a * 0.4}"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
};
const cap = (p0, r0, p1, r1) => { // cápsula entre dois círculos (caminho)
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1e-6;
  const nx = -dy / L, ny = dx / L;
  const a = [p0[0] + nx * r0, p0[1] + ny * r0], b = [p1[0] + nx * r1, p1[1] + ny * r1];
  const c = [p1[0] - nx * r1, p1[1] - ny * r1], d = [p0[0] - nx * r0, p0[1] - ny * r0];
  return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}A${f(r1)} ${f(r1)} 0 0 0 ${f(c[0])} ${f(c[1])}L${f(d[0])} ${f(d[1])}A${f(r0)} ${f(r0)} 0 0 0 ${f(a[0])} ${f(a[1])}Z`;
};
const img = (nome, x, y, w, h, extra = '') => `<image href="img/${nome}.png" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" ${extra}/>`;
const use = (id, x, y, w, h, extra = '') => img(id.replace(/^im_/, ''), x, y, w, h, extra);

// ---------- título (hora + subtítulo), como nos premium e2/e3 ----------
function titulo(hora, sub, t, t0 = 0.15, extraY = 0) {
  const a = ease(prog(t, t0, t0 + 0.95));
  if (a <= 0) return '';
  const dy = (1 - a) * -8;
  return `<g opacity="${f(a)}" transform="translate(0 ${f(dy + extraY)})">
    <rect x="0" y="0" width="450" height="150" fill="url(#scrim)"/>
    <text x="225" y="85" text-anchor="middle" font-size="58" font-weight="700" fill="#ece2c4" font-family="${SERIF}" style="paint-order:stroke" stroke="#000" stroke-opacity=".35" stroke-width="3">${hora}</text>
    <text x="225" y="122" text-anchor="middle" font-size="15" fill="#c2ab78" font-family="${SERIF}" letter-spacing="5.2">${sub}</text></g>`;
}
// ---------- anel dourado (destaque do objeto-chave) ----------
function anel(cx, cy, rx, ry, p, t = 0, a = 1) {
  if (p <= 0 || a <= 0) return '';
  const rr = Math.sqrt((rx * rx + ry * ry) / 2), per = 2 * Math.PI * rr * 1.02;
  const pul = p >= 1 ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
  const dash = `stroke-dasharray="${f(per * p)} ${f(per)}" transform="rotate(-90 ${f(cx)} ${f(cy)})"`;
  return `<g opacity="${f(a)}">
    <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx + 3)}" ry="${f(ry + 3)}" fill="none" stroke="${AMBAR}" stroke-width="9" opacity="${f(0.18 + 0.12 * pul)}" ${dash} filter="url(#b4)"/>
    <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="#f7c75f" stroke-width="3.2" stroke-linecap="round" ${dash}/>
    <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="#fff3c9" stroke-width="1" opacity=".55" ${dash}/></g>`;
}
// balão de fala (cartão creme com rabinho)
function balao(x, y, s, tx, ty, a = 1, fs = 13) {
  const w = s.length * fs * 0.62 + 20, h = fs + 14;
  const x0 = x - w / 2, y0 = y - h / 2;
  const tl = Math.max(x0 + 10, Math.min(x0 + w - 10, tx));
  return `<g opacity="${f(a)}"><path d="M${f(x0 + 6)} ${f(y0)}H${f(x0 + w - 6)}Q${f(x0 + w)} ${f(y0)} ${f(x0 + w)} ${f(y0 + 6)}V${f(y0 + h - 6)}Q${f(x0 + w)} ${f(y0 + h)} ${f(x0 + w - 6)} ${f(y0 + h)}H${f(tl + 7)}L${f(tx)} ${f(ty)}L${f(tl - 7)} ${f(y0 + h)}H${f(x0 + 6)}Q${f(x0)} ${f(y0 + h)} ${f(x0)} ${f(y0 + h - 6)}V${f(y0 + 6)}Q${f(x0)} ${f(y0)} ${f(x0 + 6)} ${f(y0)}Z" fill="#f4ecd2" stroke="#1d1a14" stroke-width="1.2"/>
  <text x="${f(x)}" y="${f(y + fs * 0.35)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#1d1a14" font-family="${SANS}">${s}</text></g>`;
}
// poeira flutuante (partículas quentes)
function poeira(t, n, seed, cor = '#ffe9b8', a = 0.5, y0 = 0, y1 = 700) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const r0 = rnd(seed + i * 3.1), r1 = rnd(seed + i * 5.7), r2 = rnd(seed + i * 7.3), r3 = rnd(seed + i * 11.9);
    const x = (r0 * 450 + (r2 - 0.5) * 6 * t + 450) % 450;
    const y = y0 + (((r1 * (y1 - y0)) - (2 + r3 * 5) * t) % (y1 - y0) + (y1 - y0)) % (y1 - y0);
    const rr = 0.7 + r3 * 1.4, al = a * (0.35 + 0.65 * Math.pow(Math.sin(r2 * 6.28 + t * 1.3), 2));
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${cor}" opacity="${f(al)}"/>`;
  }
  return `<g style="mix-blend-mode:screen">${s}</g>`;
}
// ---------- feixe de luz (triângulo suave) ----------
let _fid = 0;
function feixe(ax, ay, ang, larg, comp, cor, a, blur = 'b8') {
  const id = 'fx' + (_fid++);
  const dx = Math.cos(ang), dy = Math.sin(ang), nx = -dy, ny = dx;
  const b0 = [ax + dx * comp - nx * larg, ay + dy * comp - ny * larg], b1 = [ax + dx * comp + nx * larg, ay + dy * comp + ny * larg];
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f(ax)}" y1="${f(ay)}" x2="${f(ax + dx * comp)}" y2="${f(ay + dy * comp)}"><stop offset="0" stop-color="${cor}" stop-opacity="${a}"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></linearGradient></defs>
  <polygon points="${f(ax)},${f(ay)} ${f(b0[0])},${f(b0[1])} ${f(b1[0])},${f(b1[1])}" fill="url(#${id})" style="mix-blend-mode:screen" filter="url(#${blur})"/>`;
}

// ---------- figura humana (esqueleto de 2 ossos, unidades: altura ~98 = pés em 0, topo da cabeça em -98) ----------
const rot2 = (p, a) => { const r = a * Math.PI / 180; return [p[0] * Math.cos(r) - p[1] * Math.sin(r), p[0] * Math.sin(r) + p[1] * Math.cos(r)]; };
function ik2(S, T, l1, l2, lado) {
  const dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy) || 1e-6;
  const dok = Math.min(Math.max(d, 1e-3), (l1 + l2) * 0.9995), ux = dx / d, uy = dy / d;
  const a = Math.acos(clamp((l1 * l1 + dok * dok - l2 * l2) / (2 * l1 * dok), -1, 1)), base = Math.atan2(uy, ux);
  const cs = [1, -1].map(s => [S[0] + l1 * Math.cos(base + s * a), S[1] + l1 * Math.sin(base + s * a)]);
  const E = cs.reduce((m, e) => (lado * (e[0] - S[0]) > lado * (m[0] - S[0]) ? e : m));
  return [E, [S[0] + ux * dok, S[1] + uy * dok]];
}
// calcula as juntas em unidades (pés = 0,0). o.fem = true: proporções femininas (só Dora); o capitão usa as medidas originais.
const MEDIDAS = { masc: { ombro: 9.0, ombroY: 2.2, braco: [17, 15], maoX: 3, maoY: 28.5, quad: 4.8, coxa: [24.5, 22.5], pe: 5.2 },
  // fem (segunda rodada): ~6 cabeças (cabeça do retrato = 14,3 un), pernas ~42,5% da altura (terceira rodada: pernas encurtadas, tronco e cabeça iguais), braço curto (dedos até o meio-alto da coxa)
  fem: { ombro: 6.0, ombroY: 2.4, braco: [15.2, 13.6], maoX: 2.4, maoY: 26.2, quad: 4.0, coxa: [17.7, 16.2], pe: 4.0, N: 29, P0: -36.5 } };
// Cenas escritas na escala antiga (P = -50, ombro em -79,6): converte alvos de mãos e pés para o corpo mais baixo
const _FEM_A = 0.851, _FEM_SH0 = -79.6, _FEM_SH1 = -63.1;
const femMao = p => [p[0] * 0.9, _FEM_SH1 + _FEM_A * (p[1] - _FEM_SH0)];
// inverso de femMao: alvo em coordenadas do mundo -> escala antiga (para contatos exatos com botões e objetos)
const femMaoInv = p => [p[0] / 0.9, _FEM_SH0 + (p[1] - _FEM_SH1) / _FEM_A];
const femPe = p => [p[0] * 0.9, (p[1] + 2.4) * 0.85 - 2.4];
function juntas(o) {
  const M = o.fem ? MEDIDAS.fem : MEDIDAS.masc;
  const P = o.fem ? (o.P ? [o.P[0] * 0.9, o.P[1] + 50 + M.P0] : [0, M.P0]) : (o.P || [0, -50]), L = o.lean || 0;
  const n0 = rot2([0, o.fem ? -M.N : -32], L), N = [P[0] + n0[0], P[1] + n0[1]];
  const hh = rot2([0, -9.6], L), Hc = [N[0] + hh[0], N[1] + hh[1]];
  const S = {}, E = {}, Wr = {}, HJ = {}, K = {}, A = {};
  for (const side of [-1, 1]) {
    const off = rot2([side * M.ombro, M.ombroY], L);
    S[side] = [N[0] + off[0], N[1] + off[1]];
    const alvo = (o.hands && o.hands[side] && (o.fem ? femMao(o.hands[side]) : o.hands[side])) || [S[side][0] + side * M.maoX, S[side][1] + M.maoY];
    [E[side], Wr[side]] = ik2(S[side], alvo, M.braco[0], M.braco[1], side);
    HJ[side] = [P[0] + side * M.quad, P[1] + 2];
    const pe = (o.feet && o.feet[side] && (o.fem ? femPe(o.feet[side]) : o.feet[side])) || [side * M.pe, -2.4];
    [K[side], A[side]] = ik2(HJ[side], pe, M.coxa[0], M.coxa[1], side);
  }
  return { P, N, Hc, S, E, W: Wr, HJ, K, A };
}
const _MAO = '#ee7b1d', _MAO2 = '#b9540f', _MAO3 = '#ffa24a';
// luva laranja: punho + palma + dedos + polegar. d = direção do antebraço (vetor unitário), fecha 0 (aberta) a 1 (punho)
function luva(Wp, d, s, side, fecha = 0.4) {
  const ang = Math.atan2(d[1], d[0]) * 180 / Math.PI - 90; // 0 = mão apontando para baixo
  const u = s; // unidade em px
  const palma = `<rect x="${f(-2.6 * u)}" y="${f(0.2 * u)}" width="${f(5.2 * u)}" height="${f(4.4 * u)}" rx="${f(1.6 * u)}"/>`;
  let dedos = '';
  const fl = lerp(4.4, 2.9, fecha);
  if (fecha > 0.9) {
    for (let i = 0; i < 4; i++) dedos += `<rect x="${f(-2.9 * u)}" y="${f((1.3 + i * 1.12) * u)}" width="${f(5.8 * u)}" height="${f(1.2 * u)}" rx="${f(0.6 * u)}"/>`;
  } else
  for (let i = 0; i < 4; i++) {
    const x = (-1.95 + i * 1.3) * u, l = fl - (i === 0 || i === 3 ? 0.4 : 0) + (i === 1 || i === 2 ? 0.3 : 0);
    dedos += `<rect x="${f(x - 0.62 * u)}" y="${f(3.4 * u)}" width="${f(1.24 * u)}" height="${f(l * u)}" rx="${f(0.62 * u)}"/>`;
  }
  const pol = `<rect x="${f(-0.65 * u)}" y="${f(0.1 * u)}" width="${f(1.3 * u)}" height="${f(3.6 * u)}" rx="${f(0.65 * u)}" transform="translate(${f(-side * 2.5 * u)} ${f(1.4 * u)}) rotate(${f(side * lerp(34, 55, fecha))} 0 0)"/>`;
  const cuff = `<rect x="${f(-2.7 * u)}" y="${f(-1.8 * u)}" width="${f(5.4 * u)}" height="${f(2.3 * u)}" rx="${f(0.8 * u)}" fill="#a9460c"/>`;
  const lin = `<path d="M${f(-1.3 * u)} ${f(3.6 * u)}V${f((3.4 + fl - 0.4) * u)}M${f(0)} ${f(3.6 * u)}V${f((3.4 + fl) * u)}M${f(1.3 * u)} ${f(3.6 * u)}V${f((3.4 + fl - 0.4) * u)}" stroke="${_MAO2}" stroke-width="${f(0.22 * u)}" fill="none" opacity=".8"/>`;
  return `<g transform="translate(${f(Wp[0])} ${f(Wp[1])}) rotate(${f(ang)})"><g fill="${_MAO}" stroke="${_MAO2}" stroke-width="${f(0.28 * u)}" stroke-linejoin="round">${pol}${dedos}${palma}</g>${lin}${cuff}<rect x="${f(-2.2 * u)}" y="${f(0.5 * u)}" width="${f(1.0 * u)}" height="${f(3.2 * u)}" rx="${f(0.5 * u)}" fill="${_MAO3}" opacity=".45"/></g>`;
}
const _ROUPA = '#8fb9cf', _ROUPA2 = '#6f98b0', _ROUPA3 = '#a9cfe2', _BOTA = '#2a1d16';
// Dora (culpada): corpo feminino adulto (o.fem = true nas cenas). Cabeça = busto do jogo (retrato av('dora')) sem o rabo
// e sem os ombros (img/dora_cabeca_600.png), com 6% a mais; rabo de cavalo em img/dora_rabo_600.png, girando de leve;
// macacão azul-claro ajustado, cinto na cintura, mangas arregaçadas, luvas laranja menores, botas.
// o: x,y (pés, px), s (px por unidade), lean, P, hands{-1,1}, feet{-1,1}, fecha{-1,1}, seg(side)->svg (objeto na mão),
// rabo (graus extras de balanço), contorno (true: contorno de luz fino, para cenas escuras)
const _PELE = '#b98660', _PELE2 = '#9c6d4c', _CINTO = '#4b3a2a';
function dora(o) {
  const s = o.s, J = juntas(Object.assign({}, o, { fem: true })), px = p => [o.x + p[0] * s, o.y + p[1] * s];
  const P = J.P, L = o.lean || 0;
  const KY = 0.9;  // tronco mais curto (29 un do quadril ao pescoço)
  const pt = p => { const q = rot2([p[0], p[1] * KY], L); return px([P[0] + q[0], P[1] + q[1]]); };
  let corpo = '';
  // pernas (macacão, coxa e canela finas) e botas
  for (const side of [-1, 1]) {
    const hj = px(J.HJ[side]), k = px(J.K[side]), a = px(J.A[side]);
    corpo += `<path d="${cap(hj, 3.5 * s, k, 2.4 * s)}" fill="${_ROUPA2}" stroke="#4d6e84" stroke-width="${f(0.4 * s)}" stroke-linejoin="round"/>`;
    corpo += `<path d="${cap(k, 2.4 * s, a, 1.7 * s)}" fill="${_ROUPA2}" stroke="#4d6e84" stroke-width="${f(0.4 * s)}" stroke-linejoin="round"/>`;
    corpo += ell(k[0], k[1], 2.2 * s, 1.5 * s, '#7ea6bd', 'opacity=".8"');
    const bx = a[0] + side * 0.5 * s, by = a[1] + 0.7 * s;
    corpo += `<path d="M${f(bx - 1.8 * s)} ${f(by - 2.6 * s)}L${f(bx + 1.8 * s)} ${f(by - 2.6 * s)}L${f(bx + 2.1 * s)} ${f(by + 0.2 * s)}Q${f(bx + side * 4.0 * s)} ${f(by + 0.5 * s)} ${f(bx + side * 4.0 * s)} ${f(by + 1.5 * s)}L${f(bx - 2.0 * s)} ${f(by + 1.5 * s)}Z" fill="${_BOTA}" stroke="#120b08" stroke-width="${f(0.3 * s)}"/>`;
  }
  // tronco feminino: quadril largo, cintura marcada, ombros mais estreitos que o quadril
  const torso = [[-6.8, 4.8], [6.8, 4.8], [8.5, -1], [7.6, -6], [5.5, -13.5], [6.9, -19], [7.2, -23], [6.4, -27.5], [4.8, -30.4], [3.4, -31.6], [-3.4, -31.6], [-4.8, -30.4], [-6.4, -27.5], [-7.2, -23], [-6.9, -19], [-5.5, -13.5], [-7.6, -6], [-8.5, -1]].map(pt);
  corpo += `<polygon points="${torso.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="${_ROUPA}" stroke="#4d6e84" stroke-width="${f(0.4 * s)}" stroke-linejoin="round"/>`;
  // cinto na cintura, fivela e zíper
  corpo += poly([[-6.0, -15.2], [6.0, -15.2], [5.8, -12.4], [-5.8, -12.4]].map(pt), _CINTO, 'stroke="#2a1e14" stroke-width="0.6"');
  const fiv = pt([0, -13.8]);
  corpo += rect(fiv[0] - 1.0 * s, fiv[1] - 0.9 * s, 2.0 * s, 1.8 * s, '#c9a24a', 'rx="0.5"');
  corpo += line(...pt([0, -2]), ...pt([0, -29]), '#5d7f95', 0.6);
  for (const side of [-1, 1]) {
    const bb = pt([side * 4.4, -7.5]);
    corpo += rect(bb[0] - 1.9 * s, bb[1] - 1.8 * s, 3.8 * s, 4.0 * s, 'none', 'stroke="#5d7f95" stroke-width="0.6" rx="0.7" transform="rotate(' + f(L) + ' ' + f(bb[0]) + ' ' + f(bb[1]) + ')"');
  }
  // cordão (em V a partir do pescoço) e crachá
  corpo += line(...pt([-2.4, -31.2]), ...pt([0, -24.2]), '#c0392b', 0.9 * s) + line(...pt([2.4, -31.2]), ...pt([0, -24.2]), '#c0392b', 0.9 * s);
  const cr = pt([0, -23.2]);
  corpo += `<rect x="${f(cr[0] - 1.3 * s)}" y="${f(cr[1] - 0.2 * s)}" width="${f(2.6 * s)}" height="${f(3.4 * s)}" rx="0.5" fill="#f3efe6" stroke="#8a8f96" stroke-width="${f(0.3 * s)}" transform="rotate(${f(L)} ${f(cr[0])} ${f(cr[1])})"/>`;
  // cabeça: busto do jogo sem o rabo e sem os ombros, 6% maior; o rabo atrás, com balanço
  const bw = 24.5 * s * 1.06, N = px(J.N);
  const topo = [N[0] - bw / 2, N[1] - 0.77 * bw];
  const pivo = [topo[0] + bw * 380 / 600, topo[1] + bw * 200 / 600];
  const balanco = -0.5 * L + (o.rabo || 0);
  const cabeca = `<g transform="rotate(${f(L * 0.8)} ${f(N[0])} ${f(N[1])})">`
    + `<g transform="rotate(${f(balanco)} ${f(pivo[0])} ${f(pivo[1])})">${use('im_dora_rabo_600', topo[0], topo[1], bw, bw)}</g>`
    + `${use('im_dora_cabeca_600', topo[0], topo[1], bw, bw)}</g>`;
  // braços: manga do macacão até o meio do antebraço (dobrada), depois a pele; luvas laranja menores
  let bracos = '';
  for (const side of [-1, 1]) {
    const S0 = px(J.S[side]), E0 = px(J.E[side]), W0 = px(J.W[side]);
    const C0 = [E0[0] + (W0[0] - E0[0]) * 0.5, E0[1] + (W0[1] - E0[1]) * 0.5];
    bracos += `<path d="${cap(S0, 2.2 * s, E0, 2.0 * s)}" fill="${_ROUPA}" stroke="#4d6e84" stroke-width="${f(0.4 * s)}" stroke-linejoin="round"/>`;
    bracos += circ(S0[0], S0[1], 2.1 * s, _ROUPA);
    bracos += `<path d="${cap(E0, 2.0 * s, C0, 1.9 * s)}" fill="${_ROUPA}" stroke="#4d6e84" stroke-width="${f(0.4 * s)}" stroke-linejoin="round"/>`;
    bracos += ell(E0[0], E0[1], 2.0 * s, 1.6 * s, '#7ea6bd', 'opacity=".5"');
    bracos += `<path d="${cap(C0, 1.9 * s, W0, 1.4 * s)}" fill="${_PELE}" stroke="${_PELE2}" stroke-width="${f(0.3 * s)}" stroke-linejoin="round"/>`;
    { const ax = W0[0] - E0[0], ay = W0[1] - E0[1], al = Math.hypot(ax, ay) || 1, nx = -ay / al, ny = ax / al; // dobra da manga (perpendicular ao antebraço)
      bracos += line(C0[0] + nx * 1.9 * s, C0[1] + ny * 1.9 * s, C0[0] - nx * 1.9 * s, C0[1] - ny * 1.9 * s, '#4d6e84', 0.4 * s); }
    const dx = W0[0] - E0[0], dy = W0[1] - E0[1], d = Math.hypot(dx, dy) || 1, u = [dx / d, dy / d];
    const hold = o.seg && o.seg[side] ? o.seg[side](W0, u, s) : '';
    bracos += hold && hold.antes ? hold.antes : '';
    bracos += luva(W0, u, s * 0.68, side, (o.fecha && o.fecha[side]) !== undefined ? o.fecha[side] : 0.35);
    bracos += hold && hold.depois ? hold.depois : '';
  }
  const figura = corpo + cabeca + bracos;
  if (!o.contorno) return figura;
  // contorno de luz fino (cenas escuras): dilatação da silhueta em azul-claro, atrás da figura
  return `<defs><filter id="rimDora" x="-30%" y="-20%" width="160%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="0.8" result="g"/><feFlood flood-color="#cfe9ff" flood-opacity=".9"/><feComposite in2="g" operator="in" result="r"/><feMerge><feMergeNode in="r"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#rimDora)">${figura}</g>`;
}
// Capitão: só silhueta (casaco longo, quepe), sem rosto. rim: contorno de luz
function capitao(o) {
  const s = o.s, J = juntas(o), px = p => [o.x + p[0] * s, o.y + p[1] * s];
  let sh = '';
  const L = o.lean || 0, P = J.P;
  for (const side of [-1, 1]) {
    const hj = px(J.HJ[side]), k = px(J.K[side]), a = px(J.A[side]);
    sh += `<path d="${cap(hj, 4.4 * s, k, 3.2 * s)}"/><path d="${cap(k, 3.2 * s, a, 2.4 * s)}"/>`;
    sh += `<path d="M${f(a[0] - 3 * s)} ${f(a[1] - 3 * s)}L${f(a[0] + 3 * s)} ${f(a[1] - 3 * s)}L${f(a[0] + 3.3 * s)} ${f(a[1] + 0.6 * s)}Q${f(a[0] + side * 6 * s)} ${f(a[1] + 0.8 * s)} ${f(a[0] + side * 6 * s)} ${f(a[1] + 2.2 * s)}L${f(a[0] - 3.3 * s)} ${f(a[1] + 2.2 * s)}Z"/>`;
  }
  const coat = [[-8.2, 22], [8.2, 22], [8.8, 4], [7.4, -8], [7.2, -16], [8.6, -22], [10.6, -27], [10.6, -31.6], [-10.6, -31.6], [-10.6, -27], [-8.6, -22], [-7.2, -16], [-7.4, -8], [-8.8, 4]].map(p => { const r = rot2(p, L); return px([P[0] + r[0], P[1] + r[1]]); });
  sh += `<polygon points="${coat.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>`;
  for (const side of [-1, 1]) {
    const S0 = px(J.S[side]), E0 = px(J.E[side]), W0 = px(J.W[side]);
    sh += `<path d="${cap(S0, 3.6 * s, E0, 3.0 * s)}"/><path d="${cap(E0, 3.0 * s, W0, 2.4 * s)}"/>${circ(W0[0], W0[1], 2.6 * s, 'currentColor')}`;
  }
  const N = px(J.N), Hc = px(J.Hc);
  sh += `<path d="${cap(N, 2.8 * s, [N[0] + (Hc[0] - N[0]) * 0.6, N[1] + (Hc[1] - N[1]) * 0.6], 2.6 * s)}"/>`;
  sh += `<ellipse cx="${f(Hc[0])}" cy="${f(Hc[1])}" rx="${f(5.6 * s)}" ry="${f(6.7 * s)}"/>`;
  // quepe: copa e aba
  const cx = Hc[0], cy = Hc[1] - 5.4 * s;
  sh += `<path d="M${f(cx - 6.2 * s)} ${f(cy + 1.2 * s)}Q${f(cx - 6 * s)} ${f(cy - 5.6 * s)} ${f(cx)} ${f(cy - 5.8 * s)}Q${f(cx + 6 * s)} ${f(cy - 5.6 * s)} ${f(cx + 6.2 * s)} ${f(cy + 1.2 * s)}Z"/><rect x="${f(cx - 7.4 * s)}" y="${f(cy + 0.4 * s)}" width="${f(14.8 * s)}" height="${f(1.8 * s)}" rx="${f(0.8 * s)}"/>`;
  const rim = o.rim || '#7ea0c4', dark = o.dark || '#0a1018';
  return `<g fill="${rim}" stroke="${rim}" stroke-width="${f(0.9 * s)}" stroke-linejoin="round" color="${rim}" opacity=".9" filter="url(#b1)">${sh}</g><g fill="${dark}" stroke="${dark}" stroke-width="0.4" color="${dark}">${sh}</g>
  <path d="M${f(cx - 6.2 * s)} ${f(cy - 1.2 * s)}H${f(cx + 6.2 * s)}" stroke="#c9a24a" stroke-width="${f(0.7 * s)}" opacity=".85"/>${circ(cx, cy - 2.6 * s, 0.9 * s, '#c9a24a')}`;
}
// chave inglesa grande (steel), origem na mão, orientada por ang (graus; 0 = para baixo)
function chaveInglesa(Wp, ang, s, a = 1) {
  const u = s;
  return `<g transform="translate(${f(Wp[0])} ${f(Wp[1])}) rotate(${f(ang)})" opacity="${a}">
  <rect x="${f(-1.3 * u)}" y="${f(-6 * u)}" width="${f(2.6 * u)}" height="${f(30 * u)}" rx="${f(1.1 * u)}" fill="url(#gAco)" stroke="#2b323c" stroke-width="${f(0.3 * u)}"/>
  <path d="M${f(-3.6 * u)} ${f(24 * u)}h${f(7.2 * u)}v${f(4.6 * u)}a${f(3.6 * u)} ${f(3.6 * u)} 0 0 1 ${f(-7.2 * u)} 0z" fill="url(#gAco)" stroke="#2b323c" stroke-width="${f(0.3 * u)}"/>
  <rect x="${f(-1.6 * u)}" y="${f(24 * u)}" width="${f(3.2 * u)}" height="${f(3.8 * u)}" fill="#161a20"/>
  <rect x="${f(-0.55 * u)}" y="${f(-5 * u)}" width="${f(0.9 * u)}" height="${f(27 * u)}" fill="#e9eef5" opacity=".55"/></g>`;
}

// ---------- capa de cena: câmera ----------
function cam(cx, cy, zoom, dx = 0, dy = 0) {
  // zoom em torno de (cx,cy)
  return `translate(${f(cx + dx)} ${f(cy + dy)}) scale(${f(zoom)}) translate(${f(-cx)} ${f(-cy)})`;
}
