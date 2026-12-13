#!/usr/bin/env python3
"""Separa o busto da Dora (retrato do jogo, img/dora_busto_600.png) em duas imagens:
  img/dora_cabeca_600.png: cabeça e pescoço, sem o rabo de cavalo e sem os ombros do busto
                           (o corpo feminino é desenhado em lib.js, função dora()).
  img/dora_rabo_600.png:   só o rabo de cavalo, para balançar com um leve giro.
O rosto não é redesenhado: os pixels vêm do próprio busto. Uso: python3 dora_fem_img.py"""
import os
import numpy as np
from PIL import Image

D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, "img", "dora_busto_600.png")

im = np.array(Image.open(SRC).convert("RGBA")).astype(np.int16)
R, G, B, A = im[..., 0], im[..., 1], im[..., 2], im[..., 3]
H, W = A.shape
yy, xx = np.mgrid[0:H, 0:W]
lum = 0.299 * R + 0.587 * G + 0.114 * B
cabelo = (A > 0) & (lum < 80) & (R >= G) & (G >= B)
# rabo: cabelo fora da face (lado direito) e a parte alta que sai do topo da cabeça
rabo_area = (xx >= 415) | ((xx >= 335) & (yy <= 205))
rabo = cabelo & rabo_area
vermelho = (R > 150) & (G < 110) & (B < 100)  # cordão

cab = A.copy()
cab[rabo] = 0
cab[yy >= 470] = 0                              # sem ombros nem cordão: o corpo é desenhado
cab[(yy >= 430) & (np.abs(xx - 300) > 70)] = 0  # só o pescoço e a gola
cab[vermelho] = 0

out_cab = np.dstack([R, G, B, cab]).astype(np.uint8)
out_rabo = np.dstack([R, G, B, np.where(rabo, A, 0)]).astype(np.uint8)
Image.fromarray(out_cab, "RGBA").save(os.path.join(D, "img", "dora_cabeca_600.png"))
Image.fromarray(out_rabo, "RGBA").save(os.path.join(D, "img", "dora_rabo_600.png"))
print("ok: dora_cabeca_600.png e dora_rabo_600.png | rabo px:", int(rabo.sum()), "cabeca px:", int((cab > 0).sum()))
