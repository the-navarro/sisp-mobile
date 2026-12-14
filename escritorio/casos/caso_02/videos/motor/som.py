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


def _normaliza(x, media_db=-25.0, pico_db=-4.5):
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


def sino(n, at, f=880, dur=0.9, ganho=0.12):
    """Sininho discreto do anel dourado: senoide com harmônico e queda lenta."""
    tt = np.arange(int(dur * SR)) / SR
    x = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * f * 2.01 * tt)) * np.exp(-tt * 5.5)
    return pulso(n, at, x * env_ataque_queda(len(tt), 0.004, 0.05), ganho)


def whoosh(n, at, dur=0.4, ganho=0.1, sobe=True, seed=71):
    """Passagem de ar: ruído de faixa média com envelope em sino."""
    m = int(dur * SR)
    x = passa_faixa(_rng(seed).standard_normal(m), 500, 3200)
    e = np.sin(np.linspace(0, np.pi, m)) ** (2.0 if sobe else 1.2)
    return pulso(n, at, x * e, ganho)


def obturador(n, at, ganho=0.35):
    """Disparo de câmera: dois cliques secos e um estalo de flash."""
    x = clique(n, at, ganho=ganho, seed=41) + clique(n, at + 0.07, ganho=ganho * 0.8, seed=42)
    return x + baque(n, at + 0.02, f=190, dur=0.08, ganho=ganho * 0.25)


def impacto(n, at, ganho=0.6):
    """Carimbo batendo: baque grave, estalo seco e cauda curta de sala."""
    x = baque(n, at, f=78, dur=0.55, ganho=ganho)
    x += clique(n, at, ganho=ganho * 0.8, seed=51)
    tt = np.arange(int(0.45 * SR)) / SR
    cauda = passa_faixa(_rng(52).standard_normal(len(tt)), 200, 1400) * np.exp(-tt * 9)
    return x + pulso(n, at + 0.01, cauda, ganho * 0.22)


def passo_agua(n, at, ganho=0.12, seed=61):
    tt = np.arange(int(0.22 * SR)) / SR
    x = passa_faixa(_rng(seed).standard_normal(len(tt)), 250, 1800) * np.exp(-tt * 16)
    return pulso(n, at, x, ganho) + baque(n, at, f=95, dur=0.12, ganho=ganho * 0.5)


def clang(n, at, ganho=0.25, seed=81):
    tt = np.arange(int(0.6 * SR)) / SR
    x = (np.sin(2 * np.pi * 410 * tt) + 0.6 * np.sin(2 * np.pi * 1130 * tt) + 0.3 * np.sin(2 * np.pi * 1870 * tt)) * np.exp(-tt * 11)
    x += passa_faixa(_rng(seed).standard_normal(len(tt)), 900, 3500) * np.exp(-tt * 40) * 0.5
    return pulso(n, at, x, ganho)


def tique(n, at, ganho=0.08):
    return clique(n, at, ganho=ganho, seed=int(at * 100) % 97 + 3)


def cena(nome):
    if nome == 'b0':
        n = int(9.0 * SR)
        x = mar(n, 0.5, 1) * 0.6 + ambiente_sala(n, 0.02, 4) + gerador(n, 0.012)
        # cartões acendem a cada 0,6 s (1,0 a 4,0 s), discretos
        for k, at in enumerate((1.0, 1.6, 2.2, 2.8, 3.4, 4.0)):
            x += clique(n, at, ganho=0.16, seed=30 + k) + baque(n, at, f=120, dur=0.12, ganho=0.07) + sino(n, at + 0.05, 660 + 40 * k, 0.5, 0.035)
        # tensão (4,6 a 5,2 s): zumbido grave que sobe e passagem de ar do feixe
        m = int(0.7 * SR)
        tt = np.arange(m) / SR
        tens = np.sin(2 * np.pi * (60 + 30 * tt / 0.7) * tt) * np.linspace(0, 1, m) ** 2
        x += pulso(n, 4.55, tens, 0.05) + whoosh(n, 4.6, 0.6, 0.06)
        # revelação (5,2 s): batida grave + acorde curto (lá menor, aberto)
        x += baque(n, 5.2, f=62, dur=0.9, ganho=0.55) + clique(n, 5.2, ganho=0.2, seed=61)
        tc = np.arange(int(1.6 * SR)) / SR
        ac = sum(np.sin(2 * np.pi * f0 * tc) for f0 in (110.0, 164.8, 220.0, 329.6)) * np.exp(-tc * 2.2)
        x += pulso(n, 5.2, ac * env_ataque_queda(len(tc), 0.01, 0.4), 0.07)
        x += sino(n, 5.3, 880, 1.6, 0.05)
        return x
    if nome == 'b1':
        n = int(8.2 * SR)
        x = ambiente_sala(n, 0.03, 5)
        x += pulso(n, 0.6, passa_faixa(ruido(int(1.6 * SR), 8), 1200, 4200) * 0.03 * np.sin(np.linspace(0, np.pi, int(1.6 * SR))) , 1.0)
        x += pulso(n, 2.2, passa_faixa(ruido(int(1.0 * SR), 9), 1200, 4200) * 0.03 * np.sin(np.linspace(0, np.pi, int(1.0 * SR))), 1.0)
        x += obturador(n, 3.42) + whoosh(n, 3.45, 0.6, 0.10, False)
        x += whoosh(n, 3.7, 0.75, 0.09, False, seed=72)
        x += whoosh(n, 5.2, 0.32, 0.12, True, seed=73)
        x += impacto(n, 5.5, 0.62)
        return x
    if nome == 'b2':
        n = int(7.0 * SR)
        est = estatica(n, 0.05, 17) * env_ataque_queda(n, 0.6, 0.8)
        jan = np.zeros(n)
        t_ = np.arange(n) / SR
        jan = np.where((t_ > 1.6) & (t_ < 3.7), 1.0, 0.25)
        x = est * jan * 1.6 + mar(n, 0.18, 2) * 0.5 + ambiente_sala(n, 0.02, 3) + gerador(n, 0.01)
        x += bipe(n, 1.4, 880, 0.14, 0.11) + bipe(n, 1.58, 880, 0.12, 0.09) + bipe(n, 4.9, 660, 0.18, 0.08)
        for k in range(8):
            x += tique(n, 3.0 + k * 0.09, 0.09)
        x += sino(n, 3.95, 880, 1.2, 0.12) + sino(n, 4.05, 1320, 1.0, 0.04)
        return x
    if nome == 'b3':
        n = int(7.0 * SR)
        x = passa_baixas(ruido(n, 40), 110) * 0.06
        # gotas nos instantes em que tocam a poça
        for per, ph in ((1.7, 0.2), (2.3, 1.1), (2.9, 2.0)):
            k = 0
            while True:
                at = k * per + 0.28 * per - ph
                k += 1
                if at < 0:
                    continue
                if at > 6.7:
                    break
                x += gota(n, n, at, grave=(k % 2 == 0), seed=3 + k) * 0.5
        for at in (0.55, 0.95, 1.3, 1.65):
            x += passo_agua(n, at, 0.12, seed=int(at * 100))
        x += pulso(n, 2.3, passa_faixa(ruido(int(0.6 * SR), 50), 300, 1400) * env_ataque_queda(int(0.6 * SR), 0.1, 0.4), 0.07)
        x += clang(n, 3.04, 0.32) + baque(n, 3.04, f=110, dur=0.3, ganho=0.35) + whoosh(n, 2.85, 0.22, 0.12, True, seed=74)
        x += baque(n, 3.7, f=62, dur=0.5, ganho=0.3) + passo_agua(n, 3.72, 0.16, seed=75)
        x += sino(n, 4.35, 880, 1.2, 0.1) + sino(n, 5.45, 740, 1.2, 0.1)
        return x
    if nome == 'b4':
        n = int(7.0 * SR)
        x = ambiente_sala(n, 0.02, 6) + mar(n, 0.12, 9) * 0.5
        for at in (1.48, 2.38, 3.28, 4.1):
            x += ferro(n, at, ganho=0.15, seed=int(at * 10)) + clang(n, at, 0.05, seed=int(at * 7))
        t_ = np.arange(n) / SR
        rangido = passa_faixa(ruido(n, 60), 700, 2600)
        jan = np.where((t_ > 1.5) & (t_ < 4.6), 0.5 + 0.5 * np.sin(2 * np.pi * 1.1 * t_), 0.0)
        x += rangido * jan * 0.04
        x += clique(n, 4.2, ganho=0.22, seed=12) + whoosh(n, 4.95, 0.45, 0.08, True, seed=76)
        x += sino(n, 4.55, 880, 1.2, 0.1) + sino(n, 5.65, 740, 1.2, 0.1)
        return x
    if nome == 'b5':
        n = int(9.0 * SR)
        x = gerador(n, 0.07, cai_em=2.62, volta_em=6.3)
        x += ambiente_sala(n, 0.02, 8)
        # clique do interruptor e queda
        x += clique(n, 2.52, ganho=0.5, seed=14) + baque(n, 2.6, f=95, dur=0.25, ganho=0.22)
        tt = np.arange(int(1.4 * SR)) / SR
        x += pulso(n, 2.62, np.sin(2 * np.pi * np.cumsum(180 * np.exp(-tt * 2.4) + 40) / SR) * np.exp(-tt * 2.2), 0.05)
        # relógio andando no escuro (batidas aceleradas)
        at = 3.0
        passo = 0.5
        while at < 5.5:
            x += clique(n, at, ganho=0.12, seed=int(at * 50) % 90 + 1)
            passo = max(0.1, passo * 0.93)
            at += passo
        x += clique(n, 6.13, ganho=0.4, seed=15) + baque(n, 6.3, f=110, dur=0.22, ganho=0.16) + clique(n, 6.3, ganho=0.35, seed=16)
        x += clique(n, 6.4, ganho=0.15, seed=17) + clique(n, 6.5, ganho=0.1, seed=18)
        x += whoosh(n, 7.0, 0.7, 0.07, False, seed=77) + sino(n, 7.65, 880, 1.2, 0.1) + sino(n, 8.25, 1320, 0.9, 0.05)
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
