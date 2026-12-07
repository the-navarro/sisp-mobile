"""Retratos do jogo como sprites. O rosto vem do renderer do jogo (render_retratos.js), nunca é redesenhado.

Arquivos esperados em <pasta>:
  <id>_busto_900.png  busto com fundo transparente (NOBG do jogo): fila, cenas, desfecho
  <id>_900.png        retrato quadrado com o fundo colorido do jogo: polaroid
"""
import os

import numpy as np
from PIL import Image


def carregar(pasta, pid, busto=True, tam=900):
    nome = f"{pid}_busto_{tam}.png" if busto else f"{pid}_{tam}.png"
    caminho = os.path.join(pasta, nome)
    if not os.path.exists(caminho):
        raise FileNotFoundError(f"retrato ausente: {caminho} (rode render_retratos.js)")
    im = Image.open(caminho).convert('RGBA')
    arr = np.array(im)
    # o renderer deixa um véu tênue (alfa 15 e 34) atrás do busto: some com ele; bordas de alfa alto ficam
    arr[..., 3] = np.where(arr[..., 3] < 40, 0, arr[..., 3])
    return Image.fromarray(arr, 'RGBA')


def escurecer(im, f):
    """Multiplica o RGB por f (0..1); o alfa fica como está. Usado para escurecer os outros suspeitos."""
    arr = np.asarray(im).astype(np.float32)
    arr[..., :3] *= f
    return Image.fromarray(arr.clip(0, 255).astype(np.uint8), 'RGBA')
