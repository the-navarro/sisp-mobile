#!/usr/bin/env python3
"""Folhas de conferência dos vídeos e5_b0..b5 (versão 2).
 conferencia.py folha <pasta_mp4> <saida.png>      6 linhas (b0..b5) x quadros em 0,4/1,6/3,2/4,8 s, fim e pôster
 conferencia.py comparar <pasta_e5> <assets_v> <saida.png> [ref=e3]   linhas alternadas ref x e5, mesmos instantes relativos
"""
import os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

DUR5 = {'b0': 9.0, 'b1': 8.2, 'b2': 7.0, 'b3': 7.0, 'b4': 7.0, 'b5': 9.0}


def dur(mp4):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4], capture_output=True, text=True)
    return float(r.stdout.strip())


def quadro(mp4, t, tmp, nome):
    png = os.path.join(tmp, nome + '.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', mp4, '-frames:v', '1', png], check=True)
    return Image.open(png).convert('RGB')


def folha(pasta, saida):
    cols = ['0,4 s', '1,6 s', '3,2 s', '4,8 s', 'fim', 'pôster']
    tw, th, pad = 150, 267, 30
    sh = Image.new('RGB', (pad + len(cols) * (tw + 6), 6 * (th + 8) + 22), (26, 26, 32))
    d = ImageDraw.Draw(sh)
    fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14)
    fr = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 11)
    with tempfile.TemporaryDirectory() as tmp:
        for r, v in enumerate(['b0', 'b1', 'b2', 'b3', 'b4', 'b5']):
            y = 20 + r * (th + 8)
            d.text((4, y + th // 2 - 8), v, font=fb, fill=(230, 230, 230))
            mp4 = os.path.join(pasta, f'e5_{v}.mp4')
            for c, lab in enumerate(cols):
                x = pad + c * (tw + 6)
                if lab == 'pôster':
                    im = Image.open(os.path.join(pasta, f'e5_{v}.jpg')).convert('RGB')
                else:
                    t = DUR5[v] - 0.4 if lab == 'fim' else float(lab.replace(' s', '').replace(',', '.'))
                    im = quadro(mp4, t, tmp, f'{v}{c}')
                sh.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    for c, lab in enumerate(cols):
        d.text((pad + c * (tw + 6) + 4, 3), lab, font=fr, fill=(200, 200, 200))
    sh.save(saida)
    print('ok', saida, sh.size)


def comparar(pasta5, assets, saida, ref='e3'):
    fr = [0.12, 0.3, 0.5, 0.7, 0.93]
    tw, th, pad = 120, 213, 36
    sh = Image.new('RGB', (pad + len(fr) * (tw + 4), 12 * (th + 4) + 22), (26, 26, 32))
    d = ImageDraw.Draw(sh)
    fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 12)
    ft = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 10)
    with tempfile.TemporaryDirectory() as tmp:
        for r, v in enumerate(['b0', 'b1', 'b2', 'b3', 'b4', 'b5']):
            for k, (cj, mp4) in enumerate([(ref, os.path.join(assets, f'{ref}_{v}.mp4')), ('e5', os.path.join(pasta5, f'e5_{v}.mp4'))]):
                y = 20 + (2 * r + k) * (th + 4)
                d.text((3, y + th // 2 - 14), f'{cj}\n{v}', font=fb, fill=(255, 214, 120) if cj == 'e5' else (200, 200, 210))
                D = dur(mp4)
                for c, u in enumerate(fr):
                    im = quadro(mp4, min(D - 0.3, u * D), tmp, f'{cj}{v}{c}')
                    sh.paste(im.resize((tw, th), Image.LANCZOS), (pad + c * (tw + 4), y))
    for c, u in enumerate(fr):
        d.text((pad + c * (tw + 4) + 4, 4), f'{int(u * 100)}%', font=ft, fill=(200, 200, 200))
    sh.save(saida)
    print('ok', saida, sh.size)


if __name__ == '__main__':
    if sys.argv[1] == 'folha':
        folha(sys.argv[2], sys.argv[3])
    else:
        comparar(sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else 'e3')
