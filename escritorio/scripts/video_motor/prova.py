"""Sprites de prova e de ficha: placa numerada da fila, polaroid, carimbo PRESO e página de livro.

Tudo em coordenadas lógicas do próprio sprite. Fundo transparente (RGBA), para colar sobre a cena.
Texto com fontes DejaVu (motor tela.fonte). Sem moldura de celular, sem ano real.
"""
from PIL import Image

from tela import Lienzo, S, colar, cor


def placa(numero, realce=False, w=22, h=18):
    """Plaquinha numerada da fila: creme claro, número escuro. Realce: borda e número mais fortes."""
    lz = Lienzo(transparente=True, w=w, h=h)
    fundo = '#f4ecd8' if realce else '#d9d2bf'
    lz.camada(lambda d: d.ret(0.5, 0.5, w - 0.5, h - 0.5, fill=cor(fundo), raio=2.5))
    if realce:
        lz.camada(lambda d: d.ret(0.5, 0.5, w - 0.5, h - 0.5, contorno=cor('#fff6e0'), largura=1, raio=2.5))
    lz.camada(lambda d: d.texto(w / 2, h / 2 + 5, str(numero), 'mono_b', 13, cor('#1a1a1a'), anc='ms'))
    return lz.img


def carimbo(texto='PRESO', c='#b3261e', w=150, h=58):
    """Carimbo vermelho com borda e texto (ex.: PRESO). Sprite para girar e colar sobre a polaroid."""
    lz = Lienzo(transparente=True, w=w, h=h)
    lz.camada(lambda d: d.ret(3, 3, w - 3, h - 3, contorno=cor(c, .92), largura=4, raio=6))
    lz.camada(lambda d: d.ret(9, 9, w - 9, h - 9, contorno=cor(c, .7), largura=1.2, raio=3))
    lz.camada(lambda d: d.texto(w / 2, h / 2 + 12, texto, 'sans_b', 34, cor(c, .92), anc='ms'))
    return lz.img


def polaroid(foto, nome, cargo, cabecalho, w=300, h=372, lado=256):
    """Polaroid da ficha: retrato quadrado (com o fundo do jogo), cabeçalho, nome em negrito e cargo."""
    lz = Lienzo(transparente=True, w=w, h=h)
    lz.camada(lambda d: d.ret(5, 6, w - 1, h - 1, fill=(0, 0, 0, 120)), desfoque=4)
    lz.camada(lambda d: d.ret(0, 0, w, h, fill=cor('#ece5d3'), raio=3))
    m = (w - lado) / 2
    foto_r = foto.resize((lado * S, lado * S), Image.LANCZOS)
    colar(lz.img, foto_r, m * S, m * S)
    lz.camada(lambda d: d.ret(m - 0.5, m - 0.5, m + lado + 0.5, m + lado + 0.5, contorno=cor('#b8ae98'), largura=1))
    base = m + lado
    lz.camada(lambda d: d.texto(w / 2, base + 26, cabecalho, 'mono', 11.5, cor('#5b5448'), anc='ms'))
    lz.camada(lambda d: d.texto(w / 2, base + 58, nome, 'sans_b', 25, cor('#1c1a17'), anc='ms'))
    lz.camada(lambda d: d.texto(w / 2, base + 82, cargo, 'mono', 11.5, cor('#4a4438'), anc='ms'))
    return lz.img


def livro(titulo, linhas, destaque=None, w=240, h=220):
    """Página de livro para folhear: papel creme, letra mono, linha de destaque em âmbar."""
    lz = Lienzo(transparente=True, w=w, h=h)
    lz.camada(lambda d: d.ret(0, 0, w, h, fill=cor('#efe6cf'), raio=4))
    lz.camada(lambda d: d.ret(0, 0, w, h, contorno=cor('#8a7e62'), largura=1, raio=4))
    lz.camada(lambda d: d.texto(16, 28, titulo, 'mono_b', 12.5, cor('#2b2418')))
    lz.camada(lambda d: d.linha([(16, 36), (w - 16, 36)], fill=cor('#8a7e62', .7), largura=1))
    y = 60
    for i, linha in enumerate(linhas):
        if destaque is not None and i == destaque:
            lz.camada(lambda d, yy=y: d.ret(10, yy - 15, w - 10, yy + 6, fill=cor('#eaa73c', .42)))
            lz.camada(lambda d, yy=y, t=linha: d.texto(16, yy, t, 'mono_b', 11.5, cor('#2b2418')))
        else:
            lz.camada(lambda d, yy=y, t=linha: d.texto(16, yy, t, 'mono', 11.5, cor('#3a3224')))
        y += 26
    return lz.img
