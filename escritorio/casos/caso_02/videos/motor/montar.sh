#!/usr/bin/env bash
# Monta os vídeos b0 a b5 do caso 02 a partir dos quadros PNG e da trilha WAV.
# Uso: montar.sh <pasta_quadros_raiz> <pasta_saida>
#   <pasta_quadros_raiz>/<b0..b5>/f0000.png ...  e  <pasta_quadros_raiz>/e5_<b>.wav
# Saída: <pasta_saida>/e5_<b>.mp4 (H.264 450x800 24 fps, AAC 64 kbps, faststart) e e5_<b>.jpg (pôster aos 2 s)
set -euo pipefail
RAIZ="$1"
SAIDA="$2"
HERE="$(cd "$(dirname "$0")" && pwd)"
SCRIPTS="$(cd "$HERE/../../../../scripts" && pwd)"
mkdir -p "$SAIDA"
for v in b0 b1 b2 b3 b4 b5; do
  base="$SAIDA/e5_$v"
  tmp="$RAIZ/tmp_$v"
  # vídeo sem som, com fade de preto (0,5 s de entrada, 0,6 s de saída) e pôster
  python3 "$SCRIPTS/frames_para_mp4.py" "$RAIZ/$v" "$tmp" 24 500 2.0
  # trilha AAC e mux, sem recodificar o vídeo
  ffmpeg -y -loglevel error -i "$tmp.mp4" -i "$RAIZ/e5_$v.wav" \
    -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 64k -ac 1 -ar 44100 \
    -shortest -movflags +faststart "$base.mp4"
  mv "$tmp.jpg" "$base.jpg"
  rm -f "$tmp.mp4"
  kb=$(( $(stat -c%s "$base.mp4") / 1024 ))
  echo "ok $base.mp4 ${kb} KB"
done
