# GUIA_IMAGENS_VIDEOS_COMO_FAZEMOS

Escrito pelo chat de imagens e vídeos do SISP, a pedido da Lary. Tudo aqui vem do que eu fiz de fato nesta conversa. Onde eu não sei ou não lembro com certeza, está escrito **"não sei"**.

**Aviso que muda o desenho do escritório de agentes:** eu **não uso nenhum serviço de geração de imagem ou de vídeo** (nada de Gemini, Imagen, Veo, Midjourney ou similar). Não existe prompt de imagem no meu processo. Eu **desenho tudo com código**: SVG e HTML renderizados num Chromium, Python com PIL e numpy, e ffmpeg para o vídeo. Por isso não há chave de API, nem cota, nem custo por imagem. O custo é tempo de máquina.

---

## 1. Ferramentas

| Item | Como faço | Ferramenta e versão | API ou interface |
|---|---|---|---|
| Capa (600×900) | Cena em SVG, renderizada em PNG e convertida para WebP | Chromium via Playwright (Python), PIL | Local, por script. Versões exatas: **não sei** (use `pip show playwright pillow`) |
| Cartão da lista (1152×375) e miniatura/faixa (960×540) | A **mesma cena** da capa, reenquadrada por uma função `cena(W,H,...)` | Igual à capa | Local, por script |
| Cenários | SVG ou HTML com camadas, luz, poeira e vinheta. Saem em JPG | Chromium, PIL | Local |
| Provas | HTML/CSS renderizado com fundo transparente (`omit_background`). Saem em PNG | Chromium | Local |
| Retratos de suspeito | **Não gerei nenhum nesta conversa.** Vieram prontos nos zips da Lary. Como foram feitos: **não sei** | | |
| Vídeos da introdução | Quadros desenhados com PIL/numpy, mais trilha sintetizada por numpy/scipy | ffmpeg (libx264 para o vídeo, AAC para o `.m4a`) | Local |
| Vídeos finais (b0 a b5) | Quadros desenhados com PIL/numpy por um "motor" meu, e depois ffmpeg | ffmpeg, libx264 | Local |
| Recorte de retrato (fila b0 e b1) | OpenCV `grabCut`, com máscara inicial por região | OpenCV 5.0.0 e scikit-image 0.26 estavam instalados | Local |
| Conferência visual | Eu abro PNGs e quadros de vídeo com a ferramenta de leitura de imagem | | Interface do próprio Claude |

Observações honestas:
- Versão do ffmpeg e do Chromium: **não sei** (rode `ffmpeg -version`).
- O ambiente onde eu rodo tem Python 3, Node, Chromium e ffmpeg. Em algumas contas o `pip install` é bloqueado (rede desligada). Trabalho com o que já está instalado.
- Os arquivos de código que usei ficavam em pastas temporárias do meu ambiente e **se perderam** quando o ambiente foi recriado. O que existe agora são os scripts da seção 12, escritos de novo e testados, e que cobrem render, vídeo e conversão. O "motor" completo de figuras e cenas **não está salvo**. Dá para reconstruí-lo e guardá-lo no repositório, e isso é o que eu recomendo (seção 11, passo 0).

## 2. Chaves e acesso

- **Para o que eu faço: nenhuma chave.** Tudo roda local, sem chamar serviço externo.
- O que o ambiente precisa: Python 3 com `playwright` (Chromium já instalado), `Pillow`, `numpy`, e `ffmpeg` no PATH. Para recorte de retrato: `opencv-python`. Para áudio sintetizado: `scipy`.
- Cotas e custos de serviços de imagem: **não sei**, porque não uso nenhum.
- **Se um dia vocês quiserem gerar imagem por API do Google:** não é o que eu uso, então não posso garantir modelo, cota ou preço. Regras que valem para qualquer script:
  1. A chave **nunca** vai em chat, arquivo ou repositório.
  2. Cadastre numa variável de ambiente (`GEMINI_API_KEY`), num cofre ou no gerenciador de segredos do Claude Code. **Onde cadastrar: não sei** (depende da conta e da versão).
  3. O script falha com mensagem clara se a variável faltar. O `gerar_imagem_gemini.py` da seção 12 faz isso, mas **não foi testado contra a API real**.
  4. Nome do modelo e preço: consultar a página oficial do Google AI Studio no dia. Eu não sei qual modelo a conta da Lary lista.

## 3. Estilo

**Noir ilustrado, vetorial chapado.** Em palavras:

- **Paleta:** azul-marinho e preto como base (`#0b1220`, `#121a2c`, azul-acinzentado nas paredes), uma cor de caso por capa (âmbar, verde de farmácia, vinho, ouro de vitrine), e **laranja-âmbar `#eaa73c`** como cor de destaque do jogo (círculo da prova, borda do culpado).
- **Luz:** cone de luz vindo do alto, com poeira flutuando; contorno de luz quente (`~#ffd696`) nas silhuetas; brilho de tela quando há celular ou notebook; vinheta nas bordas.
- **Traço:** formas chapadas, sem contorno grosso, sem textura fotográfica. Gradientes suaves só na luz e no fundo.
- **Terço de baixo:** escuro, sem nada importante. É onde o jogo põe a legenda e os ícones.
- **Pessoas nas reconstruções:** silhuetas escuras com contorno de luz (b2 a b4). Nos desfechos (b5) e em c8, a pessoa aparece em cores, com o rosto do retrato.
- **Evitar:** realismo fotográfico, moldura de celular, texto dentro da capa, logotipos reais, ano real, rosto deformado, sangue explícito, qualquer coisa que copie personagem ou obra conhecida.

**Bloco de estilo fixo.** Como eu não uso prompt de imagem, este bloco vale para **briefings** e para o **cabeçalho dos scripts**. Serve também de prompt, caso um agente use um gerador externo:

```
Estilo SISP: noir ilustrado, vetorial chapado, 2D. Base azul-marinho/preto, um destaque quente (âmbar #eaa73c).
Luz de cima em cone, poeira, contorno de luz quente nas silhuetas, vinheta.
Terço inferior escuro e vazio (legenda do jogo). Sem texto na imagem, sem moldura de celular,
sem realismo fotográfico, sem logotipo ou marca real, sem ano real. Personagens novos, diferentes dos de outros casos.
Cena inteira com paleta própria do caso e um detalhe da história visível.
```

## 4. Modelos de briefing para código (no lugar de "prompt")

Eu não escrevo prompt para gerador. Escrevo uma **especificação curta que vira código**. Template e exemplos reais:

**Capa**
```
Caso: <nome>. Cena: <lugar + objeto da história + pessoa/silhueta>. Paleta própria: <3 cores>.
Luz: <de onde>. Detalhe da história: <objeto>. Terço inferior escuro. Sem texto.
Saídas: capa_<id>.webp 600x900, mini_<id>.webp 960x540, cartao_<id>.webp 1152x375 (mesma cena reenquadrada).
```
Exemplo real 1 (capa v2, "A Última Xícara", c1): mansão sob raio, xícara em destaque, paleta própria, cena inteira, sem texto.
Exemplo real 2 (capa "A Sala Trancada", c9): sala com vitrine de itens raros e silhueta, luz dourada de cima, terço inferior escuro.

**Cenário**
```
Local: <nome>. Elementos fixos: <móveis/objetos>. Hora e luz: <dia/noite, fonte>. Paleta: <cores>.
Escala: pessoa de pé ≈ <N>% da altura. Piso a ~67% da altura. Saída: <caso>_loc_<local>.jpg (~1440x920).
```
Exemplo real 1: `c7_loc_cellfix.jpg`, assistência técnica com gavetas, bancada e lâmpada, luz fria.
Exemplo real 2: `c8_loc_ponto.jpg`, ponto de ônibus à noite, chuva, cruz verde de farmácia.

**Prova**
```
Objeto: <o que é>. Conteúdo legível: <textos curtos>. Fundo transparente. Sem moldura de celular.
Saída: <nome>.png (tamanho: não fixei regra, ver seção 5).
```
Exemplo real 1: `notebook.png`, tela de "Restaurar backup · WhatsApp", barra de cópia e arquivo `.opus`.
Exemplo real 2: `chips.png` (c7).

**Retrato de suspeito**
Não fiz nenhum. Recebi os retratos prontos (`01_fatima.png`, `04_yasmin.png`, `05_gustavo.png` etc., quadrados, com fundo colorido). **Template: não sei**, porque não conheço o processo que os gerou. Se um agente for criar retratos, precisa de um briefing da Lary. Eu não inventaria o template.

**Quadro de vídeo (b0 a b5)**
```
Vídeo: <caso>_b<N>. Duração: <s>. 450x800, 24 fps, sem áudio, fade de preto 0,5 s no início e 0,6 s no fim.
Linha do tempo: 0–x s <ação>; x–y s <prova entra, círculo laranja>; até o fim: <câmera quase parada>.
Posições (tela 450x800): pessoa em x=<>, prova no centro (cx,cy). Tudo importante nos 80% centrais; terço de baixo vazio.
```
Exemplo real 1 (b1, prisão): close do culpado com persianas e gotas de suor, lampejo branco aos 3,6 s, polaroid com "Inquérito nº 412", nome e cargo, carimbo PRESO caindo aos 5,2 s.
Exemplo real 2 (b2, `c9_b2`): Ernesto com pasta preta fotografa 5 itens na vitrine, flash em 3 momentos, prova `pasta.png` cresce aos 4,2 s com círculo laranja.

## 5. Formatos

| Arquivo | Tamanho e formato | Peso |
|---|---|---|
| Capa | 600×900, WebP | **não sei** (alvo informal: poucas dezenas de KB) |
| Cartão da lista | 1152×375, WebP | não sei |
| Miniatura/faixa | 960×540, WebP | não sei |
| Cenário | ~1440×920, JPG | não sei |
| Prova | PNG com transparência. Largura e altura variam por objeto (exemplos que vi: 384×654, 688×476, 812×622) | não sei |
| Retrato | PNG quadrado com fundo colorido (os que recebi tinham 512 a 640 px de lado) | não sei |
| Vídeos b0 a b5 | MP4 **450×800**, 24 fps, H.264, `yuv420p`, `+faststart`, **sem áudio** | **abaixo de 500 KB** (os meus ficaram entre 86 e 255 KB) |
| Pôster do vídeo | JPG, quadro de ~2 s | não sei |
| Duração dos vídeos | b0 = 9 s, b1 ≈ 8,2 s, b2 a b4 = 7 s, b5 ≈ 8,8 s | |
| Intro | MP4 + JPG + `.m4a` (AAC). Duração 9,6 s no briefing, saiu 9,58 s | não sei |

Obs.: o `.jpg` de capa de vídeo é o pôster do vídeo. Um "`.jpg` de capa" separado, **não sei** se existe; confirmar com o briefing.

**Comandos de ffmpeg que uso** (testados, ver também o script):
```bash
# frames PNG -> mp4 (fade de preto, H.264, sem áudio)
ffmpeg -y -framerate 24 -i fr/f%04d.png \
  -vf "fade=t=in:st=0:d=0.5,fade=t=out:st=8.2:d=0.6,format=yuv420p" \
  -c:v libx264 -preset slow -crf 30 -movflags +faststart -an saida.mp4
# se passar de 500 KB: subir o crf (31, 32 ... até 40). Eu faço isso em laço.

# pôster em ~2 s
ffmpeg -y -i saida.mp4 -ss 2 -frames:v 1 -q:v 3 saida.jpg

# cortar trecho (sem recomprimir não corta no quadro exato; recomprimindo sim)
ffmpeg -y -ss 1.0 -t 7.0 -i entrada.mp4 -c:v libx264 -crf 30 -an corte.mp4

# conferir tamanho, fps, duração, pixel format
ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration,pix_fmt -of csv=p=0 saida.mp4

# áudio .wav -> .m4a (AAC). Taxa de bits que usei: não sei, 96k é um ponto de partida
ffmpeg -y -i trilha.wav -c:a aac -b:a 96k trilha.m4a

# PNG -> WebP (alternativa ao PIL)
ffmpeg -y -i capa.png -c:v libwebp -quality 85 capa.webp
```

## 6. Consistência

- **O mesmo personagem entre imagens e vídeos:** não uso referência de imagem para um gerador. Uso **uma descrição fixa em código**: um dicionário por personagem (cor da roupa, cabelo, acessório, altura, largura de ombro). Exemplo: Danilo = camiseta preta, crachá vermelho; Gustavo = camiseta laranja, careca e barba; Ernesto = cabelo branco, barba de bode, suéter vinho. O dicionário é reaproveitado em todos os vídeos do caso.
- **Quando há retrato:** o rosto vem **do próprio PNG do retrato** (recortado), nunca redesenhado. Assim o personagem é o mesmo da lista de suspeitos.
- **Cenário e prova:** o mesmo cenário serve de fundo em vários vídeos do caso, com panorâmica por recorte. A mesma prova PNG entra no vídeo e na tela do jogo.
- **Capa, cartão e miniatura:** uma função de cena única, reenquadrada. É como a cena fica igual nos três tamanhos.
- **Ordem de geração:** 1) cenários e provas, 2) retratos (recebidos), 3) capa e reenquadres, 4) vídeos que usam os três.
- **Vídeos de caso antigo como referência:** abro `c6_b0`, `c6_b1`, `c6_b5` e outros, extraio quadros com ffmpeg (`select='eq(n,10)+eq(n,60)...',tile=6x1`) e comparo composição, ritmo e tamanho da prova. No projeto do jogo, eles ficam em `assets/v/`. A lista completa de arquivos desse diretório: **não sei** (conferir no repositório).

## 7. Erros que já aconteceram e correções

Só listo o que aconteceu **comigo**. Os exemplos que você citou (barba com bigode cortando o nariz, personagem sem boca) **não sei** se aconteceram aqui. Podem ter vindo de outros chats ou de geradores externos. O que eu tive:

| Erro | Como detecto | Correção |
|---|---|---|
| Silhueta em forma de cruz (ombro reto) | Olho a imagem inteira em tamanho pequeno | Troquei os ombros por elipse e afunilei o tronco |
| Tronco como bloco retangular, cabeça sem pescoço, braços de cano (c8, Gustavo e Yasmin) | A Lary apontou e confirmei olhando o quadro | Figura nova com tronco que afunila, pescoço, ombro com volume, mãos e cotovelos por cinemática inversa |
| Bolha redonda no quadril acima do balcão | Zoom no quadro | Quadril começa mais baixo e coxa mais fina |
| Mão e objeto no lugar errado (objeto flutuando longe da mão) | Quadro mostrava chip e caixa soltos | Bug de escala: a posição da mão estava dividida duas vezes. Corrigi e passei a conferir com um quadro cheio, não só com miniatura |
| Carro quase invisível na capa de c8 | Miniatura escura demais | Clareei o carro e o ponto de ônibus |
| Recorte de retrato vazando (fundo escuro colado no cabelo e no pescoço) | Montei os 18 recortes lado a lado sobre fundo cinza | Troquei flood-fill por `grabCut` com máscara por região; cabelo cacheado tem exceção |
| Provas pequenas demais ou círculo laranja saindo da tela | Quadro final | Prova entre 25% e 40% da altura; margem do círculo reduzida |
| Preto demais no cenário (cena "toda preta, objeto pequeno") | Comparação com `NAO_FAZER_capas_recusadas.jpg` | Cena inteira com paleta própria; preto só no terço de baixo |

**Rotina contra erro de anatomia:** (1) montar uma folha com todas as pessoas lado a lado; (2) olhar de perto cabeça, pescoço, mãos, pés e eixo do corpo; (3) olhar em miniatura (silhueta); (4) corrigir no código, não no pixel.

## 8. Regras do jogo que eu sigo

Todas vieram dos briefings e das instruções do projeto:

1. Arte sempre noir. Casos com mistério, sem o jogador se perder.
2. **Sem texto na imagem da capa.** Em vídeo, só o texto da polaroid (b1). Sem legenda ou título desenhado.
3. Sem moldura de celular nas provas.
4. Nada realista. Pessoas são silhuetas ou ilustração chapada.
5. Terço inferior escuro e vazio (legenda do jogo). Tudo importante nos 80% centrais de largura.
6. Prova em destaque com círculo laranja `#eaa73c`, linha de 3 px.
7. Sem ano real.
8. Personagens diferentes dos de outros casos.
9. Entregar **só os arquivos pedidos, com os nomes exatos**, sem versões extras.
10. Vídeos: 450×800, 24 fps, H.264, sem áudio, abaixo de 500 KB, fade de preto no início e no fim.
11. No fim, **uma nota curta e honesta** sobre o que não foi possível verificar.
12. Briefing da tela inicial com arte abaixo dos ícones: **não sei os detalhes**; só sigo se o briefing disser.
13. Zips são aceitos como entrega. A preferência de código no chat, um arquivo por vez, vale só para arquivos de código.

## 9. Como eu confiro

Antes de entregar, nesta ordem:
1. **Medidas:** `ffprobe` (largura, altura, fps, duração, `pix_fmt`) e tamanho em KB de cada arquivo.
2. **Nomes:** batem exatamente com o briefing, na quantidade pedida.
3. **Quadros-chave:** início, meio, quando a prova aparece, final. Em tamanho cheio, não só miniatura.
4. **Rosto, mãos, pés, eixo do corpo, idade aparente, roupa** (combina com o retrato e com o resto do caso).
5. **Fundo e cenário:** coerente com o local do briefing; escala e piso corretos.
6. **Coerência com o briefing:** cada item pedido aparece? A prova correta aparece no momento certo?
7. **Regras do jogo:** sem texto indevido, sem moldura de celular, terço inferior vazio.
8. **O que eu não consigo conferir:** não vejo o jogo rodando, então a legenda real por cima do vídeo **não foi testada**. Digo isso na nota final.

## 10. Nomes e pastas

| Tipo | Padrão | Exemplo |
|---|---|---|
| Capa | `capa_<id>.webp` | `capa_c8.webp`, `capa_r6.webp` |
| Miniatura | `mini_<id>.webp` | `mini_r6.webp` |
| Cartão | `cartao_<id>.webp` | `cartao_r6.webp` |
| Vídeo final | `<caso>_b<0..5>.mp4` e `.jpg` | `c8_b2.mp4`, `c8_b2.jpg` |
| Cenário | `<caso>_loc_<local>.jpg` | `c8_loc_academia.jpg` |
| Prova | `<nome>.png` | `livro.png`, `carrogu.png` |
| Retrato | `NN_nome.png` | `05_gustavo.png` |
| Fila | `fila_<caso>.png` | `fila_c8.png` |

IDs de caso que vi: `c1`..`c9` (comuns), `r5`, `r6` (corrida), `e1`..`e4` (especiais), `t5`.

**Onde cada um vai no projeto:** os vídeos finais ficam em `assets/v/` do repositório (`the-navarro/sisp-mobile`). **Pastas de capa, cenário, prova e retrato: não sei.** Confirmar com o `00_INDICE.md` do projeto e com a estrutura do repositório. Eu entrego em zip e o Code integra.

## 11. Roteiro de produção (outro agente consegue seguir sozinho)

0. **(Uma vez) Salvar o motor no repositório.** Criar `arte/` com `render_svg.py`, `frames_para_mp4.py` (seção 12) e módulos de figura e cena. Hoje esses módulos não estão salvos, então o agente os reescreve seguindo as seções 3, 4 e 7 e **guarda no repo**, para não perder de novo.
1. **Ler o briefing inteiro** e a lista de arquivos pedidos, com nomes exatos. Se houver contradição ou ambiguidade cara de refazer, perguntar à Lary antes.
2. **Ler as referências:** `00_INDICE.md`, os guias do tipo (caso comum, rápido, linha do tempo, cooperativo, competitivo) e vídeos de caso antigo em `assets/v/`. Extrair quadros com ffmpeg.
3. **Montar a "bíblia do caso":** personagens (descrição fixa), cenários (hora e luz), provas (textos legíveis), paleta.
4. **Cenários e provas primeiro:** SVG/HTML, `render_svg.py`. Provas com fundo transparente.
5. **Capa:** cena inteira, paleta própria, detalhe da história, sem texto. Gerar capa, miniatura e cartão a partir da mesma função de cena.
6. **Vídeos:** uma função por vídeo que desenha o quadro `t`. Salvar frames PNG e rodar `frames_para_mp4.py`. Testar **um** vídeo antes de rodar todos.
7. **Conferir** (seção 9) em quadros cheios. Corrigir no código.
8. **Medir** peso, resolução e duração. Acima de 500 KB: subir o `crf` (o script já faz).
9. **Empacotar** com os nomes exatos, um zip por caso se for muita coisa, e escrever a nota honesta curta.
10. **Integrar** no repositório (o Code) e testar no jogo.

**Só a Lary consegue (interface):** anexar o briefing; criar ou aprovar retratos que vierem de fora; **olhar no jogo** (legenda, ícones, tela inicial); guardar chaves de API num lugar seguro, se um dia usarem gerador externo; aprovar decisões de arte.
**Dá para automatizar por script:** renderizar SVG e HTML, converter formatos, montar mp4 e pôster, medir e validar arquivos, recortar retratos, empacotar zip.
**Não dá para automatizar bem:** desenhar a cena e as poses. É trabalho criativo, feito por código escrito caso a caso, com conferência visual.

## 12. Scripts prontos

Os três primeiros foram **executados e funcionaram** neste ambiente (render de SVG para WebP, frames para mp4 com pôster, e a falha limpa sem chave). Não usam chave. O quarto é opcional e **não testado contra a API real**.

### 12.1 `scripts/render_svg.py`

```python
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
```

Uso: `python3 scripts/render_svg.py cena.svg capa_c9.webp 600 900 88`. O 88 é a qualidade do WebP. O valor que usei nas entregas: **não sei**.

### 12.2 `scripts/frames_para_mp4.py`

```python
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
```

Uso: gere `f0000.png`, `f0001.png`... em 450×800 e rode `python3 scripts/frames_para_mp4.py fr c9_b2 24 500 2.0`. Saem `c9_b2.mp4` e `c9_b2.jpg`.

### 12.3 Validar a entrega

```bash
for f in *.mp4; do
  kb=$(( $(stat -c%s "$f") / 1024 ))
  echo "$f ${kb}KB $(ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration,pix_fmt -of csv=p=0 "$f")"
  [ "$kb" -gt 500 ] && echo "  ACIMA DE 500 KB: $f"
done
```

### 12.4 `scripts/gerar_imagem_gemini.py` (opcional, não testado)

Só se a Lary decidir usar gerador externo. Eu não uso esse caminho. A chave e o nome do modelo vêm de variáveis de ambiente, e o script falha com mensagem clara se faltarem.

```python
#!/usr/bin/env python3
"""OPCIONAL e NÃO TESTADO: gera imagem por API do Google (AI Studio). Eu (Claude) NÃO uso esse caminho no SISP.
A chave vem SEMPRE de variável de ambiente. O modelo também (não escolho um por você).
  export GEMINI_API_KEY="..."            # cadastre num lugar seguro, nunca no chat/arquivo
  export GEMINI_IMAGE_MODEL="<nome do modelo de imagem que a sua conta lista>"
Uso: python3 gerar_imagem_gemini.py "prompt" saida.png"""
import os, sys, json, base64, urllib.request
def main():
    key = os.environ.get("GEMINI_API_KEY"); model = os.environ.get("GEMINI_IMAGE_MODEL")
    if not key: sys.exit("ERRO: defina GEMINI_API_KEY (variável de ambiente). Nada foi enviado.")
    if not model: sys.exit("ERRO: defina GEMINI_IMAGE_MODEL com o nome do modelo de imagem disponível na sua conta.")
    if len(sys.argv) < 3: sys.exit('uso: gerar_imagem_gemini.py "prompt" saida.png')
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    body = json.dumps({"contents": [{"parts": [{"text": sys.argv[1]}]}]}).encode()
    req = urllib.request.Request(url, body, {"Content-Type": "application/json", "x-goog-api-key": key})
    try: r = json.load(urllib.request.urlopen(req, timeout=120))
    except Exception as e: sys.exit(f"ERRO na chamada: {e}")
    for c in r.get("candidates", []):
        for p in c.get("content", {}).get("parts", []):
            d = p.get("inlineData") or p.get("inline_data")
            if d: open(sys.argv[2], "wb").write(base64.b64decode(d["data"])); print("ok:", sys.argv[2]); return
    sys.exit("A resposta não trouxe imagem: " + json.dumps(r)[:400])
main()
```

---

**Resumo do que eu não sei:** versões exatas das bibliotecas; qualidade do WebP e peso-alvo de capa, cenário, prova e retrato; bitrate do `.m4a`; como os retratos foram gerados; pastas de capa, cenário, prova e retrato no repositório; modelo, cota e preço de qualquer API de imagem do Google. Conferir cada um no repositório, no `00_INDICE.md` ou com a Lary.
