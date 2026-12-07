"""Quadros -> mp4 e medidas. Usa escritorio/scripts/frames_para_mp4.py (H.264, 450x800, 24 fps, sem áudio,
fade de preto de 0,5 s no início e 0,6 s no fim, limite de KB com aumento do crf, pôster .jpg).
"""
import json
import os
import subprocess
import sys

REPO = '/home/user/sisp-mobile'
FRAMES_PY = os.path.join(REPO, 'escritorio', 'scripts', 'frames_para_mp4.py')


def montar(pasta_quadros, saida_sem_ext, fps=24, limite_kb=500, poster_s=2.0):
    """Gera saida_sem_ext.mp4 e saida_sem_ext.jpg a partir de f0000.png... em pasta_quadros."""
    subprocess.run([sys.executable, FRAMES_PY, pasta_quadros, saida_sem_ext, str(fps), str(limite_kb),
                    str(poster_s)], check=True)


def medir(caminho):
    """Largura, altura, fps, duração, pixel format, tamanho em KB e codec (ffprobe)."""
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                          'stream=width,height,r_frame_rate,pix_fmt,codec_name,nb_frames:format=duration,size',
                          '-of', 'json', caminho], check=True, capture_output=True, text=True).stdout
    j = json.loads(out)
    st, fm = j['streams'][0], j['format']
    return {
        'arquivo': os.path.basename(caminho),
        'codec': st.get('codec_name'),
        'largura': st.get('width'), 'altura': st.get('height'),
        'fps': st.get('r_frame_rate'), 'pix_fmt': st.get('pix_fmt'),
        'quadros': int(st.get('nb_frames', 0) or 0),
        'duracao_s': round(float(fm['duration']), 2),
        'kb': round(int(fm['size']) / 1024),
        'audio': 'não (sem trilha)',
    }
