# Checklist para montar um caso (obrigatório antes de entregar)

Todas as regras que a Laryssa pediu ficam aqui, e não só na conversa. **Antes de dizer que um caso está pronto:**

1. Rodar `node tools/teste-casos.js http://localhost:8765` (joga o caso do começo ao fim).
2. Rodar `node tools/checar-caso.js http://localhost:8765 <caso>` e **resolver todos os ERROS**.
3. **Abrir as imagens que a ferramenta salva em `tools/_checagem/<caso>/`** (`celular.png`, `retratos_e_cenarios.png`) e **olhar de verdade**: nenhuma imagem é entregue sem ter sido vista.
4. Abrir o caso no navegador e olhar o fim: `node` com `CUT={k:'end',n:0}` e conferir os vídeos de reconhecimento, prisão e reconstrução.
5. Só então mandar para a Laryssa, com o briefing de cada chat.

## Regras de conteúdo
- Casos são citados **pelo nome**, nunca pelo código.
- **Nenhum ano real (2026)** nas datas da história.
- Personagens "aprendiz" têm **de 18 a 24 anos**. Todos são adultos.
- **Nenhum texto cita uma prova que o jogador ainda não tem:** pergunta que cita uma prova exige essa prova.
- **Álibi só muda depois do interrogatório e com prova de hora ou lugar.**
- **Pergunta nova só aparece depois do laudo que a libera.**
- **Texto de áudio gravado não muda** sem regravar.
- **O jogador risca os suspeitos do Dossiê**, o jogo não faz isso sozinho.
- **O culpado de um caso não repete a profissão de outro** (por exemplo, não é de informática, como no golpe do Pix).
- **Suspeitos que surgem depois** (por pergunta ou laudo) entram só quando o jogador toca em "Adicionar aos contatos". Os de local entram ao chegar.
- Cada suspeito tem **álibi com prova** ou **contradição** com prova. O caso não pode ter um culpado óbvio: precisa de **pistas falsas** com álibi forte.

## Regras visuais
- **Ilustração**, nada realista. O SISP não usa foto.
- **Personagens diferentes de todos os outros casos:** nome, idade, cabelo, roupa e fundo do retrato. A ferramenta compara.
- **Cenários novos para cada caso** (imagem do chat de imagens, `assets/casos/<caso>_loc_<local>.webp`, 1440 × 920), com as provas nas **superfícies livres**, sem sobrepor objetos do cenário.
- **Pelo menos 3 tipos de prova interativa** (vídeo, livro para folhear, digitais, detalhe escondido, áudio), além do celular apreendido.
- **Papel de parede do celular:** cena própria e personalizada, **abaixo dos ícones** (a partir de y = 340 em 780). A ferramenta mede.
- **Capa:** cena inteira, paleta própria, detalhe de história, **sem texto** na imagem. O texto é escrito por `tools/capa.py`. Ver `BRIEFING_CAPAS_V2.md`.
- **Intro** (casos comuns): vídeo com trilha. **Fim do caso:** seis vídeos (`<caso>_b0` a `_b5`) no padrão dos casos antigos: pessoas com anatomia, prova grande com círculo laranja, cone de luz e movimento.

## Entregas
- Um **briefing para cada chat**: imagens e vídeos num só, áudios em outro.
- Briefing de vídeo **sempre com os vídeos de referência dos casos antigos** anexados.
- **Retratos, cenários e provas** do caso vão junto com o briefing de vídeo.
- Depois de aplicar na main, esperar a publicação no Firebase terminar e avisar.
