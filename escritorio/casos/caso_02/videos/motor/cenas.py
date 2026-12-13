#!/usr/bin/env python3
"""Vídeos finais do caso 02 (e5, A Noite do Farol Branco): b0 a b5, 450 x 800, 24 fps.

  b0  fila de reconhecimento (9 s, 216 quadros): seis suspeitos com busto do jogo, na sala da lanterna,
      feixes de luz; a câmera anda pela fila e chega à Dora (3ª da fila)
  b1  prisão (8,2 s, 197 quadros): close da Dora com suor, lampejo, polaroid com PRESO
  b2  22h14, rádio do farol (7 s): o Capitão na lanterna, rádio em círculo laranja
  b3  22h30, baixa-mar no túnel (7 s): Dora e o Capitão no túnel, porta em círculo, maré baixa (0,20 m)
  b4  22h45 a 23h31, escada de serviço (7 s): Dora de luvas laranja puxa o cabo do guincho; luvas em círculo
  b5  00h00 e 00h25, casa de máquinas (9 s): Dora em cores aperta DESLIGA; a luz volta; registro da chave

Regras (CHECKLIST, briefings, guia 11): laranja só no círculo da prova e nas luvas; terço de baixo vazio
(y > 533, legenda do jogo); tudo importante nos 80% centrais; sem texto de cena (só números da fila e a ficha
da prisão); retratos do jogo (render_retratos.js); provas do jogo (provas_render.js); sem ano real.

Uso: python3 cenas.py b0 --saida <pasta_de_quadros> [--amostra 0.5,4.0]
     (cada quadro sai como f0000.png, f0001.png ... para frames_para_mp4.py)
"""
import argparse
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter  # noqa: E402

from base import (AMBAR, FPS, H, H2, LUZ, SS, W, W2, Quadro, carregar_busto, circulo,  # noqa: E402
                  clamp, cone_luz, faixa, fundo_vazio, fonte, halo, kf, lerp, linhas_horiz, m_poly,
                  ease, poeira, prog, sprite, Pessoa, rgb)

INS = os.path.join(HERE, 'insumos')
RET = os.path.join(INS, 'ret')
PROVA = os.path.join(INS, 'provas')
ORDEM_FILA = ['graca', 'lauro', 'dora', 'irene', 'gastao', 'bernardo']
CULPADA = 2
LARANJA_LUVA = (255, 138, 42)
PELE = (185, 130, 92)
CAMISA = (143, 185, 207)
CALCA = (30, 40, 55)
SAPATO = (12, 14, 18)
CREME = (239, 231, 212)


def _cache(fn):
    memo = {}

    def g(*a):
        if a not in memo:
            memo[a] = fn(*a)
        return memo[a]
    return g


@_cache
def busto(pid, corte=1.0):
    return carregar_busto(os.path.join(RET, f'{pid}_busto_600.png'), corte)


@_cache
def retrato(pid):
    return Image.open(os.path.join(RET, f'{pid}_600.png')).convert('RGBA')


@_cache
def prova(nome, largura):
    return sprite(os.path.join(PROVA, f'{nome}.png'), largura)


def spr_logico(im, largura):
    h = largura * im.height / im.width
    return im.resize((int(largura * SS), int(h * SS)), Image.LANCZOS)


def _aclara(im, f):
    """Escurece/clareia só a cor de um RGBA, preservando alfa."""
    rgb_ = ImageEnhance.Brightness(im.convert('RGB')).enhance(f)
    rgb_.putalpha(im.split()[3])
    return rgb_


# ---------- sprites da prisão e da fila (feitos uma vez) ----------

@_cache
def placa(num, largura=20.0):
    """Plaquinha numerada da fila: creme claro, número escuro (como na fila de referência)."""
    w, h = largura * SS, largura * 0.75 * SS
    im = Image.new('RGBA', (int(w), int(h)), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], radius=2.5 * SS, fill=CREME + (255,))
    f = fonte('mono_b', 12)
    d.text((w / 2, h / 2), str(num), font=f, fill=(20, 20, 20, 255), anchor='mm')
    return im


@_cache
def polaroid_base():
    """Polaroid em branco de 300 x 380 (lógico): foto quadrada, legenda embaixo, margem larga."""
    w, h = 300 * SS, 380 * SS
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, w - 1, h - 1], radius=4 * SS, fill=(244, 240, 228, 255))
    return im


def polaroid(pid, nome, cargo, inq):
    base = polaroid_base().copy()
    foto = spr_logico(retrato(pid), 262)
    base.paste(foto.convert('RGB'), (19 * SS, 18 * SS), foto.split()[3])
    d = ImageDraw.Draw(base)
    d.text((150 * SS, 300 * SS), inq, font=fonte('mono', 10.5), fill=(96, 96, 96, 255), anchor='mm')
    d.text((150 * SS, 328 * SS), nome, font=fonte('sans_b', 21), fill=(22, 22, 22, 255), anchor='mm')
    d.text((150 * SS, 352 * SS), cargo, font=fonte('mono', 9.6), fill=(70, 70, 70, 255), anchor='mm')
    return base


@_cache
def carimbo(texto='PRESO'):
    w, h = 150 * SS, 56 * SS
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    cor = (179, 38, 30, 236)
    d.rounded_rectangle([3 * SS, 3 * SS, w - 3 * SS, h - 3 * SS], radius=6 * SS, outline=cor, width=4 * SS)
    d.rounded_rectangle([10 * SS, 10 * SS, w - 10 * SS, h - 10 * SS], radius=3 * SS, outline=(179, 38, 30, 170), width=1 * SS)
    d.text((w / 2, h / 2 + 1 * SS), texto, font=fonte('mono_b', 30), fill=cor, anchor='mm')
    return im


def rabo_dora(pessoa, esc):
    """Rabo de cavalo da Dora (silhueta): sai de trás da cabeça e cai para a direita."""
    j = pessoa.juntas()
    hx, hy = pessoa.px(*j['H'])
    return [('cap', (hx + 4.2 * esc * 0.5, hy - 1.5 * esc), 2.0 * esc * 0.5, (hx + 10.5 * esc * 0.5, hy + 8.5 * esc * 0.5), 1.1 * esc * 0.5)]


# ---------- fundos ----------

@_cache
def fundo_b0():
    arr = fundo_vazio((13, 21, 36), (5, 8, 14))
    halo(arr, 225, -70, 470, (52, 92, 128), 0.42)
    halo(arr, 225, 40, 240, (34, 58, 84), 0.25)
    linhas_horiz(arr, [96 + i * 44 for i in range(10)], (60, 96, 128), 0.10)
    faixa(arr, 476, 800, (4, 6, 10), 0.55)
    faixa(arr, 476, 478, (60, 90, 118), 0.55)
    return Quadro(arr).im


def _feixe_lanterna(q, t):
    """Três feixes do lanternim que giram devagar, do topo até a fila."""
    ap = (225, -70)
    for k, cor_a in ((-1, 0.09), (0, 0.13), (1, 0.08)):
        th = math.pi / 2 + k * 0.17 + 0.06 * math.sin(2 * math.pi * t / 9.0 + k)
        cx = ap[0] + 760 * math.cos(th)
        cy = ap[1] + 760 * math.sin(th)
        nx, ny = -math.sin(th), math.cos(th)
        wdt = 46 + 8 * k
        from base import feixe
        feixe(q, ap, (cx - nx * wdt, cy - ny * wdt), (cx + nx * wdt, cy + ny * wdt), LUZ, cor_a, desfoque=7, fim=0.3)


def frame_b0(t):
    q = Quadro(fundo_b0().copy())
    _feixe_lanterna(q, t)

    # câmera: anda devagar pela fila e chega à culpada
    if t < 3.6:
        cx, cy, s = kf(t, [(0, 236), (3.6, 225)]), 305.0, 1.0
    else:
        u = ease(prog(t, 3.6, 7.6))
        cx, cy, s = lerp(225, 190, u), lerp(305, 300, u), lerp(1.0, 2.3, u)

    def sx(x):
        return (x - cx) * s + 225

    def sy(y):
        return (y - cy) * s + 330

    dim_outros = ease(prog(t, 4.0, 4.8))
    for i, pid in enumerate(ORDEM_FILA):
        wx = 225 + (i - 2.5) * 70
        bu = busto(pid, 1.0)
        tam = 70 * s
        im = bu.resize((int(tam * SS), int(tam * bu.height / bu.width * SS)), Image.LANCZOS)
        if i != CULPADA:
            im = _aclara(im, 1 - 0.55 * dim_outros)
        x, y = sx(wx - 35), sy(270)
        q.im.paste(im.convert('RGB'), (int(round(x * SS)), int(round(y * SS))), im.split()[3])
        pl = placa(i + 1)
        q.cola(pl, sx(wx), sy(352), esc=s * 1.0, a=1.0)

    if t >= 3.9:
        xc = sx(225 + (CULPADA - 2.5) * 70)
        cone_luz(q, (xc, sy(-60)), (xc, sy(300), 38 * s), 60, LUZ, 0.24 * ease(prog(t, 3.9, 4.6)))
    if t >= 4.6:
        xc = sx(225 + (CULPADA - 2.5) * 70)
        circulo(q, xc, sy(305), 46 * s, p=1.0, a=0.95 * ease(prog(t, 4.6, 5.1)))
    poeira(q, t, 50, 11, a=0.5)
    return q.final()


# ---- b1: prisão ----

@_cache
def fundo_b1():
    arr = fundo_vazio((15, 21, 33), (6, 9, 15))
    q = Quadro(arr)
    # persianas: faixas de luz diagonal e lâminas escuras
    m = q.mascara()
    d = ImageDraw.Draw(m)
    for k in range(-3, 9):
        x0 = k * 70
        d.polygon([(x0 * SS, 0), ((x0 + 30) * SS, 0), ((x0 + 30 + 260) * SS, H2), ((x0 + 260) * SS, H2)], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(3 * SS)).point(lambda v: int(v * 0.12))
    q.pinta(m, AMBAR_CLARO, 1.0)
    return q.im.copy()


AMBAR_CLARO = (255, 214, 150)


def _gota(q, x, y, esc=1.0, a=1.0):
    """Gota de suor: lágrima azulada com brilho (o rosto não muda)."""
    w, h = 9 * SS * esc, 14 * SS * esc
    im = Image.new('RGBA', (int(w), int(h)), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([0, h * 0.42, w, h], fill=(150, 210, 255, 240))
    d.polygon([(w / 2, 0), (w * 0.08, h * 0.55), (w * 0.92, h * 0.55)], fill=(150, 210, 255, 240))
    d.ellipse([w * 0.2, h * 0.58, w * 0.42, h * 0.8], fill=(255, 255, 255, 170))
    q.cola(im, x, y, a=a)


def frame_b1(t):
    q = Quadro(fundo_b1().copy())
    if t < 4.4:
        s = lerp(1.22, 1.0, ease(prog(t, 0, 2.8)))
        sz = 430 * s
        bx, by = 225 - sz / 2, 330 - sz / 2
        ph = spr_logico(retrato('dora'), sz)
        q.cola(ph, 225, 330)
        # suor nas têmporas
        if t >= 0.9:
            dy = 16 * ease(prog(t, 0.9, 2.4))
            _gota(q, bx + sz * 0.315, by + sz * 0.31 + dy, esc=s * 0.8, a=0.95 * prog(t, 0.9, 1.2))
        if t >= 1.9:
            dy = 12 * ease(prog(t, 1.9, 3.0))
            _gota(q, bx + sz * 0.685, by + sz * 0.29 + dy, esc=s * 0.7, a=0.9 * prog(t, 1.9, 2.2))
        if t < 3.2:
            pass
    # lampejo branco
    if t >= 3.3:
        a = prog(t, 3.3, 3.55) * (1 - prog(t, 3.55, 4.4)) if t < 4.4 else 0
        q.velar(0.95 * a)
    if t >= 4.4:
        u = ease(prog(t, 4.4, 5.5))
        cy = lerp(-150, 300, u)
        ang = lerp(9, -2, u)
        cola = polaroid('dora', 'Dora Falcão', 'Técnica em sinalização náutica', 'Inquérito nº 05')
        q.cola(cola, 225, cy, ang=ang, a=min(1.0, prog(t, 4.4, 4.7)))
    if t >= 6.2:
        e = lerp(1.8, 1.0, ease(prog(t, 6.2, 6.7)))
        q.cola(carimbo('PRESO'), 286, 362, ang=-14, esc=e, a=0.92 * prog(t, 6.2, 6.5))
    poeira(q, t, 28, 21, a=0.4)
    return q.final()


# ---- b2 a b4: silhuetas ----

@_cache
def fundo_lanterna():
    arr = fundo_vazio((12, 22, 38), (6, 10, 18))
    halo(arr, 380, 80, 260, (30, 52, 78), 0.30)
    faixa(arr, 500, 800, (9, 14, 22), 0.8)
    faixa(arr, 500, 501.5, (50, 74, 98), 0.45)
    return Quadro(arr).im


def _anel_lente(q):
    m = q.mascara()
    d = ImageDraw.Draw(m)
    for r in (84, 118, 152, 186):
        d.ellipse([(380 - r) * SS, (80 - r) * SS, (380 + r) * SS, (80 + r) * SS], outline=255, width=2 * SS)
    q.pinta(m.point(lambda v: int(v * 0.16)), (150, 190, 220), 1.0)


def frame_b2(t):
    q = Quadro(fundo_lanterna().copy())
    _anel_lente(q)
    th = 2.92 + 0.12 * math.sin(2 * math.pi * t / 7.0)
    ap = (380, 80)
    bx, by = ap[0] + 640 * math.cos(th), ap[1] + 640 * math.sin(th)
    nx, ny = -math.sin(th), math.cos(th)
    from base import feixe
    feixe(q, ap, (bx - nx * 70, by - ny * 70), (bx + nx * 70, by + ny * 70), LUZ, 0.15, desfoque=8, fim=0.4)

    cap = Pessoa(300, 520, 3.9, lean=3, mao={1: (9.0, -62)})
    cap.desenha(q, 'sil')

    if t >= 3.2:
        q.pinta(Image.new('L', (W2, H2), 255), (0, 0, 0), 0.22 * ease(prog(t, 3.2, 3.7)))
    p = prova('radio', 222)
    q.cola(p, 130, 330, a=ease(prog(t, 0.0, 0.8)))
    circulo(q, 130, 330, 120, p=ease(prog(t, 3.2, 3.9)), a=1.0)
    poeira(q, t, 40, 31, a=0.45)
    return q.final()


@_cache
def fundo_tunel():
    arr = fundo_vazio((12, 17, 26), (5, 8, 13))
    q = Quadro(arr)
    d_teto = [(0, 40), (450, 40), (300, 200), (150, 200)]
    m = q.mascara()
    d = ImageDraw.Draw(m)
    m_poly(d, d_teto)
    q.pinta(m, (16, 24, 36), 1.0)
    for pts, cor in (([(0, 40), (150, 200), (150, 430), (0, 520)], (22, 32, 46)),
                     ([(450, 40), (300, 200), (300, 430), (450, 520)], (20, 29, 42)),
                     ([(150, 200), (300, 200), (300, 430), (150, 430)], (8, 12, 18))):
        m = q.mascara()
        m_poly(ImageDraw.Draw(m), pts)
        q.pinta(m, cor, 1.0)
    # tijolos: linhas diagonais leves nas paredes
    m = q.mascara()
    d = ImageDraw.Draw(m)
    for k in range(-2, 12):
        y = 60 + k * 30
        d.line([(0, y * SS), (150 * SS, (y + 90) * SS)], fill=255, width=SS)
        d.line([(450 * SS, y * SS), (300 * SS, (y + 90) * SS)], fill=255, width=SS)
    q.pinta(m.point(lambda v: int(v * 0.12)), (120, 160, 190), 1.0)
    # água no chão do túnel: a maré baixa, nível 0,20 m
    m = q.mascara()
    m_poly(ImageDraw.Draw(m), [(0, 430), (450, 430), (450, 540), (0, 540)])
    q.pinta(m, (16, 30, 42), 1.0)
    return q.im.copy()


def frame_b3(t):
    q = Quadro(fundo_tunel().copy())
    # medidor da maré na parede direita: 0,00 m embaixo; a linha tracejada é o limite de 0,30 m
    d = ImageDraw.Draw(q.im)
    x0, y0, y1 = 408 * SS, 230 * SS, 470 * SS
    d.rectangle([x0, y0, x0 + 14 * SS, y1], fill=(24, 34, 46))
    for k in range(0, 25):
        yy = (470 - k * 10) * SS
        d.line([(x0, yy), (x0 + (8 if k % 5 else 13) * SS, yy)], fill=(120, 150, 175), width=SS)
    nivel_020 = 470 - 20 * 0.96   # 0,20 m: 9,6 px por cm
    d.rectangle([x0, nivel_020 * SS, x0 + 14 * SS, y1], fill=(40, 96, 128))
    lim = 470 - 30 * 0.96
    for xx in range(int(x0), int(x0 + 14 * SS), 4):
        d.line([(xx, lim * SS), (xx + 2, lim * SS)], fill=(120, 220, 255), width=SS)
    # ondinhas da água
    for k in range(6):
        y = 448 + k * 9
        amp = 1.2 + 0.4 * math.sin(t * 2 + k)
        pts = [(x * SS, (y + amp * math.sin(0.12 * x + t * 2.1 + k)) * SS) for x in range(0, 452, 12)]
        d.line(pts, fill=(60, 92, 116), width=SS)
    # a porta do túnel, ao fundo (prova em destaque)
    q.cola(prova('porta', 206), 225, 300, a=1.0)
    # corpo deitado no chão do túnel (silhueta, sem rosto)
    corpo = Pessoa(56, 484, 1.8, rot=90)
    corpo.desenha(q, 'sil')
    # Dora: sobe a chave inglesa, golpeia e abaixa
    mao = {1: kf(t, [(0, (12, -44)), (1.8, (12, -44)), (2.9, (2, -110)), (3.4, (-9, -38)), (7, (-8, -40))]),
           -1: (-12, -40)}
    chave = []
    dora = Pessoa(372, 480, 3.0, mao=mao)
    j = dora.juntas()
    Wd = j['W'][1]
    Ed = j['E'][1]
    ux, uy = Wd[0] - Ed[0], Wd[1] - Ed[1]
    L = math.hypot(ux, uy) or 1
    ponta = (Wd[0] + ux / L * 13, Wd[1] + uy / L * 13)
    p0, p1 = dora.px(*Wd), dora.px(*ponta)
    chave.append(('cap', p0, 1.1 * 3.0, p1, 1.1 * 3.0))
    chave.append(('ell', p1[0], p1[1], 2.6 * 3.0 / 2, 1.5 * 3.0))
    dora.desenha(q, 'sil', extras={'mao': chave, 'rabo': rabo_dora(dora, 3.0)})
    if t >= 4.2:
        circulo(q, 225, 300, 128, p=ease(prog(t, 4.2, 4.9)), a=1.0)
    poeira(q, t, 34, 41, a=0.4)
    return q.final()


@_cache
def fundo_escada():
    arr = fundo_vazio((12, 16, 26), (5, 8, 13))
    halo(arr, 400, 40, 230, (70, 90, 110), 0.22)
    q = Quadro(arr)
    m = q.mascara()
    d = ImageDraw.Draw(m)
    for k in range(8):
        x0, y0 = 262 + k * 24, 520 - k * 40
        d.polygon([((x0) * SS, y0 * SS), ((x0 + 46) * SS, y0 * SS), ((x0 + 46) * SS, (y0 + 10) * SS), (x0 * SS, (y0 + 10) * SS)], fill=255)
    q.pinta(m, (34, 44, 58), 1.0)
    d = ImageDraw.Draw(q.im)
    for k in range(8):
        x0, y0 = 262 + k * 24, 520 - k * 40
        d.line([(x0 * SS, y0 * SS), ((x0 + 46) * SS, y0 * SS)], fill=(84, 104, 126), width=2 * SS)
    # corrimão de serviço: uma linha por degrau
    d.line([(262 * SS, 510 * SS), (430 * SS, 190 * SS)], fill=(60, 76, 96), width=2 * SS)
    # lama seca nos degraus de baixo
    for x, y in ((300, 500), (320, 500), (340, 462), (348, 462)):
        d.ellipse([x * SS, y * SS, (x + 14) * SS, (y + 5) * SS], fill=(92, 70, 40))
    return q.im.copy()


def frame_b4(t):
    q = Quadro(fundo_escada().copy())
    # cabo do guincho: sobe do alto à direita até as mãos da Dora
    mao = {1: kf(t, [(0, (8, -74)), (1.4, (8, -74)), (4.6, (7, -58)), (6.5, (7, -56))]),
           -1: kf(t, [(0, (-3, -70)), (1.4, (-3, -70)), (4.6, (-3, -54)), (6.5, (-3, -52))])}
    dora = Pessoa(296, 520, 3.2, mao=mao, lean=2)
    j = dora.juntas()
    topo = (430, -2)
    mp = dora.px(*j['W'][1])
    d = ImageDraw.Draw(q.im)
    d.line([(topo[0] * SS, topo[1] * SS), (mp[0] * SS, mp[1] * SS)], fill=(110, 130, 150), width=2 * SS)
    dora.desenha(q, 'sil', mao_cor=LARANJA_LUVA, extras={'rabo': rabo_dora(dora, 3.2)})
    # luvas laranja: o círculo vai para a prova das luvas
    q.cola(prova('luvas', 210), 138, 318, a=ease(prog(t, 0.0, 0.8)))
    circulo(q, 138, 318, 118, p=ease(prog(t, 4.2, 4.9)), a=1.0)
    poeira(q, t, 30, 51, a=0.4)
    return q.final()


# ---- b5: máquinas ----

@_cache
def fundo_maquinas():
    arr = fundo_vazio((22, 30, 40), (10, 14, 20))
    q = Quadro(arr)
    m = q.mascara()
    d = ImageDraw.Draw(m)
    for y in (116, 148, 180):
        d.rectangle([0, y * SS, W2, (y + 9) * SS], fill=255)
    q.pinta(m, (44, 54, 68), 0.7)
    m = q.mascara()
    d = ImageDraw.Draw(m)
    d.rectangle([292 * SS, 36 * SS, 418 * SS, 168 * SS], fill=255)
    q.pinta(m, (20, 26, 36), 1.0)
    d = ImageDraw.Draw(q.im)
    for xx in range(292, 420, 21):
        d.line([(xx * SS, 36 * SS), (xx * SS, 168 * SS)], fill=(44, 54, 68), width=2 * SS)
    return q.im.copy()


def _luz_k(t):
    """Intensidade da luz do galpão: acesa, apagada às 00h00:03 e religada às 00h25:10."""
    if t < 2.6:
        return 1.0
    if t < 2.8:
        return 0.04
    if t < 5.9:
        return 0.03
    if t < 6.3:
        return [0.9, 0.2, 1.0, 0.5, 1.0][int((t - 5.9) / 0.08) % 5]
    return 1.0


def frame_b5(t):
    k = _luz_k(t)
    q = Quadro(fundo_maquinas().copy())
    # lâmpada do teto e a luz do farol vista pela janela (somem com a luz)
    glow = q.mascara()
    dg = ImageDraw.Draw(glow)
    dg.ellipse([(225 - 230) * SS, (-60) * SS, (225 + 230) * SS, (240) * SS], fill=255)
    q.pinta(glow.filter(ImageFilter.GaussianBlur(30 * SS)).point(lambda v: int(v * 0.22 * k)), (255, 210, 140), 1.0)
    janela = q.mascara()
    ImageDraw.Draw(janela).rectangle([292 * SS, 36 * SS, 418 * SS, 168 * SS], fill=255)
    pulso = 0.5 + 0.5 * math.sin(2 * math.pi * t / 3.2)
    q.pinta(janela.point(lambda v: int(v * 0.26 * k * (0.55 + 0.45 * pulso))), (255, 214, 150), 1.0)

    # caixa de comando (até 6,2 s) e registro da chave (depois)
    cx, cy = 130, 262
    a_caixa = 1.0 if t < 6.0 else 1 - prog(t, 6.0, 6.5)
    a_ger = prog(t, 6.0, 6.5)
    q.cola(prova('caixa', 210), cx, cy, a=a_caixa)
    q.cola(prova('gerador', 210), cx, cy, a=a_ger)

    # Dora em cores, de pé ao lado do painel: a mão enluvada aperta DESLIGA e depois LIGA
    if t < 0.6:
        alvo = (-12, -40)
    elif t < 1.4:
        alvo = kf(t, [(0.6, (-12, -40)), (1.4, (-24, -66))])
    elif t < 2.4:
        alvo = (-24, -66)
    elif t < 2.7:
        alvo = kf(t, [(2.4, (-24, -66)), (2.6, (-25, -62))])
    elif t < 5.4:
        alvo = (-24, -66)
    elif t < 5.8:
        alvo = kf(t, [(5.4, (-24, -66)), (5.8, (-12, -40))])
    elif t < 6.2:
        alvo = (-12, -40)
    elif t < 6.4:
        alvo = kf(t, [(6.2, (-12, -40)), (6.4, (-24, -66))])
    else:
        alvo = kf(t, [(6.4, (-24, -66)), (7.4, (-12, -40))])
    feet_x = 262
    dora = Pessoa(feet_x, 520, 3.6, mao={-1: alvo})
    bw = 27.3 * 3.6
    bx = feet_x - bw / 2
    by = 520 - 98.5 * 3.6 - 0.15 * bw
    cores = {'tronco': CAMISA, 'braco': CAMISA, 'antebraco': CAMISA, 'mao': LARANJA_LUVA,
             'coxa': CALCA, 'perna': CALCA, 'pe': SAPATO, 'pescoco': PELE}
    dora.desenha(q, 'cor', cores=cores, bust={'img': busto('dora', 0.84), 'x': bx, 'y': by, 'w': bw})

    # escurece a sala quando a luz cai (tudo, menos o círculo)
    bright = 0.12 + 0.88 * k
    q.im = ImageEnhance.Brightness(q.im).enhance(bright)
    if t < 6.2:
        circulo(q, cx, cy, 112, p=ease(prog(t, 1.0, 1.5)), a=1.0)
    circulo(q, cx, cy, 112, p=1.0, a=prog(t, 6.4, 6.8))
    poeira(q, t, 22, 61, a=0.35 * k)
    return q.final()


CENAS = {
    'b0': (frame_b0, 9.0),
    'b1': (frame_b1, 8.2),
    'b2': (frame_b2, 7.0),
    'b3': (frame_b3, 7.0),
    'b4': (frame_b4, 7.0),
    'b5': (frame_b5, 9.0),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video', choices=sorted(CENAS))
    ap.add_argument('--saida', required=True, help='pasta onde sairão f0000.png, f0001.png ...')
    ap.add_argument('--amostra', default='', help='instantes em segundos (ex.: 0.5,4.0): só esses quadros, em PNG')
    a = ap.parse_args()
    fn, dur = CENAS[a.video]
    os.makedirs(a.saida, exist_ok=True)
    if a.amostra:
        for s in a.amostra.split(','):
            fn(float(s)).save(os.path.join(a.saida, f'{a.video}_t{float(s):05.2f}.png'))
        print('amostra ok')
        return
    n = int(round(dur * FPS))
    for f in range(n):
        fn(f / FPS).save(os.path.join(a.saida, f'f{f:04d}.png'))
    print(f'ok: {a.video} {n} quadros em {a.saida}')


if __name__ == '__main__':
    main()
