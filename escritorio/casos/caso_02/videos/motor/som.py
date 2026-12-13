#!/usr/bin/env python3
"""Trilha dos vídeos b0 a b5 do caso 02 (A Noite do Farol Branco). numpy + ffmpeg, sem scipy.

Som discreto e coerente, sem timbre estranho: mar e sala de fundo baixos, estática suave no rádio,
gotas com eco no túnel, passos metálicos na escada, zumbido do gerador que cai e volta. Nada agudo e
nada de voz. Níveis: média perto de -26 dBFS, pico abaixo de -3 dBFS. Fade igual ao do vídeo (0,5 s de entrada,
0,6 s de saída). Cada trilha sai em WAV e depois vira AAC (64 kbps) no mp4.

Uso:
  python3 som.py --saida <pasta> [b0 b1 ...]   (gera <pasta>/e5_b0.wav ...)
  python3 som.py --medir <pasta>                (volumedetect e espectro grosso de cada WAV)
"""
import argparse
import math
import os
import subprocess
import wave

import numpy as np

SR = 44100


def _rng(seed):
    return np.random.default_rng(seed)


def ruido(n, seed):
    return _rng(seed).standard_normal(n)


def passa_faixa(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1.0 / SR)
    m = ((f >= lo) & (f <= hi)).astype(float)
    k = max(1, min(int(SR * 0.02 / max(1e-9, len(x) / SR)), len(m) // 8))
    if k > 1:
        m = np.convolve(m, np.ones(k) / k, 'same')
    return np.fft.irfft(X * m, len(x))


def passa_baixas(x, corte):
    return passa_faixa(x, 0.0, corte)


def tom(n_seg, f, fase=0.0):
    t = np.arange(n_seg) / SR
    return np.sin(2 * np.pi * f * t + fase)


def pulso(n, at, x, ganho=1.0):
    out = np.zeros(n)
    i = int(at * SR)
    j = min(n, i + len(x))
    if i < n:
        out[i:j] += x[:j - i] * ganho
    return out


def env_ataque_queda(n, ataque, queda):
    e = np.ones(n)
    a = max(1, int(ataque * SR))
    q = max(1, int(queda * SR))
    e[:a] = np.linspace(0, 1, a)
    e[-q:] = np.minimum(e[-q:], np.linspace(1, 0, q))
    return e


def mar(n, nivel=1.0, seed=1):
    """Onda suave: ruído grave com ondulação lenta, sem espuma."""
    t = np.arange(n) / SR
    base = passa_faixa(ruido(n, seed), 90, 420)
    onda = 0.6 + 0.4 * np.sin(2 * np.pi * t / 5.3) ** 2
    return base * onda * nivel


def gota(n_at, n, at, grave=False, seed=3):
    """Gota com eco: senoide que desce de frequência e cai rápido."""
    dur = 0.12
    tt = np.arange(int(dur * SR)) / SR
    f = (520 if grave else 1500) * np.exp(-tt * 9) + (300 if grave else 700)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 38)
    out = pulso(n, at, x, 0.5)
    # eco: duas réplicas atenuadas
    for d, g in ((0.23, 0.35), (0.51, 0.18)):
        out += pulso(n, at + d, x, 0.5 * g)
    return out


def clique(n, at, f=180, dur=0.03, ganho=0.4, seed=5):
    tt = np.arange(int(dur * SR)) / SR
    x = passa_faixa(_rng(seed).standard_normal(len(tt)), 300, 3000) * np.exp(-tt * 120)
    return pulso(n, at, x, ganho)


def baque(n, at, f=70, dur=0.35, ganho=0.5):
    tt = np.arange(int(dur * SR)) / SR
    x = np.sin(2 * np.pi * (f * np.exp(-tt * 6)) * tt) * np.exp(-tt * 11)
    return pulso(n, at, x, ganho)


def estatica(n, nivel, seed=7):
    """Chiado de rádio: faixa média com estalos discretos."""
    base = passa_faixa(ruido(n, seed), 900, 3800) * 0.9
    t = np.arange(n) / SR
    base *= 0.75 + 0.25 * np.sin(2 * np.pi * 0.9 * t)
    return base * nivel


def bipe(n, at, f=880, dur=0.16, ganho=0.25):
    tt = np.arange(int(dur * SR)) / SR
    x = np.sin(2 * np.pi * f * tt) * env_ataque_queda(len(tt), 0.01, 0.05)
    return pulso(n, at, x, ganho)


def ferro(n, at, dur=0.4, ganho=0.25, seed=11):
    """Passo em metal de grade: ruído agudo e rápido, com estalo."""
    tt = np.arange(int(dur * SR)) / SR
    x = passa_faixa(_rng(seed).standard_normal(len(tt)), 1100, 2600) * np.exp(-tt * 14)
    x += np.sin(2 * np.pi * 1450 * tt) * np.exp(-tt * 22) * 0.4
    return pulso(n, at, x, ganho)


def gerador(n, nivel, cai_em=None, volta_em=None, seed=13):
    """Zumbido grave do gerador (50 Hz e harmônicos), com corte e retorno."""
    t = np.arange(n) / SR
    z = (np.sin(2 * np.pi * 50 * t) + 0.45 * np.sin(2 * np.pi * 100 * t) + 0.18 * np.sin(2 * np.pi * 150 * t))
    z = z * (0.92 + 0.08 * np.sin(2 * np.pi * 0.7 * t)) * nivel
    g = np.ones(n)
    if cai_em is not None:
        i = int(cai_em * SR)
        g[i:] = 0.0
        if volta_em is not None:
            j = int(volta_em * SR)
            g[j:] = 1.0
            # arranque: sobe em 0,25 s
            k = min(n, j + int(0.25 * SR))
            g[j:k] = np.linspace(0.0, 1.0, k - j)
    return z * g


def ambiente_sala(n, nivel, seed=21):
    return passa_faixa(ruido(n, seed), 60, 500) * nivel


def _normaliza(x, media_db=-25.0, pico_db=-6.0):
    rms = math.sqrt(np.mean(x ** 2) + 1e-12)
    alvo = 10 ** (media_db / 20)
    x = x * (alvo / rms)
    pico = np.max(np.abs(x)) + 1e-12
    if 20 * math.log10(pico) > pico_db:
        x = x * (10 ** (pico_db / 20) / pico)
    return x


def faixa_fades(x, dur_entrada=0.5, dur_saida=0.6):
    n = len(x)
    e = np.ones(n)
    a = int(dur_entrada * SR)
    b = int(dur_saida * SR)
    e[:a] = np.linspace(0, 1, a)
    e[-b:] = np.minimum(e[-b:], np.linspace(1, 0, b))
    return x * e


def cena(nome):
    if nome == 'b0':
        n = int(9.0 * SR)
        x = mar(n, 0.55, 1) * 0.6 + ambiente_sala(n, 0.02, 4)
        x += gerador(n, 0.012)
        for k in range(4):
            x += clique(n, 1.2 + k * 2.0, ganho=0.10, seed=30 + k)
        return x
    if nome == 'b1':
        n = int(8.2 * SR)
        x = ambiente_sala(n, 0.03, 5)
        x += pulso(n, 3.3, passa_faixa(ruido(int(0.5 * SR), 8), 400, 2500) * env_ataque_queda(int(0.5 * SR), 0.2, 0.3), 0.18)
        x += clique(n, 5.2, ganho=0.35, seed=9)
        x += baque(n, 6.4, f=85, dur=0.4, ganho=0.22)
        return x
    if nome == 'b2':
        n = int(7.0 * SR)
        est = estatica(n, 0.05, 17) * env_ataque_queda(n, 0.6, 0.8)
        x = est + mar(n, 0.22, 2) * 0.5
        x += bipe(n, 1.3, 880, 0.16, 0.12) + bipe(n, 1.5, 880, 0.12, 0.10)
        x += bipe(n, 4.2, 660, 0.18, 0.12)
        return x
    if nome == 'b3':
        n = int(7.0 * SR)
        x = passa_baixas(ruido(n, 40), 110) * 0.06
        x += gota(n, n, 0.8, grave=True) * 0.6
        x += gota(n, n, 2.5, seed=4) * 0.55
        x += gota(n, n, 4.9, grave=True) * 0.55
        x += gota(n, n, 6.1, seed=5) * 0.45
        x += pulso(n, 1.2, passa_faixa(ruido(int(0.5 * SR), 50), 300, 1400) * env_ataque_queda(int(0.5 * SR), 0.05, 0.4), 0.14)
        x += baque(n, 3.4, f=65, dur=0.5, ganho=0.22)
        return x
    if nome == 'b4':
        n = int(7.0 * SR)
        x = ambiente_sala(n, 0.02, 6) + gerador(n, 0.0)
        for at in (0.6, 1.4, 2.2):
            x += ferro(n, at, ganho=0.13, seed=int(at * 10))
        rangido = passa_faixa(ruido(n, 60), 700, 2600)
        t = np.arange(n) / SR
        jan = np.where((t > 1.5) & (t < 4.6), 0.5 + 0.5 * np.sin(2 * np.pi * 1.1 * t), 0.0)
        x += rangido * jan * 0.07
        x += clique(n, 4.2, ganho=0.25, seed=12)
        return x
    if nome == 'b5':
        n = int(9.0 * SR)
        x = gerador(n, 0.07, cai_em=2.6, volta_em=6.2)
        x += ambiente_sala(n, 0.02, 8)
        x += clique(n, 2.6, ganho=0.5, seed=14)
        x += clique(n, 5.9, ganho=0.4, seed=15)
        x += baque(n, 5.9, f=110, dur=0.2, ganho=0.12)
        x += clique(n, 6.4, ganho=0.2, seed=16)
        return x
    raise SystemExit(f'cena desconhecida: {nome}')


def escreve_wav(caminho, x):
    x = np.clip(x, -1, 1)
    pcm = (x * 32767).astype('<i2')
    with wave.open(caminho, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def medir(pasta):
    for f in sorted(os.listdir(pasta)):
        if not f.endswith('.wav'):
            continue
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', os.path.join(pasta, f), '-af', 'volumedetect', '-f', 'null', '-'],
                           capture_output=True, text=True)
        linhas = [l.strip() for l in r.stderr.splitlines() if 'mean_volume' in l or 'max_volume' in l]
        print(f, ' | '.join(linhas))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('videos', nargs='*', default=['b0', 'b1', 'b2', 'b3', 'b4', 'b5'])
    ap.add_argument('--saida', default='')
    ap.add_argument('--medir', default='')
    a = ap.parse_args()
    if a.medir:
        medir(a.medir)
        return
    os.makedirs(a.saida, exist_ok=True)
    for v in a.videos:
        x = cena(v)
        x = faixa_fades(x)
        x = _normaliza(x)
        escreve_wav(os.path.join(a.saida, f'e5_{v}.wav'), x)
        print('ok', v, f'{len(x) / SR:.2f} s')


if __name__ == '__main__':
    main()
