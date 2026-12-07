"""Silhueta de luz para as reconstruções (b2 a b5 e epílogo): pessoa escura com contorno quente.

Proporção: a unidade é a altura da cabeça (hh). Pessoa em pé = 7,5 hh (cabeça 1, ombro 1,45, cintura 2,9,
quadril 3,6, joelho 5,6, tornozelo 7,1, pé 7,5). Braço = 1,45 hh de úmero + 1,25 hh de antebraço + mão 0,6 hh,
resolvido por cinemática inversa (ik), para a mão alcançar um ponto da cena. Pernas e tronco são cápsulas e um
polígono afinando (sem bolha no quadril). O contorno de luz é a máscara engrossada menos a própria máscara.
"""
import math

from PIL import Image, ImageChops, ImageDraw, ImageFilter

from tela import S, D, Lienzo, cor, escala_alfa, colar, W, H


def _unit(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    d = math.hypot(dx, dy) or 1.0
    return dx / d, dy / d, d


def cap_d(d, p0, r0, p1, r1, fill):
    """Cápsula que afina de r0 em p0 a r1 em p1, desenhada direto no D."""
    ux, uy, _ = _unit(p0, p1)
    nx, ny = -uy, ux
    d.poly([(p0[0] + nx * r0, p0[1] + ny * r0), (p1[0] + nx * r1, p1[1] + ny * r1),
            (p1[0] - nx * r1, p1[1] - ny * r1), (p0[0] - nx * r0, p0[1] - ny * r0)], fill)
    d.elipse(p0[0], p0[1], r0, r0, fill=fill)
    d.elipse(p1[0], p1[1], r1, r1, fill=fill)


def ik(ombro, alvo, l1, l2, lado=1):
    """Cotovelo de um braço de dois segmentos: retorna (cotovelo, punho). lado = +1 ou -1 (qual lado dobra)."""
    ux, uy, d = _unit(ombro, alvo)
    d = min(d, (l1 + l2) * 0.999)
    a = (l1 * l1 - l2 * l2 + d * d) / (2 * d)
    h = math.sqrt(max(0.0, l1 * l1 - a * a))
    px, py = ombro[0] + ux * a, ombro[1] + uy * a
    cot = (px - uy * h * lado, py + ux * h * lado)
    punho = (ombro[0] + ux * d, ombro[1] + uy * d)
    return cot, punho


def _mascara_corpo(cx, topo, hh, pe=None, maos=None, luvas=False, cabeca=0.0, rabo=False):
    """Desenha a pessoa em pé numa máscara (fill 255). maos: {'d': (alvo, dir), 'e': ...} em coordenadas de tela."""
    maos = maos or {}

    def y(k):
        return topo + k * hh

    def fn(d, fill):
        # cabeça (inclinada para baixo com 'cabeca' em hh)
        hy = y(0.5) + cabeca * hh
        d.elipse(cx, hy, 0.42 * hh, 0.52 * hh, fill=fill)
        if rabo:  # trança presa, saindo da nuca
            cap_d(d, (cx - 0.25 * hh, hy + 0.05 * hh), 0.2 * hh, (cx - 0.95 * hh, hy + 0.55 * hh), 0.12 * hh, fill)
        # pescoço
        cap_d(d, (cx, y(0.9) + cabeca * hh), 0.2 * hh, (cx, y(1.3)), 0.22 * hh, fill)
        # tronco: ombro, axila, cintura, quadril (afina)
        torso = [(-0.95, 1.4), (0.95, 1.4), (0.85, 2.0), (0.66, 2.9), (0.8, 3.6), (0.1, 3.95),
                 (-0.1, 3.95), (-0.8, 3.6), (-0.66, 2.9), (-0.85, 2.0)]
        d.poly([(cx + a * hh, y(b)) for a, b in torso], fill)
        # pernas: coxa, canela, pé
        for sg in (-1, 1):
            hx = cx + sg * 0.4 * hh
            joelho = (cx + sg * 0.45 * hh, y(5.6))
            tornozelo = (cx + sg * 0.4 * hh, y(7.1))
            cap_d(d, (hx, y(3.9)), 0.36 * hh, joelho, 0.25 * hh, fill)
            cap_d(d, joelho, 0.25 * hh, tornozelo, 0.17 * hh, fill)
            cap_d(d, (tornozelo[0], tornozelo[1]), 0.15 * hh, (tornozelo[0] + sg * 0.1 * hh, y(7.4)), 0.13 * hh, fill)
        # braços: ombro -> cotovelo -> punho -> mão
        for lado_nome, sg in (('e', -1), ('d', 1)):
            ombro = (cx + sg * 0.95 * hh, y(1.45))
            if lado_nome in maos:
                alvo, dirm = maos[lado_nome]
                cot, punho = ik(ombro, alvo, 1.45 * hh, 1.25 * hh, lado=-sg)
            else:
                dirm = (0.0, 1.0)
                punho = (cx + sg * 1.0 * hh, y(4.1))
                cot = ((ombro[0] + punho[0]) / 2 + sg * 0.05 * hh, (ombro[1] + punho[1]) / 2)
            cap_d(d, ombro, 0.28 * hh, cot, 0.24 * hh, fill)
            cap_d(d, cot, 0.24 * hh, punho, 0.17 * hh, fill)
            ux, uy, _ = _unit((0, 0), dirm)
            palma = (punho[0] + ux * 0.3 * hh, punho[1] + uy * 0.3 * hh)
            ponta = (punho[0] + ux * 0.6 * hh, punho[1] + uy * 0.6 * hh)
            cap_d(d, punho, 0.17 * hh, palma, 0.2 * hh, fill)
            cap_d(d, palma, 0.2 * hh, ponta, 0.13 * hh, fill)
    return fn


def _solido(cor_rgb, mascara, tam):
    im = Image.new('RGBA', tam, cor_rgb + (255,))
    im.putalpha(mascara)
    return im


def luz_silhueta(lz, desenha, luz=(255, 214, 150), escuro=(7, 9, 13), borda=2.0, alfa=1.0):
    """Compõe uma silhueta escura com contorno de luz. desenha(D, fill) desenha a forma em máscara."""
    tam = lz.img.size
    mascara = Image.new('L', tam, 0)
    desenha(D(ImageDraw.Draw(mascara)), 255)
    k = int(round(borda * S)) * 2 + 1
    grossa = mascara.filter(ImageFilter.MaxFilter(k))
    contorno = ImageChops.subtract(grossa, mascara)
    if alfa < 1.0:
        contorno = contorno.point(lambda v: int(v * alfa))
        mascara = mascara.point(lambda v: int(v * alfa))
    lz.img.alpha_composite(_solido(luz, contorno, tam))
    lz.img.alpha_composite(_solido(escuro, mascara, tam))
    return lz


def pessoa(lz, cx, pe_y, altura, maos=None, luvas=False, cabeca=0.0, rabo=False, alfa=1.0):
    """Pessoa em pé em silhueta de luz: pés em pe_y, altura total em pixels lógicos."""
    hh = altura / 7.5
    topo = pe_y - altura
    fn = _mascara_corpo(cx, topo, hh, maos=maos, luvas=luvas, cabeca=cabeca, rabo=rabo)
    luz_silhueta(lz, fn, alfa=alfa)
    return hh
