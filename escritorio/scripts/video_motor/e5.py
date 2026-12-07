"""Vídeos finais do caso 02, A Noite do Farol Branco (e5, premium, Santos).

  b0  fila de reconhecimento (9 s, 216 quadros): plano aberto, seis suspeitos, câmera anda pela fila e para na culpada
  b1  prisão da Dora Falcão (8,2 s, 197 quadros): close com suor, lampejo, polaroid com PRESO
  b5  desfecho (8,8 s, 211 quadros): a culpada em cores, ao lado do registro do contator, aponta; depois presa

Regras da bíblia (escritorio/casos/caso_02/biblia_visual.md): laranja (#ff7a1a) só no círculo da prova e nas
luvas; nenhum suspeito com laranja de destaque; feixe e luz "congelados" entre 00h00 e 00h25 (aqui não há
feixe em movimento); terço de baixo vazio (y > 533); rostos do retrato do jogo (render_retratos.js);
sem texto de capa, sem moldura de celular, sem ano real.

Uso:
  python3 e5.py b0 --ret <pasta_retratos> --quadros <pasta_frames> --saida <caso>/videos/e5_b0
  python3 e5.py b0 --ret ... --amostra 0.5,2.6,5.0,7.8 --png-dir <pasta>   (quadros soltos para conferir)
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from PIL import Image  # noqa: E402

import video  # noqa: E402
from figura import braco_apontando  # noqa: E402
from prova import carimbo, livro, placa, polaroid  # noqa: E402
from retrato import carregar, escurecer  # noqa: E402
from tela import (H, S, W, Lienzo, cor, ease, escala_alfa, feixe, flash, fundo_v,  # noqa: E402
                  lerp, linhas_altura, passo_t, persianas, poeira, salva_quadros, vinheta)

CULPADA = 'dora'
# ordem da fila: a culpada fica por último, para a câmera chegar a ela andando pela fila
FILA = ['graca', 'nelson', 'gastao', 'bernardo', 'irene', 'dora']
LARANJA_PROVA = '#ff7a1a'
AMBAR = '#f2b24a'
Y_BASE = 440        # linha do chão da fila (y dos bustos, em tela)
PASSO_FILA = 72     # distância entre bustos no mundo da fila
BUSTO_W = 66        # largura do busto no plano aberto


# ---------------------------------------------------------------- b0: fila

def _cam_fila(t):
    """Câmera da fila: plano aberto (0 a 2,2 s), anda pela fila (2,2 a 6 s), para na culpada e aproxima (6 a 7,6 s)."""
    z, cx = 1.0, 180.0
    if t >= 2.2:
        u = ease((t - 2.2) / 3.8)
        z, cx = lerp(1.0, 2.0, u), lerp(180.0, 360.0, u)
    if t >= 6.0:
        u = ease((t - 6.0) / 1.6)
        z, cx = lerp(2.0, 3.4, u), 360.0
    return z, cx


def fila_b0(ret):
    n = 216
    bustos = {p: carregar(ret, p, True, 900).resize((480, 480), Image.LANCZOS) for p in FILA}
    fundo = fundo_v('#17364f', '#0b1626')

    def quadro(i, t):
        z, cx = _cam_fila(t)
        lz = Lienzo()
        lz.img = fundo.copy()
        linhas_altura(lz, Y_BASE, z, 0, passo=40, topo=-420, c='#3d6a8c', a=0.45)
        lz.camada(lambda d: d.ret(0, Y_BASE, W, H, fill=cor('#0a1322', .88)))
        lz.camada(lambda d: d.linha([(0, Y_BASE), (W, Y_BASE)], fill=cor('#2a4d66', .9), largura=1.2))
        feixe(lz, 225, -40, 70, 380, Y_BASE + 30, AMBAR, 0.09, desfoque=12)
        outros = 1 - 0.6 * passo_t(t, 5.6, 7.4)  # os outros escurecem quando a câmera fecha na culpada
        for k, pid in enumerate(FILA):
            sx = (k * PASSO_FILA - cx) * z + 225
            if sx < -90 or sx > W + 90:
                continue
            fator = 1.0 if pid == CULPADA else outros
            tam = BUSTO_W * z
            spr = bustos[pid] if fator >= 0.999 else escurecer(bustos[pid], fator)
            lz.sprite(spr, sx, Y_BASE - tam / 2, w=tam)
            pl = placa(k + 1, realce=(pid == CULPADA))
            lz.sprite(pl, sx, Y_BASE + 14 * z, w=22 * z, alpha=fator)
        poeira(lz, t, n=46, seed=3, c=(255, 226, 160), vel=4)
        vinheta(lz, 0.6)
        return lz.para_quadro()

    return n, quadro


# ---------------------------------------------------------------- b1: prisão

def _gota(w=10, h=14):
    lz = Lienzo(transparente=True, w=w, h=h)
    lz.camada(lambda d: d.poly([(w / 2, 0.4), (w - 1.3, h * 0.62), (1.3, h * 0.62)], fill=cor('#cfe8ff', .92)))
    lz.camada(lambda d: d.elipse(w / 2, h * 0.62, w / 2 - 1.2, w / 2 - 1.2, fill=cor('#cfe8ff', .92)))
    return lz.img


def prisao_b1(ret):
    n = 197  # 8,2 s
    busto = carregar(ret, CULPADA, True, 900)
    foto = carregar(ret, CULPADA, False, 900)
    fundo = fundo_v('#122033', '#060b14')
    ficha = polaroid(foto.resize((512, 512), Image.LANCZOS), 'Dora Falcão',
                     'Técnica em sinalização náutica', 'Arquivo Reservado')
    selo = carimbo('PRESO')
    gota = _gota()
    # têmporas no busto (unidades do retrato de 100; olhos ~ 50, topo do cabelo ~ 19): suor descendo
    tempora = [(34.0, 38.0), (66.0, 36.0)]
    deslocs = [0.0, 0.47]

    def quadro(i, t):
        lz = Lienzo()
        lz.img = fundo.copy()
        # close: a câmera empurra devagar até 2,6 s; depois o close fica ao fundo, escuro.
        # Topo do cabelo em y~40 e queixo em y~527 (o terço de baixo começa em 533).
        k = lerp(0.9, 1.0, ease(min(t, 2.6) / 2.6))
        ab = 1 - 0.78 * passo_t(t, 2.9, 3.3)  # o close apaga quando entra a ficha
        lz.sprite(busto, 225, 40 + 280 * k, w=900 * k, alpha=ab)
        feixe(lz, 70, -30, 40, 300, 720, '#fff1c8', 0.07 * ab, desfoque=14)
        persianas(lz, passo=50, altura=22, a=0.36 * ab, deslocamento=t * 12)
        # gotas de suor nas têmporas: descem e recomeçam
        for (ux, uy), dsl in zip(tempora, deslocs):
            ph = (t * 0.85 + dsl) % 1.0
            sx = 225 - 450 * k + 9 * k * ux
            sy = (40 - 170 * k) + 9 * k * uy + ph * 26
            lz.sprite(gota, sx, sy, w=7, alpha=ab * min(1.0, ph * 6))
        # lampejo branco entre 2,6 e 3,0 s
        fl = max(0.0, 1 - abs(t - 2.8) / 0.4)
        flash(lz, 0.95 * fl)
        # ficha: a polaroid sobe e assenta em 3,0 a 3,7 s
        u = passo_t(t, 3.0, 3.7)
        if u > 0:
            cy = lerp(470, 312, u)
            ang = lerp(-4, -2, u)
            lz.sprite(ficha, 225, cy, w=300, ang=ang, alpha=u)
            # carimbo PRESO cai sobre a foto em 5,2 s, com um leve tranco
            c = passo_t(t, 5.2, 5.5)
            if c > 0:
                w_selo = lerp(232, 150, c)
                lz.sprite(selo, 244, 368, w=w_selo, ang=12, alpha=min(1.0, c * 1.4))
        poeira(lz, t, n=30, seed=7, c=(200, 220, 255), vel=3)
        vinheta(lz, 0.72)
        return lz.para_quadro()

    return n, quadro


# ---------------------------------------------------------------- b5: desfecho

def _cena_b5_fundo():
    """Casa de máquinas em penumbra: painel de metal e lâmpadas âmbar de aviso."""
    fundo = fundo_v('#17364f', '#0b1626')

    def base(lz):
        lz.img = fundo.copy()
        # painel de metal cinza-chumbo com rebites e duas lâmpadas de aviso
        lz.camada(lambda d: d.ret(196, 58, 450, 400, fill=cor('#213044'), contorno=cor('#3a4a60'), largura=2, raio=6))
        for yy in (84, 128, 172, 216):
            for xx in (214, 430):
                lz.camada(lambda d, x=xx, y=yy: d.elipse(x, y, 3.2, 3.2, fill=cor('#5a6270')))
        for yy in (92, 122):
            lz.camada(lambda d, y=yy: d.elipse(420, y, 5.5, 5.5, fill=cor('#c8862a', .95)), desfoque=3)
        # bancada do livro
        lz.camada(lambda d: d.ret(246, 388, 428, 440, fill=cor('#1a2636')))
        lz.camada(lambda d: d.linha([(246, 388), (428, 388)], fill=cor('#3a5470'), largura=1.5))
        return lz
    return base


def desfecho_b5(ret):
    n = 211  # 8,8 s
    bust = carregar(ret, CULPADA, True, 900).resize((480, 480), Image.LANCZOS)
    base = _cena_b5_fundo()
    livro_gerador = livro('REGISTRO DO CONTATOR',
                          ['Gerador, casa de máquinas', '', '00h00:03  ABERTO (manual)',
                           '00h25:10  FECHADO (manual)', 'Falha: nenhuma', 'Tensão: estável'],
                          destaque=2, w=210, h=196)
    # ombro direito do busto (unidades 0-100 -> 240 px, origem em (-24, 280))
    ombro0 = (176.0, 478.0)

    def quadro(i, t):
        lz = Lienzo()
        base(lz)
        feixe(lz, 318, -30, 200, 440, 430, AMBAR, 0.07, desfoque=12)
        # prova: o livro entra da direita em 0,8 a 1,5 s
        a_livro = passo_t(t, 0.8, 1.5) * (1 - passo_t(t, 6.6, 7.2))
        dx_livro = lerp(30, 0, passo_t(t, 0.8, 1.5))
        if a_livro > 0:
            lz.sprite(livro_gerador, 318 + dx_livro, 290, w=210, alpha=a_livro)
        # círculo laranja da prova, 3 px, entre 1,6 e 2,1 s; some na troca de plano
        a_anel = passo_t(t, 1.6, 2.1) * (1 - passo_t(t, 6.6, 7.0))
        if a_anel > 0:
            lz.camada(lambda d: d.elipse(318, 290, 130, 128, contorno=cor(LARANJA_PROVA, a_anel), largura=3))
        # transição para a prisão: a culpada anda para o centro e baixa um pouco a cabeça (busto desce 10 px;
        # o ombro fica acima de y 533, o terço de baixo)
        v = passo_t(t, 6.6, 7.6)
        ox, oy = 129.0 * v, 10.0 * v
        dim = 1 - 0.14 * v
        # braço que aponta: entra em 2,6 a 3,6 s; some com a troca de plano
        u = passo_t(t, 2.6, 3.6)
        a_braco = 1 - passo_t(t, 6.6, 7.2)
        if u > 0 and a_braco > 0:
            e_fim, w_fim = (262.0, 512.0), (296.0, 414.0)
            e_ini, w_ini = (246.0, 520.0), (252.0, 478.0)
            e = (lerp(e_ini[0], e_fim[0], u), lerp(e_ini[1], e_fim[1], u))
            wp = (lerp(w_ini[0], w_fim[0], u), lerp(w_ini[1], w_fim[1], u))
            bra = Lienzo(transparente=True)
            ombro = (ombro0[0] + ox, ombro0[1] + oy)
            braco_apontando(bra, ombro, e, wp, (0.12, -1.0),
                            manga=cor('#8fb9cf'), pele=cor('#b9825c'), sombra=cor('#5a8aa0'), dedo=26)
            lz.img.alpha_composite(escala_alfa(bra.img, a_braco))
        b = bust if dim >= 0.999 else escurecer(bust, dim)
        lz.sprite(b, 96 + ox, 400 + oy, w=240)
        # grades da prisão: entram em 6,9 a 7,5 s, na frente de tudo
        g = passo_t(t, 6.9, 7.5)
        if g > 0:
            def grades(d):
                for xx in (46, 136, 226, 316, 406):
                    d.ret(xx - 5, -10, xx + 5, H + 10, fill=cor('#1b2330', g), contorno=cor('#56647c', g), largura=1.5)
                d.ret(0, 92, W, 100, fill=cor('#1b2330', g * 0.9))
            lz.camada(grades)
        poeira(lz, t, n=30, seed=11, c=(255, 226, 160), vel=3)
        vinheta(lz, 0.7)
        return lz.para_quadro()

    return n, quadro


CENAS = {'b0': fila_b0, 'b1': prisao_b1, 'b5': desfecho_b5}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cena', choices=sorted(CENAS))
    ap.add_argument('--ret', required=True, help='pasta com <id>_busto_900.png e <id>_900.png (render_retratos.js)')
    ap.add_argument('--quadros', help='pasta onde gravar f0000.png... (padrão: temporária ao lado)')
    ap.add_argument('--saida', help='caminho sem extensão: gera .mp4 e .jpg (ex.: .../videos/e5_b0)')
    ap.add_argument('--amostra', help='instantes em segundos, separados por vírgula: grava só esses quadros')
    ap.add_argument('--png-dir', help='pasta dos quadros de amostra')
    a = ap.parse_args()

    n, quadro = CENAS[a.cena](a.ret)
    if a.amostra:
        pasta = a.png_dir or os.path.join(os.getcwd(), f'amostra_{a.cena}')
        os.makedirs(pasta, exist_ok=True)
        for tt in [float(x) for x in a.amostra.split(',')]:
            i = min(n - 1, int(round(tt * 24)))
            quadro(i, i / 24).save(os.path.join(pasta, f'{a.cena}_t{tt:05.2f}.png'))
            print('amostra', os.path.join(pasta, f'{a.cena}_t{tt:05.2f}.png'))
        return
    if not a.saida:
        sys.exit('informe --saida (ou --amostra para conferir quadros soltos)')
    pasta = a.quadros or os.path.join(os.path.dirname(os.path.abspath(a.saida)), '..', f'_quadros_{a.cena}')
    salva_quadros(quadro, n, pasta)
    video.montar(pasta, a.saida)
    print('medidas:', video.medir(a.saida + '.mp4'))


if __name__ == '__main__':
    main()
