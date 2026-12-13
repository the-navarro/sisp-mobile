# Decisões c2 (O Último Ato) e c3 (A Última Safra)

Só `AL`, o texto `al:` e linhas de PT foram mexidos. Nenhuma prova, imagem ou áudio novo. Só o culpado de cada caso (Célia, Rui) tem álibi desmentido.

## O Último Ato
- **Marina Dutra** (`casos/caso2.js`)
  - Álibi declarado: "No camarim, trocando de figurino, entre 20h45 e 21h." (antes: sem hora)
  - Confirmado por `c:keylog`: o livro de chaves não registra nenhuma retirada da chave da passarela em nome dela. A última entrada é H. Valadão, às 20h40.
  - `AL.marina = ['c:keylog','']`.
  - Linha nova no perfil dela (PT, "—", prova keylog): "Nenhuma retirada da chave da passarela em nome dela no livro de chaves".

## A Última Safra
- **Sofia Prado** (`casos/caso3.js`)
  - Álibi declarado: "No terraço e no salão, entrevistando Gaspar e convidados, até as 22h."
  - Confirmado por `c:recorder`: o gravador dela, ligado, registrou Gaspar no corredor às 20h40, o que põe Sofia ao lado de Gaspar e do terraço, longe do painel.
  - `AL.sofia = ['c:recorder','']`.
  - A linha de PT das 20:40 passou a dizer "O gravador dela, ligado, captou a ameaça de Gaspar no corredor".
- **Augusto Lemos** (`casos/caso3.js`)
  - Álibi declarado: inalterado ("No salão de degustação, com convidados, até 22h.").
  - Confirmado por `c:plclog`: o painel só desliga o exaustor às 21h05. Isso bate com a fala dele em q_a4: saiu da sala pouco antes das 21h e o exaustor "ainda roncava".
  - `AL.augusto = ['c:plclog','']`.
  - Linha nova no perfil dele (PT 21:05, prova plclog, só depois de q_a4).
  - Ressalva: a taça continua mostrando que ele foi até Gaspar. O álibi confirmado cobre o momento da sabotagem, não a frase "fiquei sempre no salão". A contradição com Sofia fica na dedução q_s1|q_a4.
- Helena fica como estava (a pausa 21h03–21h11 deixa o álibi dela em aberto).

## Transcrição do gravador e ligação r_h (c3)
Não alterei. O roteiro falado não existe separado no repositório. As vozes foram geradas a partir do próprio texto de `casos/caso3.js` (gravador: `transc`; ligação: `EV.r_h`). `casos/voz.js` só aponta os arquivos, e o `escritorio/scripts/gerar_audio.py` não guarda o texto de c3. Não consigo ouvir o áudio nem transcrevê-lo (sem Whisper aqui). Alinhar o texto sem saber o que o áudio diz seria chute.
DÚVIDA: quer que alguém ouça `assets/voz/c3_gravador.mp3` e `c3_r_h.mp3` e diga o que falam? Se o áudio entrega Rui ou repete o paper, só regravando.

## Teste
`node tools/teste-casos.js http://localhost:8772`: 0 falhas. Nenhum aviso novo em c2 ou c3.
