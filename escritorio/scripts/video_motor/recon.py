"""Reconstrução do caso 02 (e5, A Noite do Farol Branco): b2, b3, b4, b5 (os 4 passos de `reconstrucao`
em dados.json) e e5_epi (epílogo, sem fala; a fala da Dora é gravada à parte).

Padrão dos casos premium (assets/v/e2_b2..b5, e1_b2..b4, e2_epi):
- título grande com a hora (serifa em negrito) e legenda curta em caixa-alta espaçada, no terço de cima;
- pessoa em silhueta de luz (contorno quente), nunca com rosto (rostos só vêm dos retratos, e aqui não aparecem);
- prova em destaque no centro, com círculo laranja (#ff7a1a, 3 px), o resto escurece;
- câmera quase parada; terço de baixo vazio (y > 533, legenda do jogo).

Uso:
  python3 recon.py b2 --saida <caminho sem extensão> --quadros <pasta>
  python3 recon.py b2 --amostra 1,3,5 --png-dir <pasta>
"""
import argparse
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from PIL import Image  # noqa: E402

import video  # noqa: E402
from prova import livro  # noqa: E402
from silhueta import pessoa  # noqa: E402
from tela import (H, S, W, Lienzo, cor, ease, escala_alfa, feixe, fundo_v,  # noqa: E402
                  lerp, passo_t, persianas, poeira, salva_quadros, vinheta)

LARANJA = '#ff7a1a'
CREME = '#efe3bf'
OURO = '#d9bf82'
Y_CHAO = 520  # pés da pessoa (terço de baixo começa em 533)


# ------------------------------------------------------------ props (sprites RGBA)

def prop_radio():
    lz = Lienzo(transparente=True, w=240, h=190)
    lz.camada(lambda d: d.linha([(186, 46), (220, 6)], fill=cor('#8a8f99'), largura=2.5))
    lz.camada(lambda d: d.ret(18, 46, 222, 182, fill=cor('#1d232d'), contorno=cor('#3a424f'), largura=2, raio=12))
    for yy in range(78, 150, 9):
        lz.camada(lambda d, y=yy: d.linha([(40, y), (150, y)], fill=cor('#0c0f14'), largura=2.2))
    lz.camada(lambda d: d.ret(160, 70, 206, 112, fill=cor('#2b3340'), raio=4))
    lz.camada(lambda d: d.linha([(170, 92), (196, 80)], fill=cor('#f2b24a'), largura=2.5))
    lz.camada(lambda d: d.elipse(183, 140, 13, 13, fill=cor('#5a6270'), contorno=cor('#8a8f99'), largura=2))
    lz.camada(lambda d: d.elipse(60, 166, 7, 7, fill=cor('#f2b24a')))
    lz.camada(lambda d: d.elipse(60, 166, 14, 14, fill=cor('#f2b24a', .25)), desfoque=4)
    return lz.img


def prop_bilhete():
    lz = Lienzo(transparente=True, w=250, h=190)
    lz.camada(lambda d: d.ret(14, 14, 236, 176, fill=cor('#e7dcc0'), raio=3))
    lz.camada(lambda d: d.texto(28, 62, 'Se eu não voltar,', 'serif', 17, cor('#2b2418')))
    lz.camada(lambda d: d.texto(28, 92, 'procurem o caderno.', 'serif', 17, cor('#2b2418')))
    lz.camada(lambda d: d.linha([(28, 122), (222, 122)], fill=cor('#8a7e62', .6), largura=1))
    lz.camada(lambda d: d.texto(28, 146, 'Sábado, baixa-mar', 'mono', 11.5, cor('#5b5448')))
    # chave de ferro sob o bilhete (a chave da base)
    lz.camada(lambda d: d.elipse(190, 150, 10, 10, contorno=cor('#5a6270'), largura=4))
    lz.camada(lambda d: d.linha([(200, 150), (226, 150)], fill=cor('#5a6270'), largura=4))
    lz.camada(lambda d: d.linha([(220, 150), (220, 160)], fill=cor('#5a6270'), largura=3))
    return lz.img


def prop_chave():
    lz = Lienzo(transparente=True, w=270, h=200)
    lz.camada(lambda d: d.linha([(48, 160), (196, 62)], fill=cor('#5a6270'), largura=18))
    lz.camada(lambda d: d.linha([(56, 152), (190, 66)], fill=cor('#9aa2ae', .55), largura=4))
    lz.camada(lambda d: d.poly([(186, 40), (240, 22), (252, 60), (214, 78), (200, 74)], fill=cor('#5a6270')))
    lz.camada(lambda d: d.poly([(196, 52), (232, 36), (238, 52), (206, 66)], fill=cor('#2a2f38')))
    # sangue lavado, só na rosca do cabo
    lz.camada(lambda d: d.elipse(58, 150, 7, 5, fill=cor('#6b1a14', .9)))
    return lz.img


def prop_porta():
    lz = Lienzo(transparente=True, w=270, h=200)
    lz.camada(lambda d: d.ret(0, 0, 270, 200, fill=cor('#2c2a2a')))
    lz.camada(lambda d: d.ret(0, 0, 70, 200, fill=cor('#2a2118')))
    lz.camada(lambda d: d.linha([(70, 0), (70, 200)], fill=cor('#140f0a'), largura=4))
    # cadeado aberto, pendurado no aro
    lz.camada(lambda d: d.ret(30, 90, 56, 120, fill=cor('#5a6270'), raio=3))
    lz.camada(lambda d: d.elipse(43, 88, 12, 14, contorno=cor('#8a8f99'), largura=4))
    # dois sulcos de calcanhar, da porta ao poço do guincho
    lz.camada(lambda d: d.linha([(90, 150), (250, 106)], fill=cor('#1a1a1c'), largura=7))
    lz.camada(lambda d: d.linha([(96, 172), (256, 128)], fill=cor('#1a1a1c'), largura=7))
    return lz.img


def prop_lama():
    lz = Lienzo(transparente=True, w=270, h=200)
    lz.camada(lambda d: d.ret(0, 0, 270, 200, fill=cor('#3a3a3c')))
    lz.camada(lambda d: d.ret(0, 96, 270, 104, fill=cor('#26262a')))
    lz.camada(lambda d: d.elipse(120, 60, 92, 40, fill=cor('#d9d3c4', .85)))
    lz.camada(lambda d: d.elipse(150, 130, 70, 24, fill=cor('#d9d3c4', .8)))
    for x, y in [(80, 56), (104, 40), (130, 62), (150, 48), (170, 70), (96, 74), (146, 128), (174, 120)]:
        lz.camada(lambda d, x=x, y=y: d.elipse(x, y, 2.2, 2.2, fill=cor('#ffffff')))
    lz.camada(lambda d: d.linha([(60, 90), (100, 82), (130, 92), (170, 80), (210, 96)], fill=cor('#2d4a2a'), largura=3))
    lz.camada(lambda d: d.linha([(40, 156), (120, 148), (200, 160)], fill=cor('#0c0c0e'), largura=4))
    lz.camada(lambda d: d.linha([(180, 150), (226, 170)], fill=cor('#2c5aa0'), largura=3))
    return lz.img


def prop_guincho():
    lz = Lienzo(transparente=True, w=270, h=200)
    lz.camada(lambda d: d.poly([(40, 60), (230, 60), (210, 180), (60, 180)], fill=cor('#5a4a32')))
    for xx in (70, 100, 130, 160, 190):
        lz.camada(lambda d, x=xx: d.linha([(x, 62), (x - 6, 178)], fill=cor('#3d3222'), largura=2))
    # lona azul cobrindo a metade de cima, com dobras
    lz.camada(lambda d: d.poly([(40, 60), (230, 60), (226, 104), (196, 96), (170, 108), (130, 96), (96, 110), (60, 98)],
                               fill=cor('#2c5aa0')))
    lz.camada(lambda d: d.linha([(80, 74), (100, 96)], fill=cor('#1d3f72'), largura=2))
    lz.camada(lambda d: d.linha([(160, 72), (180, 100)], fill=cor('#1d3f72'), largura=2))
    # sangue diluído no fundo do cesto, graxa fresca na borda
    lz.camada(lambda d: d.elipse(140, 150, 36, 14, fill=cor('#6b1a14', .55)))
    lz.camada(lambda d: d.elipse(96, 138, 14, 8, fill=cor('#6b1a14', .45)))
    lz.camada(lambda d: d.linha([(56, 110), (110, 120)], fill=cor('#0c0c0e'), largura=4))
    return lz.img


def prop_luvas():
    lz = Lienzo(transparente=True, w=270, h=200)
    for cx, sg in ((82, 1), (188, -1)):
        base = (cx, 110)
        lz.camada(lambda d, b=base: d.poly([(b[0] - 26, b[1] - 40), (b[0] + 26, b[1] - 40), (b[0] + 24, b[1] + 40),
                                             (b[0] - 24, b[1] + 40)], fill=cor(LARANJA)))
        for k, fx in enumerate((-18, -6, 6, 18)):
            lz.camada(lambda d, x=cx + fx, k=k: d.ret(x - 4, 58 - k * 2, x + 4, 92, fill=cor(LARANJA), raio=4))
        lz.camada(lambda d, b=base: d.ret(b[0] - 26, 140, b[0] + 26, 162, fill=cor('#c95a10'), raio=5))
    # graxa de guincho e lama com sal
    lz.camada(lambda d: d.elipse(82, 96, 8, 5, fill=cor('#0c0c0e', .8)))
    lz.camada(lambda d: d.elipse(190, 120, 7, 4, fill=cor('#d9d3c4', .8)))
    return lz.img


def prop_caixa():
    lz = Lienzo(transparente=True, w=300, h=190)
    lz.camada(lambda d: d.ret(0, 0, 300, 190, fill=cor('#2a2f38'), contorno=cor('#4a5160'), largura=3, raio=10))
    lz.camada(lambda d: d.ret(20, 22, 280, 60, fill=cor('#1a1e26'), raio=4))
    lz.camada(lambda d: d.texto(150, 50, 'COMANDO DO FEIXE', 'mono_b', 12, cor('#b9b2a0'), anc='ms'))
    # botão LIGA (verde-escuro) e DESLIGA (vermelho-escuro)
    lz.camada(lambda d: d.elipse(96, 116, 34, 34, fill=cor('#2e4a38'), contorno=cor('#56705e'), largura=3))
    lz.camada(lambda d: d.texto(96, 170, 'LIGA', 'mono_b', 13, cor('#d8d2c2'), anc='ms'))
    lz.camada(lambda d: d.elipse(204, 116, 34, 34, fill=cor('#8a1f1a'), contorno=cor('#b0463e'), largura=3))
    lz.camada(lambda d: d.texto(204, 170, 'DESLIGA', 'mono_b', 13, cor('#d8d2c2'), anc='ms'))
    # borrão de borracha laranja com graxa, só em DESLIGA
    lz.camada(lambda d: d.elipse(200, 112, 26, 16, fill=cor(LARANJA, .55)), desfoque=3)
    return lz.img


def prop_gerador():
    return livro('REGISTRO DO CONTATOR',
                 ['Gerador: contator', '00h00:03  ABERTO (manual)', '00h25:10  FECHADO (manual)',
                  'Falha: nenhuma', 'Tensão: estável'], destaque=1, w=250, h=200)


# ------------------------------------------------------------ elementos comuns

def titulo(lz, hora, legenda, alfa=1.0):
    """Hora grande e legenda curta no terço de cima (padrão de e2_b3, e2_b5)."""
    lz.camada(lambda d: d.texto(225, 92, hora, 'serif_b', 54, cor(CREME, alfa), anc='ms'))
    lz.camada(lambda d: d.texto_esp(225, 126, legenda, 'serif', 12.5, cor(OURO, alfa), esp=2.6))


def prova_destaque(lz, spr, a, cy=340, w=290):
    """Prova grande no centro com círculo laranja de 3 px."""
    if a <= 0:
        return
    h = spr.height * w / spr.width
    lz.sprite(spr, 225, cy, w=w, alpha=a)
    rx, ry = w / 2 + 14, h / 2 + 14
    lz.camada(lambda d: d.elipse(225, cy, rx, ry, contorno=cor(LARANJA, a), largura=3))


def veu(lz, a):
    """Escurece o fundo para a prova ficar em destaque."""
    if a > 0:
        lz.camada(lambda d: d.ret(0, 0, W, H, fill=cor('#000000', 0.55 * a)))


def pessoa_alfa(lz, a, **kw):
    """Pessoa em silhueta, com alfa (escurece quando a prova está em destaque)."""
    if a <= 0:
        return
    tmp = Lienzo(transparente=True)
    pessoa(tmp, **kw)
    lz.img.alpha_composite(escala_alfa(tmp.img, a))


def luvas_nas_maos(lz, pontos, a=1.0):
    """Luva laranja nas mãos da silhueta (só as luvas aparecem, como na bíblia)."""
    for x, y in pontos:
        lz.camada(lambda d, x=x, y=y: d.elipse(x, y, 9, 8, fill=cor(LARANJA, a)))


def cena_base(lz, c1, c2):
    lz.img = fundo_v(c1, c2).copy()
    return lz


# ------------------------------------------------------------ b2: a lanterna (quarta a sábado, 22h14)

def b2(_):
    n = 168  # 7 s

    def quadro(i, t):
        lz = cena_base(Lienzo(), '#0d1a2a', '#050a12')
        # janela do mar e o anel da lente (parada)
        lz.camada(lambda d: d.ret(300, 40, 430, 220, fill=cor('#1d3a52', .7), contorno=cor('#2a4d66'), largura=2))
        lz.camada(lambda d: d.elipse(225, 250, 150, 150, contorno=cor('#f2b24a', .16), largura=6))
        lz.camada(lambda d: d.ret(40, 340, 440, 362, fill=cor('#1a1f29')))
        lz.camada(lambda d: d.ret(60, 362, 72, 470, fill=cor('#15191f')))
        lz.camada(lambda d: d.ret(402, 362, 414, 470, fill=cor('#15191f')))
        feixe(lz, 225, -40, 90, 360, 470, '#f2b24a', 0.07, desfoque=12)
        fig_a = 1 - 0.7 * passo_t(t, 2.2, 2.8) + 0.7 * passo_t(t, 4.2, 4.8) * 0  # escurece na prova
        prova_a = passo_t(t, 2.2, 2.8) * (1 - passo_t(t, 3.8, 4.2))
        base_a = passo_t(t, 4.2, 4.8)
        pessoa_alfa(lz, fig_a * (1 - base_a) + 0.3 * base_a,
                    cx=120, pe_y=Y_CHAO, altura=350, maos={'d': ((215, 330), (1, 0.25))})
        if prova_a < 1 and t < 2.2:
            lz.sprite(prop_radio(), 290, 310, w=110)
        veu(lz, max(prova_a, base_a))
        prova_destaque(lz, prop_radio(), prova_a, cy=340, w=290)
        prova_destaque(lz, prop_bilhete(), base_a, cy=340, w=280)
        titulo(lz, '22h14', 'O RÁDIO DO FAROL')
        poeira(lz, t, n=30, seed=21, c=(255, 226, 160), vel=3)
        vinheta(lz, 0.65)
        return lz.para_quadro()

    return n, quadro


# ------------------------------------------------------------ b3: o túnel (22h30, baixa-mar)

def b3(_):
    n = 168

    def quadro(i, t):
        lz = cena_base(Lienzo(), '#0b1624', '#070d16')
        # abóbada de pedra do túnel, sal nas paredes e marca d'água a 0,90 m
        lz.camada(lambda d: d.poly([(40, 520), (40, 200), (225, 90), (410, 200), (410, 520)], fill=cor('#14202c')))
        lz.camada(lambda d: d.linha([(44, 420), (406, 420)], fill=cor('#3d6a8c', .5), largura=1.5))
        for x in range(60, 400, 26):
            lz.camada(lambda d, x=x: d.elipse(x + (x % 3) * 2, 250 + (x % 5) * 30, 1.4, 1.4, fill=cor('#d9d3c4', .6)))
        # piso com 0,20 m de água (reflexo escuro, sem poça funda)
        lz.camada(lambda d: d.ret(40, 470, 410, 533, fill=cor('#16324a', .9)))
        lz.camada(lambda d: d.linha([(40, 470), (410, 470)], fill=cor('#3d6a8c', .6), largura=1.2))
        feixe(lz, 225, 80, 160, 300, 470, '#9ad0ff', 0.05, desfoque=12)
        prova_a = passo_t(t, 2.4, 2.9) * (1 - passo_t(t, 3.9, 4.2))
        porta_a = passo_t(t, 4.2, 4.6) * (1 - passo_t(t, 5.8, 6.1))
        at = max(prova_a, porta_a)
        pessoa_alfa(lz, 1 - 0.7 * at, cx=170, pe_y=Y_CHAO, altura=340,
                    maos={'d': ((250, 175), (0.7, -0.7)), 'e': ((150, 400), (0, 1))})
        veu(lz, at)
        prova_destaque(lz, prop_chave(), prova_a, cy=340, w=290)
        prova_destaque(lz, prop_porta(), porta_a, cy=340, w=290)
        titulo(lz, '22h30', 'A BAIXA-MAR NO TÚNEL')
        poeira(lz, t, n=28, seed=23, c=(200, 220, 255), vel=3)
        vinheta(lz, 0.7)
        return lz.para_quadro()

    return n, quadro


# ------------------------------------------------------------ b4: a escada de serviço (22h45 a 23h31)

def b4(_):
    n = 168

    def quadro(i, t):
        lz = cena_base(Lienzo(), '#101820', '#06090e')
        # escada de pedra em espiral (degraus em perspectiva) e corrimão de ferro
        for k in range(7):
            yy = 470 - k * 44
            lz.camada(lambda d, y=yy, kk=k: d.poly([(60 + kk * 6, y), (390 - kk * 6, y), (380 - kk * 6, y + 12),
                                                     (70 + kk * 6, y + 12)], fill=cor('#2a3038')))
        lz.camada(lambda d: d.linha([(56, 480), (120, 170)], fill=cor('#4a505a'), largura=3))
        lz.camada(lambda d: d.elipse(96, 146, 26, 22, fill=cor('#f2b24a', .12)))
        lz.camada(lambda d: d.elipse(96, 146, 10, 10, fill=cor('#ffd696', .9)), desfoque=4)
        # o cesto do guincho e a corrente, no poço à direita
        lz.camada(lambda d: d.linha([(330, 120), (330, 380)], fill=cor('#5a6270'), largura=3))
        feixe(lz, 96, 130, 60, 140, 470, '#ffd696', 0.06, desfoque=10)
        pux_a = 1 - passo_t(t, 2.4, 2.8)
        guin_a = passo_t(t, 2.4, 2.8) * (1 - passo_t(t, 3.8, 4.1))
        lama_a = passo_t(t, 3.9, 4.2) * (1 - passo_t(t, 5.2, 5.5))
        luva_a = passo_t(t, 5.3, 5.6) * (1 - passo_t(t, 6.6, 6.9))
        at = max(guin_a, lama_a, luva_a)
        # ao puxar, as mãos seguram a corrente; a luva laranja aparece nas mãos
        pontos_pux = [(200, 430), (226, 400)]
        pessoa_alfa(lz, 1 - 0.7 * at, cx=180, pe_y=Y_CHAO, altura=340,
                    maos={'e': ((200, 380), (0, 1)), 'd': ((226, 400), (0, 1))})
        luvas_nas_maos(lz, [(200, 380), (226, 400)], a=(1 - 0.7 * at) * pux_a + 0.3 * at)
        veu(lz, at)
        prova_destaque(lz, prop_guincho(), guin_a, cy=340, w=290)
        prova_destaque(lz, prop_lama(), lama_a, cy=340, w=290)
        prova_destaque(lz, prop_luvas(), luva_a, cy=340, w=290)
        titulo(lz, '22h45', 'A ESCADA DE SERVIÇO')
        poeira(lz, t, n=26, seed=25, c=(255, 226, 160), vel=3)
        vinheta(lz, 0.7)
        return lz.para_quadro()

    return n, quadro


# ------------------------------------------------------------ b5: a casa de máquinas (00h00 e 00h25)

def b5(_):
    n = 216  # 9 s

    def quadro(i, t):
        lz = cena_base(Lienzo(), '#0d1826', '#05090f')
        # gerador de tubos e painel de metal; lâmpada de aviso âmbar (apaga às 00h00:03, volta às 00h25)
        lz.camada(lambda d: d.ret(0, 60, 180, 440, fill=cor('#1d2430'), contorno=cor('#2c3646'), largura=2, raio=8))
        for yy in (120, 170, 220, 270, 320, 370):
            lz.camada(lambda d, y=yy: d.elipse(60, y, 36, 16, fill=cor('#5a6270')))
        lz.camada(lambda d: d.ret(230, 80, 440, 430, fill=cor('#1c2636'), contorno=cor('#2c3646'), largura=2, raio=8))
        aviso = passo_t(t, 2.2, 2.4) * 0 + (1 - passo_t(t, 2.2, 2.6)) + passo_t(t, 5.2, 5.5)
        aviso = min(1.0, aviso)
        lz.camada(lambda d: d.elipse(262, 110, 9, 9, fill=cor('#c8862a', 0.25 + 0.75 * aviso)), desfoque=3)
        # o feixe da lanterna, congelado (não gira); apaga das 00h00 às 00h25
        feixe_a = 1 - passo_t(t, 2.2, 2.6) + passo_t(t, 5.2, 5.5)
        feixe_a = max(0.0, min(1.0, feixe_a))
        feixe(lz, 420, 40, 300, 440, 420, '#f2b24a', 0.11 * feixe_a, desfoque=14)
        hora_troca = passo_t(t, 5.0, 5.2)
        btn_a = passo_t(t, 1.4, 1.8) * (1 - passo_t(t, 2.2, 2.4))
        lig_a = passo_t(t, 4.8, 5.0) * (1 - passo_t(t, 5.6, 5.8))
        caixa_a = passo_t(t, 2.6, 3.0) * (1 - passo_t(t, 4.4, 4.7))
        gerador_a = passo_t(t, 5.9, 6.3)
        at = max(caixa_a, gerador_a)
        # painel de comando na parede: LIGA e DESLIGA em tela (sem a prova em destaque)
        lz.camada(lambda d: d.ret(262, 300, 400, 340, fill=cor('#15191f'), raio=4))
        lz.camada(lambda d: d.elipse(296, 320, 13, 13, fill=cor('#2e4a38')))
        lz.camada(lambda d: d.elipse(360, 320, 13, 13, fill=cor('#8a1f1a')))
        pessoa_alfa(lz, 1 - 0.7 * at, cx=180, pe_y=Y_CHAO, altura=340,
                    maos={'d': ((360, 320) if t < 4.8 else (296, 320), (1, 0)), 'e': ((200, 400), (0, 1))})
        luvas_nas_maos(lz, [(360, 320) if t < 4.8 else (296, 320)], a=(1 - 0.7 * at) * max(btn_a, lig_a) + 0.2 * at)
        veu(lz, at)
        prova_destaque(lz, prop_caixa(), caixa_a, cy=340, w=290)
        prova_destaque(lz, prop_gerador(), gerador_a, cy=340, w=290)
        if hora_troca < 0.5:
            titulo(lz, '00h00', 'A LUZ PARA À MÃO')
        else:
            titulo(lz, '00h25', 'A LUZ VOLTA À MÃO')
        poeira(lz, t, n=28, seed=27, c=(255, 226, 160), vel=3)
        vinheta(lz, 0.7)
        return lz.para_quadro()

    return n, quadro


# ------------------------------------------------------------ epílogo (sem fala no vídeo; fala em 4,0 s)

EPI_FALA_INICIO_S = 4.0
EPI_FALA_DURACAO_S = 7.7


def epilogo(_):
    n = 384  # 16 s

    def quadro(i, t):
        lz = cena_base(Lienzo(), '#1a2638', '#070b12')
        # luz fria da manhã pela janela; a lente ao fundo, parada
        amanhecer = ease(t / 6.0)
        lz.camada(lambda d: d.ret(260, 0, 450, 300, fill=cor('#34506e', 0.25 + 0.35 * amanhecer)))
        lz.camada(lambda d: d.elipse(225, 230, 150, 150, contorno=cor('#f2b24a', 0.08 + 0.06 * amanhecer), largura=6))
        lz.camada(lambda d: d.ret(0, 430, W, H, fill=cor('#0a0f17', .9)))
        feixe(lz, 360, 0, 300, 450, 470, '#9ad0ff', 0.05 + 0.05 * amanhecer, desfoque=16)
        # Dora em pé, cabeça baixa, luvas laranja penduradas nas mãos
        pessoa_alfa(lz, 1.0, cx=225, pe_y=Y_CHAO, altura=340, cabeca=0.12, rabo=True)
        ht = 340 / 7.5
        luvas_nas_maos(lz, [(225 - ht * 1.0, Y_CHAO - 340 + ht * 4.1), (225 + ht * 1.0, Y_CHAO - 340 + ht * 4.1)], a=1.0)
        poeira(lz, t, n=34, seed=31, c=(200, 220, 255), vel=2)
        vinheta(lz, 0.8)
        return lz.para_quadro()

    return n, quadro


CENAS = {'b2': b2, 'b3': b3, 'b4': b4, 'b5': b5, 'epi': epilogo}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cena', choices=sorted(CENAS))
    ap.add_argument('--quadros', help='pasta dos quadros f0000.png (fora do repositório)')
    ap.add_argument('--saida', help='caminho sem extensão (gera .mp4 e .jpg)')
    ap.add_argument('--amostra', help='instantes em segundos, separados por vírgula')
    ap.add_argument('--png-dir', help='pasta dos quadros de amostra')
    a = ap.parse_args()
    n, quadro = CENAS[a.cena](None)
    if a.amostra:
        pasta = a.png_dir or os.path.join(os.getcwd(), f'amostra_{a.cena}')
        os.makedirs(pasta, exist_ok=True)
        for tt in [float(x) for x in a.amostra.split(',')]:
            i = min(n - 1, int(round(tt * 24)))
            arq = os.path.join(pasta, f'{a.cena}_t{tt:05.2f}.png')
            quadro(i, i / 24).save(arq)
            print('amostra', arq)
        return
    if not a.saida or not a.quadros:
        sys.exit('informe --saida e --quadros (ou --amostra)')
    salva_quadros(quadro, n, a.quadros)
    video.montar(a.quadros, a.saida)
    print('medidas:', video.medir(a.saida + '.mp4'))


if __name__ == '__main__':
    main()
