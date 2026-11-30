#!/usr/bin/env python3
"""Capa e intro dos casos no padrão do SISP.

O chat de imagens entrega a cena SEM texto. Este script aplica o tom noir e escreve
os textos com a mesma fonte e as mesmas etiquetas das capas antigas.

Capa (600 x 900, .webp):
  python3 tools/capa.py capa CENA.webp SAIDA.webp --tipo comum|rapido --titulo "O Número Novo" --local "Casa da Dona Lurdes"

Intro dos casos comuns (450 x 800, 24 fps, cerca de 9,6 s; gera .mp4 e o pôster .jpg):
  python3 tools/capa.py intro CENA.webp assets/v/c7_intro --titulo "O Número Novo" --num "Inquérito nº 412" --local "Casa da Dona Lurdes"

Precisa de Pillow e ffmpeg. Fontes: DejaVu Serif Bold (título) e DejaVu Sans (etiquetas).
"""
import argparse, os, subprocess, tempfile
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

FD = '/usr/share/fonts/truetype/dejavu/'
SERIF_B = FD + 'DejaVuSerif-Bold.ttf'
SANS = FD + 'DejaVuSans.ttf'
SANS_B = FD + 'DejaVuSans-Bold.ttf'
CREME = (241, 233, 214)
CINZA = (138, 143, 152)
TAG = {'comum': ('CASO COMUM', (224, 166, 64), (42, 32, 16)),
       'rapido': ('CASO RÁPIDO', (60, 200, 180), (14, 42, 42)),
       'tempo': ('LINHA DO TEMPO', (167, 139, 250), (30, 24, 52))}


def cobre(im, w, h, zoom=1.0, foco=(.5, .5)):
    """Recorta e redimensiona a imagem para cobrir w x h (como object-fit: cover)."""
    iw, ih = im.size
    s = max(w / iw, h / ih) * zoom
    nw, nh = iw * s, ih * s
    x = (nw - w) * foco[0]
    y = (nh - h) * foco[1]
    return im.resize((round(nw), round(nh)), Image.LANCZOS).crop((round(x), round(y), round(x) + w, round(y) + h))


def noir(im):
    """Tom noir: menos saturação, mais contraste, vinheta e base escura para o texto."""
    im = ImageEnhance.Color(im.convert('RGB')).enhance(.72)
    im = ImageEnhance.Contrast(im).enhance(1.12)
    im = ImageEnhance.Brightness(im).enhance(.88)
    w, h = im.size
    m = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(m)
    for i in range(60):  # vinheta
        d.rectangle((i * w / 160, i * h / 160, w - i * w / 160, h - i * h / 160), outline=int(150 * (1 - i / 60) ** 2))
    m = m.filter(ImageFilter.GaussianBlur(w / 20))
    g = Image.new('L', (1, h))  # base escura (último terço), como nas capas antigas
    for y in range(h):
        t = max(0, (y / h - .55) / .45)
        g.putpixel((0, y), int(255 * min(1, t * 1.15) ** 1.4))
    g = g.resize((w, h))
    escuro = Image.new('RGB', (w, h), (8, 9, 12))
    im = Image.composite(escuro, im, m)
    return Image.composite(escuro, im, g)


def espaco(d, xy, txt, font, fill, sp, anchor_center=True):
    """Texto com espaçamento entre letras, centralizado em x."""
    larg = sum(d.textlength(c, font=font) for c in txt) + sp * (len(txt) - 1)
    x, y = xy
    if anchor_center:
        x -= larg / 2
    for c in txt:
        d.text((x, y), c, font=font, fill=fill, anchor='lm')
        x += d.textlength(c, font=font) + sp
    return larg


def linhas(d, titulo, font, maxw):
    if d.textlength(titulo, font=font) <= maxw:
        return [titulo]
    p = titulo.split()
    melhor = None
    for i in range(1, len(p)):
        a, b = ' '.join(p[:i]), ' '.join(p[i:])
        m = max(d.textlength(a, font=font), d.textlength(b, font=font))
        if melhor is None or m < melhor[0]:
            melhor = (m, [a, b])
    return melhor[1]


def textos(im, titulo, local, tipo=None, num=None, alpha=1.0, k=1.0, seg=None):
    """Escreve cabeçalho, etiqueta (ou número do inquérito), título e local. k = escala.
    seg = largura visível (na intro, o celular corta as laterais do vídeo)."""
    w, h = im.size
    seg = seg or (w - 70 * k)
    cam = Image.new('RGBA', im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(cam)
    a = lambda c, o=1: c + (int(255 * alpha * o),)
    espaco(d, (w / 2, 42 * k), 'SISP · SISTEMA DE INVESTIGAÇÃO POLICIAL', ImageFont.truetype(SANS, round(10 * k)), a((150, 155, 164)), 2.8 * k if seg > w * .8 else 1.2 * k)
    ft = ImageFont.truetype(SERIF_B, round(40 * k))
    L = linhas(d, titulo, ft, seg)
    lh = 46 * k
    y_loc = h - 19 * k
    y_ult = y_loc - 68 * k
    ys = [y_ult - lh * (len(L) - 1 - i) for i in range(len(L))]
    for t, y in zip(L, ys):
        d.text((w / 2, y), t, font=ft, fill=a(CREME), anchor='mm')
    espaco(d, (w / 2, y_loc), local.upper(), ImageFont.truetype(SANS, round(13 * k)), a((160, 160, 166)), 3 * k)
    y_tag = ys[0] - 75 * k
    if tipo:
        rot, cor, fundo = TAG[tipo]
        f = ImageFont.truetype(SANS_B, round(14 * k))
        larg = sum(d.textlength(c, font=f) for c in rot) + 4 * k * (len(rot) - 1)
        bw, bh = larg + 44 * k, 38 * k
        d.rounded_rectangle((w / 2 - bw / 2, y_tag - bh / 2, w / 2 + bw / 2, y_tag + bh / 2), radius=bh / 2, fill=a(fundo, .92), outline=a(cor), width=max(1, round(1.5 * k)))
        espaco(d, (w / 2, y_tag), rot, f, a(cor), 4 * k)
    if num:
        espaco(d, (w / 2, y_tag + 6 * k), num.upper(), ImageFont.truetype(SANS_B, round(11 * k)), a((150, 150, 210)), 2.6 * k)
        d.line((w / 2 - 44 * k, y_tag + 20 * k, w / 2 + 44 * k, y_tag + 20 * k), fill=a((150, 150, 210), .5), width=1)
    return Image.alpha_composite(im.convert('RGBA'), cam).convert('RGB')


def capa(a):
    im = cobre(Image.open(a.cena).convert('RGB'), 600, 900, foco=(a.fx, a.fy))
    im = im if a.pronta else noir(im)
    textos(im, a.titulo, a.local, tipo=a.tipo).save(a.saida, 'WEBP', quality=88, method=6)


def intro(a):
    W, H, FPS, DUR = 450, 800, 24, 9.6
    base = Image.open(a.cena).convert('RGB')
    with tempfile.TemporaryDirectory() as tmp:
        n = int(FPS * DUR)
        for i in range(n):
            t = i / FPS
            z = 1.0 + .07 * (t / DUR)  # aproximação lenta
            fr = noir(cobre(base, W, H, zoom=z, foco=(a.fx, a.fy)))
            al = min(1, max(0, (t - 5.4) / .9))  # o título aparece aos 5,4 s
            fr = textos(fr, a.titulo, a.local, num=a.num, alpha=al, k=.75, seg=W * .7)
            if t < .6:
                fr = Image.blend(Image.new('RGB', (W, H)), fr, t / .6)
            if t > DUR - .7:
                fr = Image.blend(fr, Image.new('RGB', (W, H)), (t - (DUR - .7)) / .7 * .65)
            fr.save(f'{tmp}/{i:04d}.png')
            if i == round(FPS * 3):
                fr.save(a.saida + '.jpg', quality=86)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/%04d.png', '-c:v', 'libx264',
                        '-pix_fmt', 'yuv420p', '-profile:v', 'main', '-crf', '30', '-movflags', '+faststart', '-an', a.saida + '.mp4'], check=True)


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('modo', choices=['capa', 'intro'])
    p.add_argument('cena')
    p.add_argument('saida')
    p.add_argument('--titulo', required=True)
    p.add_argument('--local', required=True)
    p.add_argument('--tipo', choices=['comum', 'rapido', 'tempo'], default='comum')
    p.add_argument('--num', default='')
    p.add_argument('--pronta', action='store_true', help='a cena já veio em tom noir: só escreve o texto')
    p.add_argument('--fx', type=float, default=.5, help='foco horizontal do recorte (0 a 1)')
    p.add_argument('--fy', type=float, default=.5, help='foco vertical do recorte (0 a 1)')
    a = p.parse_args()
    capa(a) if a.modo == 'capa' else intro(a)
