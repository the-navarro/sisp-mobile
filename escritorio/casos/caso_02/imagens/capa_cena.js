/*
 * Capa premium "A Noite do Farol Branco" (e5, Santos).
 * Uma função de cena única: cena(W, H) devolve o SVG do mesmo farol nos três formatos
 * (capa 600x900, miniatura 960x540, cartão 1152x375). O texto NÃO entra aqui: quem escreve
 * é o tools/capa.py.
 *
 * Paleta própria: azinhavre e verde-petróleo escuros, ferrugem nas faixas da torre,
 * creme-cinza no farol. Preto só no terço de baixo e nas bordas.
 * Cena: noite de baixa-mar em Santos. A lanterna está APAGADA e o feixe ficou PARADO
 * (um corte fraco, sem brilho); a boca do túnel aparece descoberta na pedra, com a
 * régua de maré seca ao lado. Nenhuma pessoa: o culpado não aparece.
 */
(function (root) {
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // Parâmetros por formato: escala do farol (S), centro x e base y da torre (em pixels),
  // lua (x, y, raio) e faixa vertical do feixe parado.
  function layout(W, H) {
    if (W === 600 && H === 900) return { S: 1, cx: 352, base: 560, moon: [128, 150, 44] };
    if (W === 960 && H === 540) return { S: 0.95, cx: 672, base: 505, moon: [196, 116, 46] };
    if (W === 1152 && H === 375) return { S: 0.56, cx: 846, base: 338, moon: [236, 90, 30] };
    return { S: H / 900, cx: W * 0.7, base: H * 0.62, moon: [W * 0.2, H * 0.2, H * 0.05] };
  }

  function cena(W, H) {
    const L = layout(W, H);
    const { S, cx, base } = L;
    const [mx, my, mr] = L.moon;
    const hy = base - 20 * S; // linha do horizonte (a pedra cobre o pé da torre)
    const r = rng(e5Seed(W, H));
    const id = 'fo' + W + 'x' + H; // ids únicos por formato

    const parts = [];
    const add = (s) => parts.push(s);

    // --- Fundo: céu, mar e vinheta (em pixels) ---
    add(`<defs>
  <linearGradient id="${id}ceu" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#030d0c"/>
    <stop offset="0.55" stop-color="#0a2624"/>
    <stop offset="1" stop-color="#15413d"/>
  </linearGradient>
  <linearGradient id="${id}mar" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0c2d2b"/>
    <stop offset="0.25" stop-color="#061816"/>
    <stop offset="0.6" stop-color="#020807"/>
    <stop offset="1" stop-color="#010303"/>
  </linearGradient>
  <linearGradient id="${id}corpo" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#8fa39b"/>
    <stop offset="0.45" stop-color="#dcdcca"/>
    <stop offset="1" stop-color="#5f7a72"/>
  </linearGradient>
  <linearGradient id="${id}vidro" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0b2225"/>
    <stop offset="1" stop-color="#1b4444"/>
  </linearGradient>
  <linearGradient id="${id}feixe" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${base - 405 * S}" x2="0" y2="${base - 230 * S}">
    <stop offset="0" stop-color="#b9ddd2" stop-opacity="0.34"/>
    <stop offset="1" stop-color="#b9ddd2" stop-opacity="0.02"/>
  </linearGradient>
  <radialGradient id="${id}lua" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#e4f2ea" stop-opacity="0.55"/>
    <stop offset="1" stop-color="#e4f2ea" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="${id}vig" cx="0.5" cy="0.45" r="0.75">
    <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
    <stop offset="1" stop-color="#000" stop-opacity="0.6"/>
  </radialGradient>
  <linearGradient id="${id}topo" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#000" stop-opacity="0.6"/>
    <stop offset="1" stop-color="#000" stop-opacity="0"/>
  </linearGradient>
  <clipPath id="${id}clipcorpo">
    <path d="M -58 0 L -34 -360 L 34 -360 L 58 0 Z"/>
  </clipPath>
</defs>`);

    add(`<rect x="0" y="0" width="${W}" height="${H}" fill="#030a0a"/>`);
    add(`<rect x="0" y="0" width="${W}" height="${hy}" fill="url(#${id}ceu)"/>`);
    add(`<rect x="0" y="${hy}" width="${W}" height="${H - hy}" fill="url(#${id}mar)"/>`);

    // Estrelas: poucas, só no céu, longe da lua
    for (let i = 0; i < 70; i++) {
      const x = r() * W, y = r() * hy * 0.82;
      if (Math.hypot(x - mx, y - my) < mr * 2.2) continue;
      const rad = 0.5 + r() * 0.9;
      add(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}" fill="#cfe9e0" opacity="${(0.15 + r() * 0.45).toFixed(2)}"/>`);
    }

    // Lua: halo, disco, e nuvens de banco passando por cima (sem rosto, sem nada reconhecível)
    add(`<circle cx="${mx}" cy="${my}" r="${mr * 3.2}" fill="url(#${id}lua)"/>`);
    add(`<circle cx="${mx}" cy="${my}" r="${mr}" fill="#dfeee6"/>`);
    add(`<ellipse cx="${mx - mr * 0.2}" cy="${my + mr * 0.9}" rx="${mr * 1.5}" ry="${mr * 0.22}" fill="#0a2624" opacity="0.85"/>`);
    add(`<ellipse cx="${mx + mr * 1.1}" cy="${my - mr * 0.2}" rx="${mr * 1.3}" ry="${mr * 0.18}" fill="#071b19" opacity="0.7"/>`);
    add(`<ellipse cx="${W * 0.34}" cy="${hy - 150 * S}" rx="${W * 0.44}" ry="${26 * S}" fill="#2f6f68" opacity="0.14"/>`);
    add(`<ellipse cx="${W * 0.66}" cy="${hy - 96 * S}" rx="${W * 0.4}" ry="${20 * S}" fill="#4f9a90" opacity="0.1"/>`);
    add(`<ellipse cx="${W * 0.4}" cy="${hy - 40 * S}" rx="${W * 0.5}" ry="${18 * S}" fill="#5f9d93" opacity="0.1"/>`);

    // Reflexo prateado da lua no mar (caminho de luz) e ondas paradas na maré baixa
    for (let k = 0; k < 9; k++) {
      const y = hy + 14 + k * 15 * S + k * k * 0.6;
      const w = (30 + r() * 60) * S * (1 + k * 0.12);
      add(`<rect x="${(mx - w / 2 + (r() - 0.5) * 16).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(1.4 + r()).toFixed(1)}" fill="#cfe6dc" opacity="${(0.22 - k * 0.018).toFixed(2)}"/>`);
    }
    for (let k = 0; k < 10; k++) {
      const y = hy + 30 + k * 22 * S;
      add(`<rect x="${(W * (0.05 + r() * 0.9)).toFixed(1)}" y="${y.toFixed(1)}" width="${(40 + r() * 80) * S}" height="1.2" fill="#3f8a80" opacity="0.14"/>`);
    }

    // --- Farol (em coordenadas locais: base em (0,0), topo da torre em y=-360) ---
    const rocha = `#0b2024`;
    add(`<g transform="translate(${cx} ${base}) scale(${S})">`);
    // Rocha: penhasco à esquerda com a boca do túnel, plataforma à direita com a régua
    add(`<path d="M -330 6 L -300 -40 L -262 -74 L -200 -98 L -128 -104 L -70 -78 L -44 -30 L -30 6 Z" fill="${rocha}"/>`);
    add(`<path d="M -262 -74 L -200 -98 L -128 -104 L -70 -78" fill="none" stroke="#2c5b57" stroke-width="2.2" opacity="0.9"/>`);
    add(`<path d="M -30 6 L 0 -14 L 60 -20 L 130 -12 L 220 -24 L 300 -8 L 340 6 Z" fill="#0a1c20"/>`);
    add(`<path d="M 0 -14 L 60 -20 L 130 -12 L 220 -24" fill="none" stroke="#2c5b57" stroke-width="2" opacity="0.8"/>`);
    add(`<ellipse cx="-150" cy="-2" rx="92" ry="4" fill="#3f8c84" opacity="0.22"/>`);
    add(`<ellipse cx="120" cy="-6" rx="60" ry="3" fill="#3f8c84" opacity="0.16"/>`);

    // Boca do túnel descoberta na baixa-mar: arco escuro com aro de ferro
    add(`<path d="M -186 4 L -186 -54 Q -186 -88 -150 -88 Q -114 -88 -114 -54 L -114 4 Z" fill="#010304" stroke="#2f6360" stroke-width="2.5"/>`);
    add(`<path d="M -180 2 L -180 -52 Q -180 -80 -150 -80 Q -120 -80 -120 -52 L -120 2" fill="none" stroke="#0a1a1b" stroke-width="3"/>`);
    add(`<circle cx="-150" cy="-62" r="3.5" fill="none" stroke="#8a3d22" stroke-width="2"/>`);
    add(`<rect x="-186" y="-2" width="72" height="3" fill="#15403d" opacity="0.8"/>`);

    // Régua de maré, seca, à direita da torre: traços a cada 10 cm
    add(`<rect x="94" y="-86" width="6" height="74" fill="#4d6b66"/>`);
    for (let k = 0; k < 8; k++) {
      const y = -14 - k * 10;
      const len = k % 2 ? 7 : 12;
      add(`<rect x="${(100).toFixed(1)}" y="${y - 0.8}" width="${len}" height="1.6" fill="#9fc3b9" opacity="0.8"/>`);
    }

    // Torre: corpo afunilado, faixas de ferrugem, janelas escuras e porta
    add(`<path d="M -58 0 L -34 -360 L 34 -360 L 58 0 Z" fill="url(#${id}corpo)"/>`);
    add(`<g clip-path="url(#${id}clipcorpo)">
  <rect x="-70" y="-74" width="140" height="26" fill="#86371f"/>
  <rect x="-70" y="-154" width="140" height="26" fill="#86371f"/>
  <rect x="-70" y="-234" width="140" height="26" fill="#86371f"/>
  <rect x="-70" y="-314" width="140" height="26" fill="#86371f"/>
  <path d="M 16 0 L 34 -360 L 58 0 Z" fill="#14302f" opacity="0.5"/>
</g>`);
    add(`<rect x="-6" y="-146" width="12" height="24" rx="6" fill="#0d2023"/>`);
    add(`<rect x="-6" y="-266" width="12" height="24" rx="6" fill="#0d2023"/>`);
    add(`<path d="M -12 0 L -12 -30 Q 0 -44 12 -30 L 12 0 Z" fill="#0a1517"/>`);

    // Galeria, lanterna apagada (vidro escuro, sem chama) e cúpula azinhavre
    add(`<rect x="-52" y="-374" width="104" height="7" fill="#1c3838"/>`);
    add(`<path d="M -50 -374 L -50 -388 M -25 -374 L -25 -388 M 0 -374 L 0 -388 M 25 -374 L 25 -388 M 50 -374 L 50 -388 M -50 -388 L 50 -388" stroke="#1c3838" stroke-width="2.2" fill="none"/>`);
    add(`<rect x="-28" y="-440" width="56" height="66" fill="url(#${id}vidro)"/>`);
    add(`<path d="M -9 -440 L -9 -374 M 9 -440 L 9 -374 M -28 -406 L 28 -406" stroke="#2a4b4b" stroke-width="2.4" fill="none"/>`);
    add(`<path d="M -20 -434 L -12 -434 L -22 -382 L -28 -382 Z" fill="#cfe9e0" opacity="0.07"/>`);
    add(`<rect x="-34" y="-376" width="68" height="5" fill="#214242"/>`);
    add(`<path d="M -32 -440 Q 0 -482 32 -440 Z" fill="#2c5a53"/>`);
    add(`<rect x="-2" y="-492" width="4" height="12" fill="#2c5a53"/>`);
    add(`</g>`);

    // --- Feixe PARADO: a lanterna está apagada; um corte fraco, sem brilho, fica preso no ar ---
    const ax = cx, ay = base - 405 * S;
    const e0 = 40, e1 = base - 40 * S;
    add(`<polygon points="${ax},${ay} ${-40},${e0} ${-40},${e1 - 60}" fill="url(#${id}feixe)"/>`);
    add(`<line x1="${ax}" y1="${ay}" x2="${-40}" y2="${e0}" stroke="#cfeee4" stroke-opacity="0.12" stroke-width="1.2"/>`);

    // Névoa baixa e vinheta
    add(`<rect x="0" y="${hy - 70 * S}" width="${W}" height="${70 * S}" fill="#0a2624" opacity="0.35"/>`);
    add(`<rect x="0" y="0" width="${W}" height="${H * 0.08}" fill="url(#${id}topo)"/>`);
    add(`<rect x="0" y="0" width="${W}" height="${H}" fill="url(#${id}vig)"/>`);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n${parts.join('\n')}\n</svg>`;
  }

  function e5Seed(W, H) {
    return 5 * 1000 + W + H;
  }

  const api = { cena };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.cenaFarolBranco = cena;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
