"""Motor de quadros do SISP (PIL + numpy), para os vídeos finais b0 a b5.

Quadro 450x800 em coordenadas lógicas. Desenha-se em 2x (S) e reduz no fim, para a borda sair limpa.
Cada elemento vai numa camada própria (Lienzo.camada) e é composto por cima: assim a transparência
de um traço não apaga o que já está no quadro.

Convenções:
- ângulo positivo = anti-horário (igual ao PIL).
- cores em "#rrggbb" ou tupla (r, g, b[, a]).
- nada aqui sabe de personagem ou caso; isso fica nas cenas (ex.: e5.py).
"""
import functools
import math
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, S = 450, 800, 2
DIR_FONTES = '/usr/share/fonts/truetype/dejavu'
FONTES = {
    'sans': 'DejaVuSans.ttf',
    'sans_b': 'DejaVuSans-Bold.ttf',
    'mono': 'DejaVuSansMono.ttf',
    'mono_b': 'DejaVuSansMono-Bold.ttf',
    'serif': 'DejaVuSerif.ttf',
    'serif_b': 'DejaVuSerif-Bold.ttf',
}


@functools.lru_cache(None)
def fonte(nome, px):
    """Fonte TrueType em tamanho lógico px (o motor multiplica por S)."""
    return ImageFont.truetype(f"{DIR_FONTES}/{FONTES[nome]}", max(1, round(px * S)))


def cor(c, a=None):
    """'#rrggbb' ou tupla -> tupla RGBA. `a` (0..1) sobrescreve a opacidade."""
    if isinstance(c, str):
        h = c.lstrip('#')
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        base = (r, g, b, 255)
    else:
        base = tuple(c) + (255,) * (4 - len(c))
    if a is not None:
        base = base[:3] + (int(round(255 * max(0.0, min(1.0, a)))),)
    return base


class D:
    """Desenho com coordenadas lógicas (450x800). Multiplica por S por dentro."""

    def __init__(self, draw):
        self.d = draw

    @staticmethod
    def _p(pts):
        return [(x * S, y * S) for x, y in pts]

    def poly(self, pts, fill):
        self.d.polygon(self._p(pts), fill=fill)

    def elipse(self, cx, cy, rx, ry, fill=None, contorno=None, largura=1):
        box = [(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S]
        if contorno is None:
            self.d.ellipse(box, fill=fill)
        else:
            self.d.ellipse(box, outline=contorno, width=max(1, round(largura * S)), fill=fill)

    def linha(self, pts, fill, largura=1):
        self.d.line(self._p(pts), fill=fill, width=max(1, round(largura * S)), joint='curve')

    def ret(self, x0, y0, x1, y1, fill=None, contorno=None, largura=1, raio=0):
        box = [x0 * S, y0 * S, x1 * S, y1 * S]
        lw = max(1, round(largura * S)) if contorno else 0
        if raio:
            self.d.rounded_rectangle(box, radius=raio * S, fill=fill, outline=contorno, width=lw)
        else:
            self.d.rectangle(box, fill=fill, outline=contorno, width=lw)

    def texto(self, x, y, s, nome, px, fill, anc='ls'):
        self.d.text((x * S, y * S), s, font=fonte(nome, px), fill=fill, anchor=anc)

    def texto_esp(self, x, y, s, nome, px, fill, esp=2.0):
        """Texto centrado em x com espaçamento entre letras esp (lógico); baseline em y."""
        f = fonte(nome, px)
        larg = sum(f.getlength(c) for c in s) + esp * S * (len(s) - 1)
        cx = x * S - larg / 2
        for c in s:
            self.d.text((cx, y * S), c, font=f, fill=fill, anchor='ls')
            cx += f.getlength(c) + esp * S


class Lienzo:
    """Quadro opaco (ou transparente, para sprites) com camadas e composição."""

    def __init__(self, fundo=(0, 0, 0), transparente=False, w=W, h=H):
        """w, h: tamanho lógico (quadro inteiro por padrão; sprites pedem o seu)."""
        base = (0, 0, 0, 0) if transparente else cor(fundo)
        self.w, self.h = w, h
        self.img = Image.new('RGBA', (w * S, h * S), base)

    def camada(self, fn, desfoque=0):
        """Desenha numa camada nova com fn(D) e compõe por cima. desfoque em unidades lógicas."""
        cam = Image.new('RGBA', self.img.size, (0, 0, 0, 0))
        fn(D(ImageDraw.Draw(cam)))
        if desfoque:
            cam = cam.filter(ImageFilter.GaussianBlur(desfoque * S))
        self.img.alpha_composite(cam)
        return self

    def sprite(self, spr, cx, cy, w=None, ang=0, alpha=1.0):
        """Cola um sprite RGBA centrado em (cx, cy) lógicos. w = largura lógica final."""
        im = spr
        if w is not None:
            h = im.height * w / im.width
            im = im.resize((max(1, round(w * S)), max(1, round(h * S))), Image.LANCZOS)
        if ang:
            im = im.rotate(ang, resample=Image.BICUBIC, expand=True)
        if alpha < 1.0:
            im = escala_alfa(im, alpha)
        colar(self.img, im, cx * S - im.width / 2, cy * S - im.height / 2)
        return self

    def para_quadro(self):
        return self.img.resize((W, H), Image.LANCZOS).convert('RGB')


def escala_alfa(im, f):
    im = im.copy()
    a = im.split()[3].point(lambda v: int(v * f))
    im.putalpha(a)
    return im


def colar(dst, src, x, y):
    """alpha_composite de src em dst na posição (x, y), com recorte se sair da tela."""
    x, y = int(round(x)), int(round(y))
    e, t = max(0, -x), max(0, -y)
    d_, b_ = min(src.width, dst.width - x), min(src.height, dst.height - y)
    if d_ <= e or b_ <= t:
        return
    parte = src.crop((e, t, d_, b_))
    regiao = dst.crop((x + e, y + t, x + d_, y + b_))
    regiao.alpha_composite(parte)
    dst.paste(regiao, (x + e, y + t))


def fundo_v(c1, c2):
    """Gradiente vertical opaco de c1 (topo) a c2 (base)."""
    a, b = np.array(cor(c1)[:3], float), np.array(cor(c2)[:3], float)
    t = np.linspace(0, 1, H * S)[:, None, None]
    rgb = a * (1 - t) + b * t
    arr = np.broadcast_to(rgb, (H * S, W * S, 3))
    out = np.concatenate([arr, np.full((H * S, W * S, 1), 255.0)], axis=2)
    return Image.fromarray(out.astype(np.uint8), 'RGBA')


@functools.lru_cache(None)
def _mascara_vinheta(forca):
    y, x = np.mgrid[0:H * S, 0:W * S].astype(float)
    cx, cy = W * S / 2, H * S * 0.47
    r = np.sqrt(((x - cx) / (W * S * 0.62)) ** 2 + ((y - cy) / (H * S * 0.64)) ** 2)
    a = np.clip((r - 0.62) / 0.62, 0, 1) ** 1.5 * forca
    return Image.fromarray((a * 255).astype(np.uint8), 'L')


def vinheta(lz, forca=0.7):
    """Escurece as bordas (vinheta de cena)."""
    preto = Image.new('RGBA', lz.img.size, (0, 0, 0, 255))
    preto.putalpha(_mascara_vinheta(round(forca, 3)))
    lz.img.alpha_composite(preto)
    return lz


def feixe(lz, x_topo, y_topo, x_base_e, x_base_d, y_base, c, a, desfoque=10):
    """Cone de luz vindo do alto (desfocado)."""
    def f(d):
        d.poly([(x_topo - 1, y_topo), (x_topo + 1, y_topo), (x_base_d, y_base), (x_base_e, y_base)],
               fill=cor(c, a))
    return lz.camada(f, desfoque=desfoque)


@functools.lru_cache(None)
def _particulas(n, seed, larg, alt):
    rng = random.Random(seed)
    return [(rng.uniform(0, larg), rng.uniform(0, alt), rng.uniform(0.5, 1.5),
             rng.uniform(0.3, 1.0), rng.uniform(0, 6.283)) for _ in range(n)]


def poeira(lz, t, n=40, seed=1, c=(255, 236, 190), vel=5.0):
    """Partículas de poeira no ar (sobem devagar, piscam)."""
    pts = _particulas(n, seed, W, H)

    def f(d):
        for x0, y0, r, k, ph in pts:
            y = (y0 - vel * t * (0.4 + k)) % H
            x = x0 + math.sin(t * 0.6 + ph) * 5
            a = 0.25 + 0.35 * (0.5 + 0.5 * math.sin(t * 1.3 + ph))
            d.elipse(x, y, r * 0.9, r * 0.9, fill=cor(c, a * k))
    return lz.camada(f)


def persianas(lz, passo=52, altura=24, a=0.45, deslocamento=0.0, c=(0, 0, 0)):
    """Faixas horizontais de sombra (persianas), sobre todo o quadro."""
    def f(d):
        y = -passo + (deslocamento % passo)
        while y < H:
            d.ret(0, y, W, y + altura, fill=cor(c, a))
            y += passo
    return lz.camada(f)


def flash(lz, a):
    """Lampejo branco de intensidade a (0..1)."""
    if a <= 0:
        return lz
    return lz.camada(lambda d: d.ret(0, 0, W, H, fill=cor('#ffffff', a)))


def linhas_altura(lz, y_base, z, cy, passo=40, topo=-400, c='#3d6a8c', a=0.5):
    """Linhas de altura da parede (plano de fila): horizontais, em coordenadas do mundo."""
    def f(d):
        wy = -passo
        while wy >= topo:
            sy = wy * z + y_base
            if -5 < sy < H + 5:
                d.linha([(0, sy), (W, sy)], fill=cor(c, a), largura=1)
            wy -= passo
    return lz.camada(f)


def para_rgb(im):
    return im.resize((W, H), Image.LANCZOS).convert('RGB')


def salva_quadros(fn, n, pasta, fps=24):
    """Gera n quadros com fn(i, t) -> Image RGB (450x800) e grava f0000.png... em pasta."""
    import os
    os.makedirs(pasta, exist_ok=True)
    for i in range(n):
        im = fn(i, i / fps)
        im.save(os.path.join(pasta, f"f{i:04d}.png"))
    return n


def ease(u):
    """Suavização em S (entra e sai devagar)."""
    u = max(0.0, min(1.0, u))
    return u * u * (3 - 2 * u)


def passo_t(t, t0, t1):
    """0 antes de t0, 1 depois de t1, rampa suave entre."""
    if t1 <= t0:
        return 1.0 if t >= t1 else 0.0
    return ease((t - t0) / (t1 - t0))


def lerp(a, b, u):
    return a + (b - a) * u
