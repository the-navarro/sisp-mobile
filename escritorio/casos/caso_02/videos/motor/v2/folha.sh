#!/bin/bash
# uso: folha.sh <video> <saida_dir> t1,t2,...  -> folha.png (3 por linha)
export PLAYWRIGHT_MODULE=/opt/node22/lib/node_modules/playwright
D="$(cd "$(dirname "$0")" && pwd)"; V=$1; O=$2; T=$3
rm -rf $O; node $D/render.js $V $O/raw 0 0 --t=$T && python3 $D/post.py $O/raw $O/fin && python3 - "$O" <<'P'
import sys,glob
from PIL import Image
O=sys.argv[1]; fs=sorted(glob.glob(O+'/fin/*.png')); n=len(fs); c=3 if n>3 else n
r=(n+c-1)//c; sh=Image.new('RGB',(450*c,800*r))
for i,f in enumerate(fs): sh.paste(Image.open(f),((i%c)*450,(i//c)*800))
sh.save(O+'/folha.png')
P
