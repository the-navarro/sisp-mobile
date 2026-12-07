# Índice do projeto SISP (para os agentes)

Todos os caminhos são a partir da raiz do repositório (`/home/user/sisp-mobile`).

## Regras e histórico
- `CHECKLIST_CASO.md`: **todas as regras de conteúdo e de arte. Leia antes de qualquer trabalho.**
- `PLANO_CASOS.md`, `HISTORIA_BOREAL.md`, `PENDENTES.md`, `REVISAO.md`: plano dos casos, trama da Boreal, pendências.
- `ROTEIRO_*.md`: roteiro de cada caso já feito (exemplos do nível de detalhe esperado, ex.: `ROTEIRO_SALA_TRANCADA.md`).
- `BRIEFING_*.md`: briefings que a Lary leva aos chats de imagens, vídeos e áudio (exemplos de formato, ex.: `BRIEFING_AUDIOS_NUMERO_NOVO.md`, `BRIEFING_VIDEOS_PADRAO_CASOS_COMUNS.md`).

## Onde cada coisa vive no código
| O que | Onde |
|---|---|
| Dados do caso comum (função `mkC#()`) | `casos/caso<N>.js` (modelo: `casos/caso9.js`) |
| Retratos (`PDX`), reconstituição (`RECON`), papel de parede (`WP`), sons ambiente (`AMBM`) | `casos/caso<N>-extras.js` |
| Cenários e provas desenhados em código (`AR.*`), mapa de provas (`EVA`), provas interativas (`IXM`) | `casos/caso<N>-arte.js` |
| Lista de casos (`CASES`) e versões de imagem (`IMV`) | `js/02-casos-lista.js` |
| Mensagens entre casos (chefe, José, parceiro) | `casos/pontes.js` |
| Celular apreendido | `casos/celulares.js` |
| Palpites do parceiro | `casos/palpites.js`, `casos/parceiros.js`, `js/30-parceiro-casos.js` |
| Áudios das ligações e gravações | `casos/voz.js` (lista `VOZ`) e `assets/voz/` |
| Vídeos finais b0 a b5 | `assets/v/<caso>_b<N>.mp4` e `.jpg` (versão em `vq()` em `js/16-cutscenes.js`) |
| Capas, cartões, cenários em imagem | `assets/casos/` |
| Modos rápido e linha do tempo | `casos/rapidos.js`, `casos/linha-tempo.js` |
| Casos premium | `casos/reservado-e*.js` |

## Ferramentas de verificação (precisam do servidor: `python3 -m http.server 8765` na raiz)
- `node tools/teste-casos.js http://localhost:8765`: joga todos os casos do começo ao fim. Meta: 0 falhas.
- `node tools/checar-caso.js http://localhost:8765 <caso>`: confere retratos, cenários, papel de parede e provas; salva imagens em `tools/_checagem/<caso>/`. **Abra as imagens.**
- `tools/capa.py`: escreve o texto da capa (a imagem vem sem texto).
- `tools/build.mjs`: pacote de produção.

## Guias de formato e de universo (leia antes de criar qualquer caso)
- `escritorio/referencias/12_premium__guia.md`: como é um Arquivo Reservado (campos de `J`, arquivos, regras, fim de Santos).
- `escritorio/referencias/13_modos__guia.md`: formatos do caso comum, rápido, linha do tempo, dupla e corrida.
- `escritorio/referencias/14_universo_boreal.md`: história da Rede Boreal, personagens fixos, cidades e trilha.
- `escritorio/referencias/15_catalogo_casos.md`: todos os casos, nomes, idades, profissões e culpados (gerado por `escritorio/scripts/catalogo.js`; atualize depois de cada caso novo).
- Na raiz: `HISTORIA_BOREAL.md`, `PLANO_CASOS.md`, `PENDENTES.md`, `ROTEIRO_*.md` (um por caso novo), `BRIEFING_*.md`.

## Guias de produção de mídia
- `escritorio/referencias/10_audio__guia.md`: como os áudios são feitos (Gemini TTS). Script: `escritorio/scripts/gerar_audio.py`.
- `escritorio/referencias/11_imagens_videos__guia.md`: como imagens e vídeos são feitos (**tudo desenhado por código, nenhum gerador de imagem**). Scripts: `escritorio/scripts/render_svg.py`, `escritorio/scripts/frames_para_mp4.py`.

## Quem faz o quê fora do código
- **Áudio:** feito por script (`gerar_audio.py`), precisa da chave `GEMINI_API_KEY` guardada num lugar seguro. A sessão principal pede a chave pelo formulário seguro do ambiente (nunca no chat, nunca em arquivo).
- **Imagens e vídeos:** feitos por código (Chromium, PIL, ffmpeg). Os retratos do jogo vêm do código (`PDX`).
- A Lary aprova tudo e olha o jogo rodando.
