#!/bin/bash
# Monta e5_b0..b5 a partir dos quadros (fazer.sh) e das trilhas (som.py).
# Uso: montar.sh <pasta_trabalho> <pasta_saida> [b0 b1 ...]
set -euo pipefail
W="$1"; OUT="$2"; shift 2
VS="${@:-b0 b1 b2 b3 b4 b5}"
D="$(cd "$(dirname "$0")" && pwd)"
SC="$(cd "$D/../../../../../scripts" && pwd)"
mkdir -p "$OUT"
declare -A POS=( [b0]=8.6 [b1]=6.6 [b2]=5.0 [b3]=6.0 [b4]=5.8 [b5]=8.0 )
for v in $VS; do
  tmp="$W/tmp_$v"
  python3 "$SC/frames_para_mp4.py" "$W/$v/fr" "$tmp" 24 410 "${POS[$v]}"
  ffmpeg -y -loglevel error -i "$tmp.mp4" -i "$W/som/e5_$v.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 64k -ac 1 -ar 44100 -af apad -t "$(ffprobe -v error -show_entries format=duration -of csv=p=0 $tmp.mp4)" -movflags +faststart "$OUT/e5_$v.mp4"
  mv "$tmp.jpg" "$OUT/e5_$v.jpg"; rm -f "$tmp.mp4"
  echo "ok $v $(( $(stat -c%s $OUT/e5_$v.mp4) / 1024 )) KB"
done
