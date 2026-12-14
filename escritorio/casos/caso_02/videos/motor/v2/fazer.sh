#!/bin/bash
# Gera todos os quadros de um vídeo: fazer.sh <b0..b5> <pasta_trabalho>
export PLAYWRIGHT_MODULE=/opt/node22/lib/node_modules/playwright
D="$(cd "$(dirname "$0")" && pwd)"; V=$1; W=$2
case $V in b0) N=216;; b1) N=197;; b2|b3|b4) N=168;; b5) N=216;; esac
rm -rf $W/$V; mkdir -p $W/$V/raw
Q=$(( (N+3)/4 ))
for i in 0 1 2 3; do a=$((i*Q)); b=$(( (i+1)*Q )); [ $b -gt $N ] && b=$N; node $D/render.js $V $W/$V/raw $a $b & done; wait
python3 $D/post.py $W/$V/raw $W/$V/fr
rm -rf $W/$V/raw
echo "ok $V $(ls $W/$V/fr | wc -l) quadros"
