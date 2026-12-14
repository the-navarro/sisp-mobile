#!/usr/bin/env python3
"""Pós-processamento: reduz 900x1600 -> 450x800 (LANCZOS), bloom nos pontos quentes, vinheta, grão leve.
Uso: post.py <pasta_bruta> <pasta_final> [--seed N]"""
import os, sys, glob
import numpy as np
from PIL import Image, ImageFilter

W, H = 450, 800
_yy, _xx = np.mgrid[0:H, 0:W].astype(np.float32)
_r = np.sqrt(((_xx - 225) / 270) ** 2 + ((_yy - 380) / 500) ** 2)
VIN = np.clip(1.06 - 0.50 * np.clip(_r - 0.55, 0, 1.2) ** 1.4, 0.38, 1.0)[..., None].astype(np.float32)


def proc(src, dst, k, grao=2.2):
    im = Image.open(src).convert('RGB').resize((W, H), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    quente = np.clip(lum - 150, 0, None)[..., None] * (a / np.maximum(a.max(2, keepdims=True), 1)) * 1.6
    bl = np.asarray(Image.fromarray(np.clip(quente, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(9))).astype(np.float32)
    bl2 = np.asarray(Image.fromarray(np.clip(quente, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)
    a = a + bl * 0.55 + bl2 * 0.25
    a = a * VIN
    rng = np.random.default_rng(1000 + k // 2)  # grão muda a cada 2 quadros (mais leve para o codec)
    n = rng.standard_normal((H, W, 1)).astype(np.float32) * grao
    a = a + n
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(dst)


def _w(a):
    proc(*a)


if __name__ == '__main__':
    from multiprocessing import Pool
    src, dst = sys.argv[1], sys.argv[2]
    os.makedirs(dst, exist_ok=True)
    jobs = [(f, os.path.join(dst, os.path.basename(f)), k) for k, f in enumerate(sorted(glob.glob(os.path.join(src, '*.png'))))]
    with Pool(4) as p:
        p.map(_w, jobs, chunksize=8)
