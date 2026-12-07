#!/usr/bin/env python3
"""Pasta de frames PNG -> mp4 (H.264, yuv420p, faststart, sem áudio) <= limite de KB, + pôster .jpg.
Uso: python3 frames_para_mp4.py pasta_frames saida_sem_extensao [fps=24] [limite_kb=500] [poster_s=2.0]
Frames devem se chamar f0000.png, f0001.png ... (ordem alfabética)."""
import sys, os, glob, subprocess, shutil
def main():
    if len(sys.argv) < 3: sys.exit("uso: frames_para_mp4.py pasta_frames saida [fps] [limite_kb] [poster_s]")
    pasta, saida = sys.argv[1], sys.argv[2]
    fps = int(sys.argv[3]) if len(sys.argv) > 3 else 24
    lim = int(sys.argv[4]) if len(sys.argv) > 4 else 500
    ps = float(sys.argv[5]) if len(sys.argv) > 5 else 2.0
    if not shutil.which("ffmpeg"): sys.exit("ffmpeg não encontrado no PATH")
    fr = sorted(glob.glob(os.path.join(pasta, "*.png")))
    if not fr: sys.exit(f"nenhum PNG em {pasta}")
    dur = len(fr) / fps
    # fade de preto: entrada 0.5 s, saída 0.6 s
    vf = f"fade=t=in:st=0:d=0.5,fade=t=out:st={dur-0.6:.3f}:d=0.6,format=yuv420p"
    for crf in range(30, 41):
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(fps), "-i", os.path.join(pasta, "f%04d.png"),
               "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-movflags", "+faststart", "-an", saida + ".mp4"]
        subprocess.run(cmd, check=True)
        kb = os.path.getsize(saida + ".mp4") / 1024
        if kb <= lim: break
    else: print(f"AVISO: ficou com {kb:.0f} KB, acima de {lim} KB com crf 40")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", saida + ".mp4", "-ss", str(ps), "-frames:v", "1", "-q:v", "3", saida + ".jpg"], check=True)
    print(f"ok: {saida}.mp4 {kb:.0f} KB crf={crf} dur={dur:.2f}s + {saida}.jpg")
main()
