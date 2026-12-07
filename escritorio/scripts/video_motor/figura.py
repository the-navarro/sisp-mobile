"""Figura de meio corpo: braço e mão que apontam, desenhados por código sobre o busto do retrato.

Anatomia por proporção: a cabeça (altura h) é a unidade. Braço = 1,1 h de úmero, 1,0 h de antebraço,
mão = 0,7 h. Cada segmento é uma cápsula afinando (ombro > cotovelo > pulso), e a mão tem palma,
dedo indicador estendido e os outros três dobrados. A junta do ombro fica dentro do busto.
Quem chama decide posição, cor da manga e da pele (vêm do retrato e da bíblia do caso).
"""
import math

from tela import cor


def _unit(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    d = math.hypot(dx, dy) or 1.0
    return dx / d, dy / d, d


def capsula(lz, p0, r0, p1, r1, fill):
    """Segmento de raio que afina de r0 (em p0) a r1 (em p1)."""
    ux, uy, _ = _unit(p0, p1)
    nx, ny = -uy, ux

    def f(d):
        d.poly([(p0[0] + nx * r0, p0[1] + ny * r0), (p1[0] + nx * r1, p1[1] + ny * r1),
                (p1[0] - nx * r1, p1[1] - ny * r1), (p0[0] - nx * r0, p0[1] - ny * r0)], fill=fill)
        d.elipse(p0[0], p0[1], r0, r0, fill=fill)
        d.elipse(p1[0], p1[1], r1, r1, fill=fill)
    lz.camada(f)


def braco_apontando(lz, ombro, cotovelo, pulso, direcao_mao, manga, pele, sombra=None, dedo=None):
    """Desenha braço, antebraço e mão. direcao_mao: vetor (dx, dy) da mão no sentido do dedo."""
    if sombra is None:
        sombra = manga
    # braço (manga) e antebraço (manga até o pulso)
    capsula(lz, ombro, 13.0, cotovelo, 10.5, manga)
    capsula(lz, cotovelo, 10.5, pulso, 7.5, manga)
    # mão: palma e dedos a partir do pulso
    ux, uy, _ = _unit((0, 0), direcao_mao)
    px, py = pulso[0] + ux * 9, pulso[1] + uy * 9
    capsula(lz, pulso, 7.5, (px, py), 10.0, pele)
    # dedos dobrados (três), em leque sobre a palma
    nx, ny = -uy, ux
    for k, off in enumerate((-6.0, -1.5, 3.0)):
        cx = px - ux * 1.5 + nx * off
        cy = py - uy * 1.5 + ny * off
        lz.camada(lambda d, x=cx, y=cy: d.elipse(x, y, 3.6, 3.6, fill=cor(sombra if k == 0 else pele)))
    # indicador estendido
    dedo_ini = (px + ux * 1.0, py + uy * 1.0)
    comprimento = dedo if dedo is not None else 26.0
    dedo_fim = (dedo_ini[0] + ux * comprimento, dedo_ini[1] + uy * comprimento)
    capsula(lz, dedo_ini, 3.8, dedo_fim, 2.8, pele)
    return dedo_fim
