#!/usr/bin/env python3
"""Renderiza um SVG (ou HTML) em PNG/WebP/JPG com Chromium (Playwright). Sem chave de API.
Uso: python3 render_svg.py cena.svg saida.webp 600 900 [qualidade]"""
import sys, os
from playwright.sync_api import sync_playwright
from PIL import Image
def main():
    if len(sys.argv) < 5:
        sys.exit("uso: render_svg.py entrada.svg|html saida.(png|webp|jpg) LARGURA ALTURA [qualidade=88]")
    src, out, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    q = int(sys.argv[5]) if len(sys.argv) > 5 else 88
    if not os.path.exists(src): sys.exit(f"arquivo não existe: {src}")
    html = open(src, encoding="utf-8").read()
    if src.lower().endswith(".svg"):
        html = f"<html><body style='margin:0;background:#000'>{html}</body></html>"
    tmp = os.path.splitext(out)[0] + "__tmp.png"
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
        pg.set_content(html); pg.wait_for_timeout(200)
        pg.screenshot(path=tmp, omit_background=out.lower().endswith((".png", ".webp"))); b.close()
    im = Image.open(tmp)
    ext = out.lower().rsplit(".", 1)[-1]
    if ext == "png": im.save(out)
    elif ext == "webp": im.save(out, "WEBP", quality=q)
    else: im.convert("RGB").save(out, "JPEG", quality=q)
    os.remove(tmp); print("ok:", out, im.size, os.path.getsize(out) // 1024, "KB")
main()
