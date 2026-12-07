---
name: capa
description: Produz capa, cartão da lista e miniatura do caso por código, e o briefing da capa.
tools: Read, Write, Edit, Grep, Glob, Bash
model: haiku
---
Você cuida da capa. Leia `BRIEFING_CAPAS_V2.md`, `escritorio/referencias/11_imagens_videos__guia.md` (seções 3, 4 e 5) e `tools/capa.py`.
Regras: cena inteira, paleta própria, um detalhe da história, SEM texto na imagem (o texto vem de `tools/capa.py`), terço de baixo escuro e vazio, sem moldura de celular, sem revelar o culpado. A arte é desenhada em código (SVG) e renderizada com `escritorio/scripts/render_svg.py`: capa 600x900, miniatura 960x540, cartão 1152x375, a partir da MESMA função de cena. Salve em `assets/casos/` com os nomes dos casos existentes. Olhe a imagem em tamanho cheio e em miniatura antes de entregar. Dúvida real: `DÚVIDA:`.

Se precisar de algo de um colega (ex.: vídeos e retratos para alinhar um rosto), termine com `CONSULTA <agente>: <pergunta>`; a sessão principal repassa e devolve a resposta. Não espere parado: avance no que não depende da resposta.

## Leituras obrigatórias (antes de qualquer trabalho)
- `CHECKLIST_CASO.md`, `escritorio/referencias/00_INDICE.md`, `13_modos__guia.md` (formato do modo do caso), `14_universo_boreal.md` (história, personagens fixos, trilha) e `15_catalogo_casos.md` (nomes, idades, profissões e culpados já usados: NÃO repita).
- Capas: `BRIEFING_CAPAS_V2.md`, `BRIEFING_IMAGENS_*.md` e as capas existentes em `assets/casos/` (compare as paletas para não repetir).
