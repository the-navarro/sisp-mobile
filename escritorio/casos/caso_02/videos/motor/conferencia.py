#!/usr/bin/env python3
"""Folha de conferência dos vídeos b0 a b5 do caso 02: cinco quadros de cada MP4 (0,4 s, 1,6 s, 3,2 s,
4,8 s e o último, 0,3 s antes do fim, que é o quadro congelado sob a legenda) e o pôster.
Uso: python3 conferencia.py <pasta_com_e5_bN.mp4_e_jpg> <saida.png>"""
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont

DUR = {'b0': 9.0, 'b1': 8.2, 'b2': 7.0, 'b3': 7.0, 'b4': 7.0, 'b5': 9.0}
COLS = ['0,4 s', '1,6 s', '3,2 s', '4,8 s', 'fim', 'pôster']


def main():
    pasta, saida = sys.argv[1], sys.argv[2]
    tw, th, pad = 96, 170, 30
    sh = Image.new('RGB', (pad + len(COLS) * (tw + 6), 6 * (th + 8) + 10), (30, 30, 36))
    d = ImageDraw.Draw(sh)
    fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14)
    fr = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 10)
    with tempfile.TemporaryDirectory() as tmp:
        for r, v in enumerate(['b0', 'b1', 'b2', 'b3', 'b4', 'b5']):
            y = 10 + r * (th + 8)
            d.text((4, y + th // 2 - 8), v, font=fb, fill=(230, 230, 230))
            mp4 = os.path.join(pasta, f'e5_{v}.mp4')
            for c, lab in enumerate(COLS):
                x = pad + c * (tw + 6)
                if lab == 'pôster':
                    im = Image.open(os.path.join(pasta, f'e5_{v}.jpg'))
                else:
                    t = DUR[v] - 0.3 if lab == 'fim' else float(lab.replace(' s', '').replace(',', '.'))
                    png = os.path.join(tmp, f'{v}_{c}.png')
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', mp4,
                                    '-frames:v', '1', png], check=True)
                    im = Image.open(png)
                sh.paste(im.convert('RGB').resize((tw, th), Image.LANCZOS), (x, y))
    for c, lab in enumerate(COLS):
        d.text((pad + c * (tw + 6) + 4, 0), lab, font=fr, fill=(200, 200, 200))
    sh.save(saida)
    print('ok', saida, sh.size)


if __name__ == '__main__':
    main()
