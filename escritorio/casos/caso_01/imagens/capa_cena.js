// A Bike da Garagem (caso_01, teste do escritório).
// Uma função de cena: cena(W, H) devolve o SVG inteiro. Capa (600x900), miniatura (960x540)
// e cartão (1152x375) são o mesmo desenho reenquadrado pelo layout de cada tamanho.
// Sem texto na imagem. Terço de baixo escuro e vazio. Sem revelar o culpado (nenhum rosto, nenhum nome).
// Uso: node capa_cena.js   (gera capa.png, mini.png e cartao.png nesta pasta)

const fs = require('fs');
const path = require('path');

// Paleta própria do caso: petróleo do subsolo, amarelo de faixa de vaga, luz fria de tubo,
// aço do cadeado, azul da fibra e vermelho da placa de saída. Sem laranja-âmbar do jogo.
const C = {
  ceuA: '#050b0d', ceuB: '#133236',
  parede: '#17403f', parede2: '#0d2528',
  fundo: '#1c4d4b', fundo2: '#0c2224',
  chao: '#0a1a1c',
  tubo: '#dcfff0',
  amarelo: '#d8b04a',
  aco: '#c9d3d6',
  fibra: '#4a7ee0',
  saida: '#e4493b',
  elevador: '#ffd77a',
  bike: '#5f8a88',
  bikeLuz: '#bfe7dc',
};

function layoutFor(W, H) {
  const k = W / H;
  if (k < 0.8) {
    // capa vertical 600x900
    return { x0: 0.2 * W, x1: 0.8 * W, y0: 0.2 * H, y1: 0.52 * H, sc: 1.0, det: 1.6,
             lockY: 0.6 * H, rackY: 0.56 * H, exitU: 0.9, tipo: 'capa' };
  }
  if (k < 2.2) {
    // miniatura 960x540: objeto principal mais à direita
    return { x0: 0.46 * W, x1: 0.9 * W, y0: 0.12 * H, y1: 0.5 * H, sc: 0.9, det: 1.5,
             lockY: 0.64 * H, rackY: 0.6 * H, exitU: 0.9, tipo: 'mini' };
  }
  // cartão 1152x375: cena à direita, 40% da esquerda ficam escuros
  return { x0: 0.58 * W, x1: 0.95 * W, y0: 0.14 * H, y1: 0.62 * H, sc: 1.2, det: 2.0,
           lockY: 0.7 * H, rackY: 0.67 * H, exitU: 0.9, tipo: 'cartao' };
}

function cena(W, H) {
  const L = layoutFor(W, H);
  const { x0, x1, y0, y1, sc } = L;
  const lerp = (a, b, t) => a + (b - a) * t;
  // Perspectiva de corredor: t=0 é o plano do espectador, t=1 é a parede do fundo.
  const Xat = (u, t) => lerp(lerp(0, x0, t), lerp(W, x1, t), u); // u: 0 parede esquerda, 1 direita
  const Yc = (t) => lerp(0, y0, t);                              // teto
  const Yf = (t) => lerp(H, y1, t);                              // piso
  const depthAt = (yy) => (H - yy) / (H - y1);                  // profundidade de uma linha do piso
  const bw = x1 - x0, bh = y1 - y0;
  const hW = (t) => Yf(t) - Yc(t);                               // altura da parede nessa profundidade
  const f = (n) => n.toFixed(1);
  const poly = (pts) => pts.map((p) => f(p[0]) + ',' + f(p[1])).join(' ');

  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`);

  // ---------- definições ----------
  out.push(`<defs>
    <linearGradient id="gTeto" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.ceuA}"/><stop offset="1" stop-color="${C.ceuB}"/></linearGradient>
    <linearGradient id="gEsq" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.parede2}"/><stop offset="1" stop-color="${C.parede}"/></linearGradient>
    <linearGradient id="gDir" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="${C.parede2}"/><stop offset="1" stop-color="${C.parede}"/></linearGradient>
    <linearGradient id="gChao" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.fundo2}"/><stop offset="1" stop-color="${C.chao}"/></linearGradient>
    <linearGradient id="gFundo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.fundo}"/><stop offset="1" stop-color="${C.fundo2}"/></linearGradient>
    <linearGradient id="gCabine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b57a2a"/><stop offset="0.5" stop-color="${C.elevador}"/><stop offset="1" stop-color="#b57a2a"/></linearGradient>
    <linearGradient id="gPilar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7d6522"/><stop offset="0.5" stop-color="${C.amarelo}"/><stop offset="1" stop-color="#6e5a1e"/></linearGradient>
    <linearGradient id="gAco" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eef6f7"/><stop offset="1" stop-color="#6d7d84"/></linearGradient>
    <linearGradient id="gBaseEsc" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#030506" stop-opacity="0"/>
      <stop offset="0.45" stop-color="#030506" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#020304" stop-opacity="0.98"/></linearGradient>
    <linearGradient id="gTopo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#010203" stop-opacity="0.85"/><stop offset="1" stop-color="#010203" stop-opacity="0"/></linearGradient>
    <linearGradient id="gEsqEscuro" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#030506" stop-opacity="0.97"/>
      <stop offset="0.55" stop-color="#030506" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#030506" stop-opacity="0"/></linearGradient>
    <radialGradient id="gVinheta" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.55" stop-color="#020304" stop-opacity="0"/>
      <stop offset="1" stop-color="#020304" stop-opacity="0.85"/></radialGradient>
    <radialGradient id="gPoca" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${C.tubo}" stop-opacity="0.45"/>
      <stop offset="1" stop-color="${C.tubo}" stop-opacity="0"/></radialGradient>
    <filter id="fBrilho" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="${f(5 * sc)}"/></filter>
    <filter id="fSuave" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="${f(2 * sc)}"/></filter>
  </defs>`);

  // ---------- estrutura do subsolo (corredor em perspectiva) ----------
  out.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="${C.chao}"/>`);
  out.push(`<polygon points="${poly([[0, 0], [W, 0], [x1, y0], [x0, y0]])}" fill="url(#gTeto)"/>`);
  out.push(`<polygon points="${poly([[0, 0], [x0, y0], [x0, y1], [0, H]])}" fill="url(#gEsq)"/>`);
  out.push(`<polygon points="${poly([[W, 0], [x1, y0], [x1, y1], [W, H]])}" fill="url(#gDir)"/>`);
  out.push(`<polygon points="${poly([[0, H], [W, H], [x1, y1], [x0, y1]])}" fill="url(#gChao)"/>`);
  out.push(`<rect x="${f(x0)}" y="${f(y0)}" width="${f(bw)}" height="${f(bh)}" fill="url(#gFundo)"/>`);

  // Faixas de vaga no piso (amarelo de sinalização, apagado)
  for (const u of [0.3, 0.7]) {
    out.push(`<line x1="${f(Xat(u, 0.25))}" y1="${f(Yf(0.25))}" x2="${f(Xat(u, 1))}" y2="${f(Yf(1))}" stroke="${C.amarelo}" stroke-opacity="0.28" stroke-width="${f(3 * sc)}"/>`);
  }

  // Tubos fluorescentes no teto: luz fria, com brilho
  const tubos = [0.2, 0.5, 0.8];
  let g = '<g filter="url(#fBrilho)" opacity="0.8">';
  for (const u of tubos) {
    for (let i = 0; i < 6; i++) {
      const t1 = 0.04 + i * 0.15, t2 = t1 + 0.15;
      g +=`<line x1="${f(Xat(u, t1))}" y1="${f(Yc(t1))}" x2="${f(Xat(u, t2))}" y2="${f(Yc(t2))}" stroke="${C.tubo}" stroke-width="${f((9 * (1 - t1) + 2) * sc)}" stroke-linecap="round"/>`;
    }
  }
  g += '</g>';
  out.push(g);
  let nucleo = '';
  for (const u of tubos) {
    for (let i = 0; i < 6; i++) {
      const t1 = 0.04 + i * 0.15, t2 = t1 + 0.15;
      nucleo +=`<line x1="${f(Xat(u, t1))}" y1="${f(Yc(t1))}" x2="${f(Xat(u, t2))}" y2="${f(Yc(t2))}" stroke="#ffffff" stroke-width="${f((3 * (1 - t1) + 0.8) * sc)}" stroke-linecap="round"/>`;
    }
  }
  out.push(nucleo);

  // Pilar amarelo pintado (lado esquerdo, meio)
  {
    const t = 0.42, cx = Xat(0.08, t), pw = 26 * sc * (1.25 - t);
    out.push(`<rect x="${f(cx - pw / 2)}" y="${f(Yc(t))}" width="${f(pw)}" height="${f(Yf(t) - Yc(t))}" fill="url(#gPilar)"/>`);
    for (let k = 0; k < 3; k++) {
      const yy = Yc(t) + (Yf(t) - Yc(t)) * (0.12 + k * 0.32);
      out.push(`<rect x="${f(cx - pw / 2)}" y="${f(yy)}" width="${f(pw)}" height="${f(9 * sc)}" fill="#0a0f10" fill-opacity="0.55"/>`);
    }
  }

  // Placa de saída vermelha na parede do fundo (sem letras)
  {
    const ex = x0 + bw * (L.exitU - 0.06), ew = bw * 0.1, ey = y0 + bh * 0.06, eh = bh * 0.09;
    out.push(`<rect x="${f(ex - 6 * sc)}" y="${f(ey - 6 * sc)}" width="${f(ew + 12 * sc)}" height="${f(eh + 12 * sc)}" rx="${f(3 * sc)}" fill="${C.saida}" opacity="0.5" filter="url(#fSuave)"/>`);
    out.push(`<rect x="${f(ex)}" y="${f(ey)}" width="${f(ew)}" height="${f(eh)}" rx="${f(2 * sc)}" fill="${C.saida}"/>`);
    out.push(`<path d="M${f(ex + ew * 0.42)} ${f(ey + eh * 0.25)} L${f(ex + ew * 0.42)} ${f(ey + eh * 0.75)} L${f(ex + ew * 0.7)} ${f(ey + eh * 0.5)} Z" fill="#fff2ee" opacity="0.85"/>`);
  }

  // ---------- elevador social, aberto, no fundo ----------
  {
    const ex0 = x0 + bw * 0.12, ex1 = x0 + bw * 0.36;
    const ey0 = y0 + bh * 0.2, ey1 = y1;
    const ew = ex1 - ex0, door = ew * 0.22;
    // luz do elevador caindo no piso
    out.push(`<polygon points="${poly([[ex0 + door, ey1], [ex1 - door, ey1], [ex1 - door + ew * 0.5, ey1 + (H - y1) * 0.35], [ex0 + door - ew * 0.5, ey1 + (H - y1) * 0.35]])}" fill="${C.elevador}" opacity="0.16" filter="url(#fSuave)"/>`);
    out.push(`<rect x="${f(ex0 - 6 * sc)}" y="${f(ey0 - 6 * sc)}" width="${f(ew + 12 * sc)}" height="${f(ey1 - ey0 + 6 * sc)}" fill="#08181a"/>`);
    out.push(`<rect x="${f(ex0 + door)}" y="${f(ey0)}" width="${f(ew - 2 * door)}" height="${f(ey1 - ey0)}" fill="url(#gCabine)"/>`);
    out.push(`<rect x="${f(ex0 + door + ew * 0.06)}" y="${f(ey0 + (ey1 - ey0) * 0.12)}" width="${f((ew - 2 * door) * 0.2)}" height="${f((ey1 - ey0) * 0.5)}" fill="#fff6d6" opacity="0.5"/>`);
    out.push(`<rect x="${f(ex0)}" y="${f(ey0)}" width="${f(door)}" height="${f(ey1 - ey0)}" fill="#2a4f53"/>`);
    out.push(`<rect x="${f(ex1 - door)}" y="${f(ey0)}" width="${f(door)}" height="${f(ey1 - ey0)}" fill="#2a4f53"/>`);
    out.push(`<line x1="${f(ex0 + door)}" y1="${f(ey0)}" x2="${f(ex0 + door)}" y2="${f(ey1)}" stroke="#8fb3b0" stroke-opacity="0.5" stroke-width="${f(2 * sc)}"/>`);
    out.push(`<line x1="${f(ex1 - door)}" y1="${f(ey0)}" x2="${f(ex1 - door)}" y2="${f(ey1)}" stroke="#8fb3b0" stroke-opacity="0.5" stroke-width="${f(2 * sc)}"/>`);
  }

  // ---------- bicicletário: fileira de bikes, com uma vaga vazia ----------
  const tR = depthAt(L.rackY);
  const hWR = hW(tR);
  const r = 0.085 * hWR;                  // raio da roda (escala de profundidade)
  const base = Yf(tR);                    // linha do chão do bicicletário
  const yTrilho = base - 0.36 * hWR;      // barra do bicicletário
  const uA = 0.5, uB = 0.99;
  const xA = Xat(uA, tR), xB = Xat(uB, tR);
  const vaga = [0.6, 0.77, 0.94];         // centros (u) das vagas: 0.77 é a vazia
  const vazia = 0.77;
  const xVaga = (u) => Xat(u, tR);

  // trilho e postes
  out.push(`<line x1="${f(xA)}" y1="${f(yTrilho)}" x2="${f(xB)}" y2="${f(yTrilho)}" stroke="${C.aco}" stroke-opacity="0.55" stroke-width="${f(3 * sc)}" stroke-linecap="round"/>`);
  for (const u of [0.5, 0.7, 0.85, 0.99]) {
    const xp = Xat(u, tR);
    out.push(`<line x1="${f(xp)}" y1="${f(yTrilho)}" x2="${f(xp)}" y2="${f(base)}" stroke="${C.aco}" stroke-opacity="0.4" stroke-width="${f(2.5 * sc)}"/>`);
  }

  // bikes: rodas, quadro, guidão (desenho chapado com contorno de luz)
  const bike = (cx) => {
    const L2 = 1.3 * r;
    const A = [cx - L2, base - r], Fr = [cx + L2, base - r];
    const BB = [cx - 0.2 * r, base - 0.8 * r], S = [cx - 0.9 * r, base - 2.2 * r], Hd = [cx + 0.9 * r, base - 2.0 * r];
    const Gu = [Hd[0] + 0.3 * r, Hd[1] - 0.6 * r];
    const cor = C.bike, luz = C.bikeLuz;
    const linha = (p, q, w) => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${cor}" stroke-width="${f(w * sc)}" stroke-linecap="round"/>`;
    let s = '';
    for (const c of [A, Fr]) {
      s += `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" fill="none" stroke="${cor}" stroke-width="${f(2.2 * sc)}"/>`;
      s += `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" fill="none" stroke="${luz}" stroke-opacity="0.25" stroke-width="${f(0.8 * sc)}" stroke-dasharray="${f(r * 0.9)} ${f(r * 0.6)}"/>`;
    }
    s += linha(A, BB, 2.6) + linha(BB, S, 2.6) + linha(A, S, 2) + linha(BB, Hd, 2.6) + linha(S, Hd, 2.2) + linha(Hd, Fr, 2.4) + linha(Hd, Gu, 2.2);
    s += linha([S[0] - 0.4 * r, S[1]], [S[0] + 0.25 * r, S[1]], 3);
    s += `<line x1="${f(Gu[0] - 0.3 * r)}" y1="${f(Gu[1])}" x2="${f(Gu[0] + 0.3 * r)}" y2="${f(Gu[1])}" stroke="${cor}" stroke-width="${f(2.4 * sc)}" stroke-linecap="round"/>`;
    return s;
  };
  // bikes de vaga ocupada
  for (const u of [vaga[0], vaga[2]]) out.push(bike(xVaga(u)));

  // ---------- a vaga vazia: corrente cortada e cadeado no chão ----------
  // (detalhe da história: escala própria, maior que o resto da cena, para ler no tamanho da capa)
  {
  const sc = L.sc * L.det;
  const cs = xVaga(vazia);
  const lx = cs + 0.6 * r, ly = L.lockY;
  // poça de luz do tubo sobre a vaga
  out.push(`<ellipse cx="${f(lx)}" cy="${f(ly + 2 * sc)}" rx="${f(70 * sc)}" ry="${f(14 * sc)}" fill="url(#gPoca)" opacity="0.6"/>`);
  // corrente cortada: pendurada do trilho, com o pedaço solto caindo até o chão
  out.push(`<path d="M${f(cs)} ${f(yTrilho)} Q ${f(cs + 6 * sc)} ${f(yTrilho + (ly - yTrilho) * 0.6)} ${f(lx - 4 * sc)} ${f(ly - 4 * sc)}" fill="none" stroke="${C.aco}" stroke-opacity="0.75" stroke-width="${f(1.4 * sc)}" stroke-dasharray="${f(3 * sc)} ${f(1.6 * sc)}"/>`);
  // cadeado aberto (corte): corpo e haste com a ponta cortada
  out.push(`<g>
    <rect x="${f(lx - 9 * sc)}" y="${f(ly - 6 * sc)}" width="${f(18 * sc)}" height="${f(12 * sc)}" rx="${f(3 * sc)}" fill="url(#gAco)" stroke="#20292c" stroke-width="${f(0.8 * sc)}"/>
    <circle cx="${f(lx)}" cy="${f(ly)}" r="${f(1.6 * sc)}" fill="#20292c"/>
    <path d="M${f(lx - 5 * sc)} ${f(ly - 6 * sc)} L${f(lx - 5 * sc)} ${f(ly - 13 * sc)} Q${f(lx - 5 * sc)} ${f(ly - 19 * sc)} ${f(lx)} ${f(ly - 19 * sc)}" fill="none" stroke="#dfe8ea" stroke-width="${f(2.6 * sc)}" stroke-linecap="round"/>
    <path d="M${f(lx + 4 * sc)} ${f(ly - 16 * sc)} L${f(lx + 6 * sc)} ${f(ly - 6 * sc)}" fill="none" stroke="#9fb0b5" stroke-width="${f(2.6 * sc)}" stroke-linecap="round"/>
  </g>`);
  // fio de fibra azul preso na marca do corte (a pista do tecido)
  out.push(`<path d="M${f(lx + 8 * sc)} ${f(ly + 2 * sc)} q ${f(7 * sc)} ${f(6 * sc)} ${f(14 * sc)} ${f(-1 * sc)} t ${f(12 * sc)} ${f(4 * sc)}" fill="none" stroke="${C.fibra}" stroke-width="${f(1.3 * sc)}" stroke-linecap="round" opacity="0.95"/>`);
  out.push(`<circle cx="${f(lx + 8 * sc)}" cy="${f(ly + 2 * sc)}" r="${f(6 * sc)}" fill="${C.fibra}" opacity="0.15" filter="url(#fSuave)"/>`);
  }

  // ---------- poeira no ar, na luz ----------
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let poeira = '';
  for (let i = 0; i < 46; i++) {
    const px = W * (0.35 + 0.6 * rnd()), py = H * (0.1 + 0.5 * rnd());
    poeira += `<circle cx="${f(px)}" cy="${f(py)}" r="${f((0.6 + 1.2 * rnd()) * sc)}" fill="${C.tubo}" opacity="${f(0.1 + 0.3 * rnd())}"/>`;
  }
  out.push(poeira);

  // ---------- luz, vinheta, faixas escuras ----------
  // topo mais escuro (faixa do cabeçalho do jogo, ~8%)
  out.push(`<rect x="0" y="0" width="${W}" height="${f(0.08 * H)}" fill="url(#gTopo)"/>`);
  out.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="url(#gVinheta)"/>`);
  // terço de baixo escuro e vazio (é onde o jogo escreve)
  const yBase = L.tipo === 'capa' ? 0.6 * H : 0.6 * H;
  out.push(`<rect x="0" y="${f(yBase)}" width="${W}" height="${f(H - yBase)}" fill="url(#gBaseEsc)"/>`);
  out.push(`<rect x="0" y="${f(0.82 * H)}" width="${W}" height="${f(0.18 * H)}" fill="#020304" opacity="0.6"/>`);
  if (L.tipo === 'cartao') {
    // os 40% da esquerda ficam escuros e vazios, onde o jogo escreve o título
    out.push(`<rect x="0" y="0" width="${f(0.44 * W)}" height="${H}" fill="url(#gEsqEscuro)"/>`);
  }

  out.push('</svg>');
  return out.join('\n');
}

// ---------- render: capa, miniatura e cartão a partir da MESMA cena ----------
async function main() {
  const { chromium } = require('playwright');
  const dir = __dirname;
  const tamanhos = [
    { nome: 'capa.png', W: 600, H: 900 },
    { nome: 'mini.png', W: 960, H: 540 },
    { nome: 'cartao.png', W: 1152, H: 375 },
  ];
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  try {
    for (const t of tamanhos) {
      const svg = cena(t.W, t.H);
      const page = await browser.newPage({ viewport: { width: t.W, height: t.H }, deviceScaleFactor: 1 });
      await page.setContent(`<html><body style="margin:0;background:#000">${svg}</body></html>`);
      await page.screenshot({ path: path.join(dir, t.nome), clip: { x: 0, y: 0, width: t.W, height: t.H } });
      await page.close();
      console.log('ok:', t.nome, t.W + 'x' + t.H, fs.statSync(path.join(dir, t.nome)).size, 'bytes');
    }
  } finally {
    await browser.close();
  }
}

module.exports = { cena };

if (require.main === module) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
