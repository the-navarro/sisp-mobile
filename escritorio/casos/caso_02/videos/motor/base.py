"""Motor de quadros do caso 02 (e5, A Noite do Farol Branco): PIL + numpy, com supersampling 2x.

Coordenadas lógicas: 450 x 800 (o que o jogo mostra). Tudo é desenhado em 900 x 1600 e reduzido com LANCZOS,
para a borda ficar lisa. Sem gerador de imagem: forma, luz e poeira são código.

Figura humana: articulações em unidades (altura total ~100: pés em 0, topo da cabeça em -98). Braços e pernas
usam cinemática inversa (dois ossos, com o cotovelo e o joelho para fora), então a mão alcança o alvo e a
proporção não muda. Tronco afina na cintura; cabeça elíptica; pescoço e pulso com raio próprio.
Silhueta = máscara escura com contorno de luz quente (dilatação da máscara); cor = uma máscara por peça.
"""
import math
import random

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

SS = 2
W, H = 450, 800
W2, H2 = W * SS, H * SS
FPS = 24

FONTES = {
    'sans_b': '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
    'sans': '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
    'serif_b': '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf',
    'mono': '/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf',
    'mono_b': '/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf',
}
AMBAR = (234, 167, 60)      # #eaa73c, círculo da prova e destaque
LUZ = (255, 214, 150)       # contorno quente das silhuetas
ESCURO = (7, 10, 16)

# grade de coordenadas lógicas (para fundos e vinheta)
_yy, _xx = np.mgrid[0:H2, 0:W2].astype(np.float32)
XL = _xx / SS
YL = _yy / SS
_r = np.sqrt(((XL - 225) / 250) ** 2 + ((YL - 390) / 470) ** 2)
VIN = np.clip(1.08 - 0.62 * np.clip(_r - 0.45, 0, 1.2) ** 1.25, 0.35, 1.0).astype(np.float32)


def rgb(c):
    if isinstance(c, tuple):
        return c
    c = c.lstrip('#')
    return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4))


def clamp(u, a=0.0, b=1.0):
    return max(a, min(b, u))


def prog(t, a, b):
    return clamp((t - a) / (b - a))


def ease(u):
    u = clamp(u)
    return u * u * (3 - 2 * u)


def lerp(a, b, u):
    return a + (b - a) * u


def kf(t, pts):
    """Interpola valores (números ou tuplas) por pontos (t, valor), com suavização."""
    if t <= pts[0][0]:
        return pts[0][1]
    for (t0, v0), (t1, v1) in zip(pts, pts[1:]):
        if t <= t1:
            u = ease(prog(t, t0, t1))
            if isinstance(v0, tuple):
                return tuple(lerp(a, b, u) for a, b in zip(v0, v1))
            return lerp(v0, v1, u)
    return pts[-1][1]


def fonte(nome, px):
    return ImageFont.truetype(FONTES[nome], int(round(px * SS)))


# ---------- fundos (numpy, uma vez por cena) ----------

def fundo_vazio(c1=(10, 16, 28), c2=(5, 8, 14)):
    t = np.linspace(0, 1, H2, dtype=np.float32)[:, None, None]
    return (1 - t) * np.array(c1, np.float32) + t * np.array(c2, np.float32) + np.zeros((H2, W2, 3), np.float32)


def halo(arr, cx, cy, r, cor, a):
    """Mancha de luz radial que se mistura sobre o fundo."""
    d = np.sqrt((XL - cx) ** 2 + (YL - cy) ** 2) / r
    f = (np.clip(1 - d, 0, 1) ** 2 * a)[..., None].astype(np.float32)
    c = np.array(cor, np.float32)
    arr += f * (c - arr)
    return arr


def faixa(arr, y0, y1, cor, a):
    """Faixa horizontal em coordenadas lógicas (y0 a y1), misturada com a cor."""
    s0, s1 = int(y0 * SS), int(y1 * SS)
    c = np.array(cor, np.float32)
    arr[s0:s1] = arr[s0:s1] * (1 - a) + c * a
    return arr


def linhas_horiz(arr, ys, cor, a, esp=1.0):
    for y in ys:
        faixa(arr, y, y + esp, cor, a)
    return arr


# ---------- quadro ----------

class Quadro:
    def __init__(self, fundo):
        """fundo: array numpy (H2, W2, 3) em 0-255 ou imagem PIL RGB já em SS."""
        if isinstance(fundo, Image.Image):
            self.im = fundo.convert('RGB')
        else:
            self.im = Image.fromarray(np.clip(fundo, 0, 255).astype(np.uint8), 'RGB')

    @staticmethod
    def mascara():
        return Image.new('L', (W2, H2), 0)

    def pinta(self, m, cor, a=1.0):
        c = rgb(cor) if isinstance(cor, str) else cor
        if a < 1:
            m = m.point(lambda v: int(v * a + 0.5))
        self.im.paste(Image.new('RGB', (W2, H2), c), (0, 0), m)

    def cola(self, spr, cx, cy, ang=0.0, a=1.0, esc=1.0):
        """Cola um sprite RGBA (em SS) com centro lógico (cx, cy), giro em graus e escala."""
        im = spr
        if esc != 1.0:
            im = im.resize((max(1, int(im.width * esc)), max(1, int(im.height * esc))), Image.LANCZOS)
        if ang:
            im = im.rotate(ang, resample=Image.BICUBIC, expand=True)
        al = im.split()[3]
        if a < 1:
            al = al.point(lambda v: int(v * a + 0.5))
        x = int(round(cx * SS - im.width / 2))
        y = int(round(cy * SS - im.height / 2))
        self.im.paste(im.convert('RGB'), (x, y), al)

    def velar(self, a, cor=(255, 255, 255)):
        if a > 0:
            self.im = Image.blend(self.im, Image.new('RGB', (W2, H2), cor), clamp(a))

    def final(self):
        arr = np.asarray(self.im).astype(np.float32) * VIN[..., None]
        return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).resize((W, H), Image.LANCZOS)


# ---------- formas em máscara (coordenadas lógicas) ----------

def m_poly(d, pts, v=255):
    d.polygon([(x * SS, y * SS) for x, y in pts], fill=v)


def m_ell(d, cx, cy, rx, ry, v=255):
    d.ellipse([(cx - rx) * SS, (cy - ry) * SS, (cx + rx) * SS, (cy + ry) * SS], fill=v)


def m_cap(d, p0, r0, p1, r1, v=255):
    (x0, y0), (x1, y1) = p0, p1
    dx, dy = x1 - x0, y1 - y0
    L = math.hypot(dx, dy) or 1e-6
    nx, ny = -dy / L, dx / L
    m_poly(d, [(x0 + nx * r0, y0 + ny * r0), (x1 + nx * r1, y1 + ny * r1),
               (x1 - nx * r1, y1 - ny * r1), (x0 - nx * r0, y0 - ny * r0)], v)
    m_ell(d, x0, y0, r0, r0, v)
    m_ell(d, x1, y1, r1, r1, v)


def sprite(path, largura):
    """Prova do jogo (PNG 480 x 360, 2x) em SS, com a largura lógica pedida."""
    im = Image.open(path).convert('RGBA')
    h = largura * 0.75
    return im.resize((int(largura * SS), int(h * SS)), Image.LANCZOS)


def circulo(q, cx, cy, r, p=1.0, a=1.0):
    """Círculo laranja (3 px) que se desenha em p (0 a 1) e fica."""
    if p <= 0 or a <= 0:
        return
    m = q.mascara()
    d = ImageDraw.Draw(m)
    box = [(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS]
    if p >= 0.999:
        d.ellipse(box, outline=255, width=3 * SS)
    else:
        d.arc(box, start=-90, end=-90 + 360 * p, fill=255, width=3 * SS)
    halo_m = m.filter(ImageFilter.GaussianBlur(4 * SS)).point(lambda v: int(v * 0.45))
    q.pinta(halo_m, AMBAR, a)
    q.pinta(m, AMBAR, a)


def feixe(q, ap, b0, b1, cor, a, desfoque=6, fim=0.25):
    """Feixe de luz do vértice ap até o segmento b0-b1, esmaecendo para baixo."""
    m = q.mascara()
    d = ImageDraw.Draw(m)
    d.polygon([(ap[0] * SS, ap[1] * SS), (b0[0] * SS, b0[1] * SS), (b1[0] * SS, b1[1] * SS)], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(desfoque * SS))
    arr = np.asarray(m).astype(np.float32) / 255.0
    arr *= np.linspace(1.0, fim, H2, dtype=np.float32)[:, None]
    q.pinta(Image.fromarray((arr * 255).astype(np.uint8)), cor, a)


def poeira(q, t, n, seed, cor=(255, 236, 190), a=0.55, raio=(0.6, 1.5)):
    rng = random.Random(seed)
    m = q.mascara()
    d = ImageDraw.Draw(m)
    for _ in range(n):
        x0, y0 = rng.uniform(0, W), rng.uniform(0, H)
        vx, vy = rng.uniform(-2.5, 2.5), rng.uniform(-5, -1)
        r = rng.uniform(*raio)
        ph = rng.uniform(0, 6.28)
        x = (x0 + vx * t) % W
        y = (y0 + vy * t) % H
        al = int(255 * (0.45 + 0.55 * math.sin(ph + t * 1.4) ** 2))
        d.ellipse([(x - r) * SS, (y - r) * SS, (x + r) * SS, (y + r) * SS], fill=al)
    q.pinta(m, cor, a)


def cone_luz(q, topo, base_c, larg, cor, a):
    """Cone de luz vindo de cima (topo) até uma elipse no chão (base_c = (x, y, meia largura))."""
    x0, y0 = topo
    bx, by, bw = base_c
    m = q.mascara()
    d = ImageDraw.Draw(m)
    d.polygon([(x0 * SS - larg * SS * 0.05, y0 * SS), (x0 * SS + larg * SS * 0.05, y0 * SS),
               ((bx + bw) * SS, by * SS), ((bx - bw) * SS, by * SS)], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(8 * SS))
    arr = np.asarray(m).astype(np.float32) / 255.0
    arr *= np.linspace(0.3, 1.0, H2, dtype=np.float32)[:, None]
    q.pinta(Image.fromarray((arr * 255).astype(np.uint8)), cor, a)


# ---------- figura humana ----------

def _rot(p, ang):
    a = math.radians(ang)
    x, y = p
    return (x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a))


def ik(S, T, l1, l2, lado):
    """Dois ossos: de S até T (alcance limitado). lado = +1/-1 escolhe o lado do cotovelo/joelho."""
    dx, dy = T[0] - S[0], T[1] - S[1]
    d = math.hypot(dx, dy)
    d_ok = min(max(d, 1e-3), (l1 + l2) * 0.9995)
    ux, uy = (dx / d, dy / d) if d > 1e-6 else (0.0, 1.0)
    ca = (l1 * l1 + d_ok * d_ok - l2 * l2) / (2 * l1 * d_ok)
    a = math.acos(clamp(ca, -1, 1))
    base = math.atan2(uy, ux)
    cands = []
    for s in (1, -1):
        ang = base + s * a
        cands.append((S[0] + l1 * math.cos(ang), S[1] + l1 * math.sin(ang)))
    E = max(cands, key=lambda e: lado * (e[0] - S[0]))   # cotovelo para fora
    W_ = (S[0] + ux * d_ok, S[1] + uy * d_ok)
    return E, W_


class Pessoa:
    """Corpo inteiro. Unidades: pés em (0, 0); y cresce para baixo (topo da cabeça ~ -98).
    x, y: posição dos pés na tela (px lógicos); esc: px por unidade. rot: giro do corpo inteiro (deitado)."""

    def __init__(self, x, y, esc, lean=0.0, P=(0.0, -50.0), mao=None, pe=None, rot=0.0):
        self.x, self.y, self.esc = x, y, esc
        self.lean, self.P, self.rot = lean, P, rot
        self.mao = mao or {}
        self.pe = pe or {}

    def px(self, u, v):
        ur, vr = _rot((u, v), self.rot)
        return (self.x + ur * self.esc, self.y + vr * self.esc)

    def juntas(self):
        P = self.P
        N = (P[0] + _rot((0, -32), self.lean)[0], P[1] + _rot((0, -32), self.lean)[1])
        S, E, W_ = {}, {}, {}
        for side in (-1, 1):
            off = _rot((side * 9.4, 2.0), self.lean)
            S[side] = (N[0] + off[0], N[1] + off[1])
            alvo = self.mao.get(side) or (S[side][0] + side * 3.0, S[side][1] + 28.5)
            E[side], W_[side] = ik(S[side], alvo, 17.0, 15.0, side)
        Hc = _rot((0, -9.6), self.lean)
        Hc = (N[0] + Hc[0], N[1] + Hc[1])
        HJ, K, A = {}, {}, {}
        for side in (-1, 1):
            HJ[side] = (P[0] + side * 4.6, P[1] + 2.0)
            alvo = self.pe.get(side) or (side * 4.6, -2.8)
            K[side], A[side] = ik(HJ[side], alvo, 24.5, 22.5, side)
        return dict(N=N, S=S, E=E, W=W_, H=Hc, HJ=HJ, K=K, A=A)

    def partes(self):
        """Peças como listas de formas em px: cada peça é uma lista de ('poly'|'ell'|'cap', args)."""
        j = self.juntas()
        P, N, Hc = self.P, j['N'], j['H']
        L = self.lean
        torso_rel = [(-7.8, 4), (7.8, 4), (8.4, -2), (7.2, -8), (6.2, -14), (7.4, -20), (10.0, -26),
                     (10.8, -30), (9.6, -33.2), (5.2, -34.2), (0, -34.6), (-5.2, -34.2), (-9.6, -33.2),
                     (-10.8, -30), (-10.0, -26), (-7.4, -20), (-6.2, -14), (-7.2, -8), (-8.4, -2)]
        torso = []
        for x, y in torso_rel:
            rx, ry = _rot((x, y), L)
            torso.append((P[0] + rx, P[1] + ry))
        e = self.esc
        pec = {'tronco': [('poly', [self.px(*p) for p in torso]), ('ell', *self.px(*N), 3.0 * e, 3.0 * e)]}
        N2 = (N[0] + _rot((0, -5), L)[0], N[1] + _rot((0, -5), L)[1])
        pec['pescoco'] = [('cap', self.px(*N), 2.7 * e, self.px(*N2), 2.3 * e)]
        pec['cabeca'] = [('ell', *self.px(*Hc), 5.6 * e, 6.9 * e)]
        pec['braco'], pec['antebraco'], pec['mao'] = [], [], []
        for side in (-1, 1):
            S, E, Wr = j['S'][side], j['E'][side], j['W'][side]
            pec['braco'].append(('cap', self.px(*S), 3.2 * e, self.px(*E), 2.6 * e))
            pec['braco'].append(('ell', *self.px(*S), 3.4 * e, 3.4 * e))
            pec['antebraco'].append(('cap', self.px(*E), 2.5 * e, self.px(*Wr), 2.0 * e))
            ex, ey = Wr[0] - E[0], Wr[1] - E[1]
            L2 = math.hypot(ex, ey) or 1e-6
            tip = (Wr[0] + ex / L2 * 6.0, Wr[1] + ey / L2 * 6.0)
            pec['mao'].append(('cap', self.px(*Wr), 2.1 * e, self.px(*tip), 1.7 * e))
        pec['coxa'], pec['perna'], pec['pe'] = [], [], []
        for side in (-1, 1):
            HJ, K, A = j['HJ'][side], j['K'][side], j['A'][side]
            pec['coxa'].append(('cap', self.px(*HJ), 4.4 * e, self.px(*K), 3.1 * e))
            pec['perna'].append(('cap', self.px(*K), 3.0 * e, self.px(*A), 2.0 * e))
            pec['pe'].append(('ell', *self.px(A[0] + side * 0.6, A[1] + 1.6), 3.4 * e, 1.7 * e))
        return pec

    def formas(self, extras=None):
        """Peças do corpo mais extras já em px (ex.: rabo de cavalo, ferramenta na mão)."""
        pec = self.partes()
        if extras:
            for nome, lista in extras.items():
                pec.setdefault(nome, []).extend(lista)
        return pec

    def mascara(self, q, pec, g=0.0, nomes=None):
        m = q.mascara()
        d = ImageDraw.Draw(m)
        for nome, lista in pec.items():
            if nomes and nome not in nomes:
                continue
            for f in lista:
                if f[0] == 'poly':
                    pts = f[1]
                    if g:
                        cx = sum(p[0] for p in pts) / len(pts)
                        cy = sum(p[1] for p in pts) / len(pts)
                        pts = [(x + (x - cx) / max(1e-6, math.hypot(x - cx, y - cy)) * g,
                                y + (y - cy) / max(1e-6, math.hypot(x - cx, y - cy)) * g) for x, y in pts]
                    m_poly(d, pts)
                elif f[0] == 'ell':
                    m_ell(d, f[1], f[2], f[3] + g, f[4] + g)
                elif f[0] == 'cap':
                    m_cap(d, f[1], f[2] + g, f[3], f[4] + g)
        return m

    def desenha(self, q, modo='sil', cores=None, extras=None, sem=(), bust=None, luz=LUZ, mao_cor=None):
        """modo 'sil': silhueta escura com contorno de luz. modo 'cor': uma máscara por peça."""
        pec = self.formas(extras)
        if modo == 'sil':
            m = self.mascara(q, {k: v for k, v in pec.items() if k not in sem})
            dil = m.filter(ImageFilter.MaxFilter(7))
            borda = ImageChops.subtract(dil, m)
            q.pinta(m.filter(ImageFilter.GaussianBlur(5 * SS)).point(lambda v: int(v * 0.35)), luz, 1.0)
            q.pinta(borda, luz, 0.95)
            q.pinta(m, ESCURO, 1.0)
            if mao_cor:
                mm = self.mascara(q, pec, nomes=('mao',))
                q.pinta(mm, mao_cor, 0.95)
            return
        ordem = ['rabo', 'coxa', 'perna', 'pe', 'tronco', 'braco', 'antebraco', 'mao', 'pescoco', 'cabeca']
        for nome in ordem:
            if nome not in pec or nome in sem:
                continue
            if nome == 'cabeca' and bust is not None:
                continue
            mk = self.mascara(q, pec, nomes=(nome,))
            q.pinta(mk, cores.get(nome, (120, 120, 120)))
        for nome in pec:
            if nome not in ordem and nome not in sem and cores.get(nome):
                q.pinta(self.mascara(q, pec, nomes=(nome,)), cores[nome])
        if bust is not None:
            # busto do retrato (cabeça e ombros, cortado na linha dos ombros: o corpo segue com a mesma camisa)
            bx, by, bw = bust['x'], bust['y'], bust['w']
            im = bust['img']
            tam = (int(round(bw * SS)), int(round(bw * im.height / im.width * SS)))
            im = im.resize(tam, Image.LANCZOS)
            if bust.get('alfa', 1) < 1:
                im.putalpha(im.split()[3].point(lambda v: int(v * bust['alfa'])))
            q.im.paste(im.convert('RGB'), (int(round(bx * SS)), int(round(by * SS))), im.split()[3])


def carregar_busto(caminho, corte=0.84):
    """Busto do jogo (render_retratos.js, NOBG): tira a borda translúcida de 1 px (alfa 34) e corta na linha dos ombros."""
    im = Image.open(caminho).convert('RGBA')
    a = im.split()[3].point(lambda v: 0 if v <= 40 else v)
    im.putalpha(a)
    w, h = im.size
    return im.crop((0, 0, w, int(h * corte)))
