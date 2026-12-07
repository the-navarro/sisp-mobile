# GUIA_AUDIO_COMO_FAZEMOS.md

Como os áudios do SISP (e do "Só Pra Você") foram feitos neste chat de voz. Tudo abaixo vem do que foi realmente executado nas últimas semanas. O que eu não sei está marcado com **"não sei"**. Nenhuma chave de API aparece neste arquivo.

> **Regra de honestidade que vale para o agente de áudio:** ninguém "ouve" o áudio aqui. O que existe são medidas (duração, volume, pico, silêncios, altura da voz, velocidade da fala) e a transcrição automática. Quando algo só se confirma ouvindo (sotaque, emoção, sussurro, canto), a entrega diz isso. Nunca escreva "ouvi e está ótimo".

---

## 1. Ferramenta e modelo

- **Serviço:** Google **Gemini API** (Google AI Studio), geração de voz (TTS) pelo método `generateContent`.
- **Modelo usado em todos os áudios:** `gemini-2.5-flash-preview-tts`.
- **Host e rota:** `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent` (POST).
- **Saída:** áudio PCM 16 bits, mono, **24 kHz**, devolvido em base64 em `candidates[0].content.parts[0].inlineData.data`. O ffmpeg converte para MP3.
- **Não funciona:** a **Cloud Text-to-Speech** (`texttospeech.googleapis.com`) respondeu 401 com essas chaves, porque exige login OAuth/conta de serviço, não chave simples do AI Studio. Os briefings falam em "Google Cloud Text-to-Speech" e SSML (`<prosody>`, `<break>`), mas isso **não** é o que usamos: a Gemini TTS não usa SSML. As pausas e o tom vão no texto da instrução (ver seção 4).
- **Versão do modelo:** o nome é `-preview`. A Google anunciou a aposentadoria dele para 17/11/2026, mas ele continuou respondendo até o fim de novembro e em dezembro de 2026. Existe um modelo TTS mais novo, mas **não sei o ID exato** dele nem se as vozes soam iguais. Se trocar de modelo, as vozes dos personagens já gravados podem mudar de timbre. Teste antes.
- **Música:** a API Lyria (música) existe, mas nessas chaves a cota gratuita é **zero** (testado). Não usamos.

### Chamada mínima que funciona (Python, só biblioteca padrão)

```python
import base64, json, os, urllib.request
URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent"
chave = os.environ["GEMINI_API_KEY"]          # nunca escrever a chave no código
prompt = "Fale em português do Brasil. Voz de senhora idosa de 74 anos, trêmula, ao telefone. Leia exatamente o texto, sem acrescentar nada: Delegado, lembrei de uma coisa."
corpo = {"contents": [{"parts": [{"text": prompt}]}],
         "generationConfig": {"responseModalities": ["AUDIO"],
                              "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Gacrux"}}}}}
req = urllib.request.Request(URL, json.dumps(corpo).encode(),
                             {"x-goog-api-key": chave, "Content-Type": "application/json"})
r = json.load(urllib.request.urlopen(req, timeout=120))
pcm = base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
open("saida.pcm", "wb").write(pcm)    # PCM s16le, 24000 Hz, mono
```

Converter para MP3: ver seção 6. O script completo está na seção 11.

---

## 2. Chave de API

- **Como obter:** em https://aistudio.google.com/apikey, "Criar chave de API". Cada chave fica ligada a um **projeto** do Google Cloud criado pelo AI Studio.
- **Como configurar:** variável de ambiente `GEMINI_API_KEY` (uma chave) ou `GEMINI_API_KEYS` (várias, separadas por vírgula, para rodízio). **Não escrever em arquivo do projeto, em chat, em commit ou em log.**
  - Observação honesta: neste chat as chaves estavam num arquivo local temporário (`chaves.txt`, uma por linha) lido pelo script de rodízio. Isso foi só para trabalhar; o agente novo deve usar variável de ambiente ou um cofre.
- **Limites observados (plano gratuito):**
  - **10 pedidos por dia por projeto** para `gemini-2.5-flash-preview-tts`. Ao estourar, a API devolve HTTP 429 com `PerDay` no corpo. Observado, não conferi o número na documentação oficial.
  - Cada chave em **projeto separado** tem a própria cota. Com 8 chaves em 8 projetos dá cerca de 80 pedidos por dia.
  - A cota diária zera por volta das **05:00 no horário de Brasília** (observado, não documentado).
  - **Cota por minuto:** **não sei.**
  - **Tamanho máximo de texto:** **não sei.** O maior texto que mandei teve cerca de 450 caracteres (fala de uns 26 s). Falas longas tendem a acelerar ou a variar, então prefira quebrar em trechos.
- **Custo:** no plano gratuito, nenhum. Preço do plano pago: **não sei.**
- **Uso comercial com anúncios:** **pendente de conferência** nos termos atuais da Gemini API. Todo `LICENCAS.md` entregue traz essa ressalva. Não afirme que está liberado.
- **Cuidados:** apagar projeto no Cloud derruba a chave dele (uma já parou de funcionar assim). Aviso: respostas vazias e timeouts acontecem, ver seção 9.

---

## 3. Vozes

A Gemini TTS tem 30 vozes pré-prontas (nomes como Gacrux, Kore, Charon...). **Não escolhemos idade nem sexo**: a voz tem um timbre fixo e a idade, o tom e o sotaque são pedidos por texto na instrução. O resultado varia de uma geração para outra (altura da voz e ritmo mudam). Por isso se gera 2 a 4 takes e se escolhe.

### SISP: personagens já gravados

| Personagem | Idade pedida | Voz | Tom / sotaque pedidos |
|---|---|---|---|
| Marta Veiga (c0_r_m) | 62 | Gacrux | baixinho, ao telefone |
| Clara Rossi (c1_r_c) | 43 | Kore | trêmula, culpada; sotaque carioca leve |
| Dra. Eleanor Sterling (c1_r_e) | 54 | Sulafat | elegante, sussurrando |
| Victor Vance (c1_r_v) | 44 | Charon | baixa e tensa |
| Caio Ferraz (c2_r_k) | 33 | Puck | ofegante |
| Beatriz Valadão (c2_r_b) | 34 | Leda | embargada, quase chorando |
| Marina Dutra (c2_r_m) | 34 | Kore | atriz, falando baixinho |
| Helena Lemos (c3_r_h) | 35 | Leda | baixa |
| Sofia Prado (c3_r_s) | 42 | Sulafat | ofegante |
| Augusto Lemos (c3_r_a) | 51 | Algenib | arrastada, cansada |
| Bianca Rocha (c4_r_b) | 29 | Kore | tremida, assustada |
| Henrique Brandão (c4_r_h) | 38 | Orus | baixa |
| Cmte. Ícaro Duarte (c4_r_i) | 52 | Charon | grave, de comandante |
| Armando Teixeira (c5_r_a) | 61 | Algenib | cansada |
| Lúcia Teixeira (c5_r_l) | 34 | Leda | baixa |
| Álvaro Menezes (c6_r_perita) | 52 | Orus | nervoso |
| Iracema Pontes (c6_r_iracema) | 74 | Gacrux | idosa, trêmula; mineira ("uai") |
| Dra. Verônica Villar (e1_r_v) | 42 | Sulafat | baixa, mineiro leve |
| Irmã Benedita (e1_r_b) | 64 | Gacrux | fala alta demais (ouve mal), mineiro leve |
| Matias Quintão (e1_r_t) | 47 | Orus | embargada, mineiro leve |
| Irmã Margarida (e1_epi_voz) | 34 | Kore | rouca, sussurrada e firme |
| Regina Vaz (chefe; fim_*, rev_regina_*) | ~50 | **Erinome** | calma, firme, orgulho ferido |
| Corregedora Leonor Bittencourt (rev_leonor_*) | 58 | Vindemiatrix | grave, baixa, sem pressa |
| Davi (caso 04, rádio) | ~45 | Algieba | grave, "voz de veludo", cansado, mineiro leve |
| Lia (caso 04) | ~50 | Achernar | gentil, maternal |
| Dona Beth / Cida (caso 04) | ~78 | **Gacrux** (a primeira escolha, Callirrhoe, não soou idosa) | idosa, alegre |
| Cléo (caso 04) | — | Zephyr | — |
| Tadeu (caso 04, ligações regionais) | — | Achird | — |
| Wagner / Seu Horácio / Hora certa / Porteiro automático / Locutor de vinheta (caso 04) | — | Zubenelgenubi / Alnilam / Leda / Sadaltager / Sadachbia | ver `e4gen.py` |
| Seu Dalmo (e2_r_d) | 67 | Umbriel | fala alta (meio surdo), "né" curto e colado |
| Rocco (ligações regionais) | — | Schedar | sussurrada |
| Gaspar / Rui (gravador da Sofia) | — | Alnilam / Iapetus | mineiro |
| Tia Rô (c7_r_ro) | 52 | Aoede | envergonhada, rápida; Piracicaba |
| Dona Lurdes (c7_r_lurdes) | 78 | Gacrux | idosa, doce, trêmula |
| Falso Kaique (c7_ligacao) | ~34 fingindo 20 | Orus (tom baixado ~10% com ffmpeg `rubberband=pitch=0.9`) | forçada, apressada |
| Voz ao fundo (c7_ligacao) | — | Algenib | baixa, longe do microfone |
| Fátima Rezende (c8_r_fatima) | 55 | Despina | embargada, firme; mineira BH |
| Yasmin Rezende (c8_r_yasmin) | 24 | Leda | baixa, trêmula, rápida |
| Vera Teles (c9_r_vera) | 58 | Callirrhoe | firme, pensativa; Baixada Santista |
| Sabrina Marques (c9_r_sabrina) | 21 | Zephyr | baixinho, nervosa |
| Leandro Sabino (c9_r_leandro) | 41 | Charon | grave, cansado |
| Ernesto Valadares (c9_recado) | 63 | Rasalgethi | baixo, frio, apressado (+ bipe e eco) |

### "Só Pra Você" (projeto separado: não misturar com SISP)

Tia Rô: Aoede · Vó Lurdes: Gacrux (idosa, ~80) · Kaique: Fenrir · Kenji (ja-JP): Puck · Seu Antônio: Achird (+ ruído de carro) · Téo: Sadachbia · M.: Sulafat (+ eco) · Jan: Zubenelgenubi · Lia: Leda · Júlia: Callirrhoe · Mãe da Nina: Erinome · Golpista: Iapetus · Dona Rosa: Laomedeia · Tia Haru (ja-JP): Vindemiatrix.

### Como decidir a voz de um personagem novo

1. Listar as vozes já usadas no mesmo caso/projeto (tabela acima) e **não repetir** dentro do mesmo caso.
2. Pegar uma voz com timbre compatível com sexo e faixa etária. Não existe tabela oficial de timbre que eu conheça (**não sei**): decide-se testando 1 a 2 takes.
3. Medir a altura média da voz (f0) e comparar com as outras do caso. Se duas vozes ficarem parecidas (diferença de poucos Hz), trocar uma.
4. Registrar a escolha no `LICENCAS.md` e manter para sempre: a mesma pessoa usa sempre a mesma voz.
5. Como todas as 30 vozes já foram usadas em algum lugar, a diferença entre casos vem de combinar voz + idade + tom pedidos. Não há voz "livre".

---

## 4. Prompt de direção

Cada pedido junta, em um único texto, o idioma, a persona/tom, regras de limpeza de som e o texto a ser lido:

```
Fale em português do Brasil. {PERSONA + TOM}. {REGRAS_BASE}: {TEXTO}
```

`REGRAS_BASE` (usado nas ligações):

```
Voz limpa e seca, sem eco, sem música, sem ruído de fundo, sem efeito de telefone. Pronuncie 'Delegado' e 'Delegada' com o D bem claro. Fale números por extenso. Leia exatamente o texto, sem acrescentar nada e sem ler as indicações
```

Para sotaque, acrescenta-se logo no começo, por exemplo: `Sotaque mineiro de Belo Horizonte leve ('uai', vogais abertas), sem exagero.` ou `Sotaque de Piracicaba, interior de São Paulo, com o 'r' caipira leve, sem exagero.`

**Exemplo 1 (real, Dona Lurdes, c7_r_lurdes):**

```
Fale em português do Brasil. Voz de senhora idosa de 78 anos, a Dona Lurdes, avó: doce, voz envelhecida e um pouco trêmula, ainda abalada com o golpe; lembrando de repente, com esperança de ajudar. Sotaque de Piracicaba, interior de São Paulo, com o 'r' caipira leve, sem exagero. Voz limpa e seca, sem eco, sem música, sem ruído de fundo, sem efeito de telefone. Pronuncie 'Delegado' e 'Delegada' com o D bem claro. Leia exatamente o texto, sem ler as indicações: Delegado, lembrei de uma coisa: ele ligou uma vez só, e eu estranhei a voz. Disse que tava gripado. Gripado e jogando bola? Meu Deus, como eu fui boba.
```
Voz: `Gacrux`.

**Exemplo 2 (real, Seu Dalmo, e2_r_d, com a correção do "né"):**

```
Fale em português do Brasil. Voz de homem idoso, vigia fluminense de 67 anos, sotaque fluminense leve, meio surdo. Tom: ao telefone, falando alto, como quem não se ouve direito, firme e simpático. Voz limpa e seca, sem eco, sem música, sem ruído de fundo, sem efeito de telefone. Fale com naturalidade, sem caricaturar o sotaque. Pronuncie 'Delegado' e 'Delegada' com o D bem claro. Fale números por extenso. Diga exatamente 'tava entreaberta' (não 'estava'); 'vinte e uma e trinta'. O 'né' final é só uma partícula de fim de frase: diga 'né' colado na palavra anterior, sem pausa antes, curto, baixo, sem ênfase, sem alongar e sem subir o tom. Fala contínua e fluida, em ritmo constante: Delegado, é o Seu Dalmo! Lembrei: quando acordei, às vinte e uma e trinta, a gaveta do quadro de chaves tava entreaberta. Eu deixo sempre fechada, né?
```
Voz: `Umbriel`.

**Truques que funcionaram:**
- Sussurro: pedir "sussurro, quase sem voz, mas com um pouco de voz". Pedir só "sussurro" às vezes gera voz normal baixa.
- Velocidade: **não existe parâmetro**. Pedir "ritmo ágil e contínuo, sem arrastar" ou "devagar, com pausas longas" e **medir** o resultado (seção 8).
- Palavra que o modelo erra: dizer a pronúncia ou a forma (ex.: "Diga 'meia-noite', não 'zero hora'"; "diga 'vinte e três' por extenso").
- Pausas: usar `...` ou ponto no texto; reticências longas costumam virar pausa. Os `<break>` do briefing **não** funcionam.
- Cantar: o modelo **não canta de verdade**. Pedir fala cantada e arrastada, e dizer ao cliente que a qualidade só se confirma ouvindo.
- Japonês: escrever "Fale em japonês." e dar o texto em kana/kanji. A transcrição automática não confirma japonês, então só ouvindo.
- Evitar frases entre colchetes ou indicações de tom no texto lido: o modelo às vezes as lê.

---

## 5. Delegado e Delegada

- Cada ligação espontânea existe em **duas versões**: `nome.mp3` (diz "Delegado") e `nome_a.mp3` (diz "Delegada"). Quem joga como "Delegade" ouve a versão "Delegado".
- **Texto:** muda só o tratamento. No script: `texto.replace("Delegado", "Delegada")`. Se o texto tem outra marca de gênero (ex.: "Comandante"), seguir o briefing.
- **Voz:** a mesma voz e a mesma direção. Mas **cada geração é um take diferente**, então a altura e o ritmo da versão `_a` podem sair diferentes da versão normal. Gere os dois e confira que (a) a diferença de altura da voz é pequena (cerca de ±25 Hz) e (b) o ritmo é parecido. Se não, refaça um dos dois (foi o caso da Leonor: o Delegado e o Delegada ficaram com timbre um pouco diferente e isso foi avisado ao cliente).
- A fala "Delegado" precisa ter o **D bem claro** (o modelo às vezes come o D). Confira na transcrição.
- Partes longas (ligações do fim e da revelação) têm também `_1`/`_1_a` (frase com o tratamento) e `_2` (resto da fala, uma versão só).

---

## 6. Pós-processamento

Padrão de entrega: **MP3 mono, 44,1 kHz, 128 kbps, ≈ -16 LUFS, pico ≤ -1 dBFS, 0,25 s de silêncio no começo e no fim.** Sussurros ficam em ≈ -18 LUFS.

Conversão do PCM do Gemini (24 kHz) para MP3 pronto:

```bash
ffmpeg -y -f s16le -ar 24000 -ac 1 -i saida.pcm \
  -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5:LRA=7,adelay=250:all=1,apad=pad_dur=0.25" \
  -ar 44100 -ac 1 -b:a 128k arquivo.mp3
```

- `silenceremove` + `areverse` + `silenceremove` + `areverse`: corta o silêncio do começo e do fim.
- `loudnorm` de **um passo** só acerta o alvo em áudios longos. Em falas curtas (2 a 4 s) ele fica 1 a 3 LU abaixo. Nesses casos medi e apliquei um ganho fixo com limitador:

```bash
# medir
ffmpeg -i arquivo.mp3 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
# aplicar ganho (ex.: de -19,7 para -16 = +3,7 dB) com limitador em -1 dBFS
ffmpeg -y -i arquivo.mp3 -af "volume=3.7dB,alimiter=limit=0.89:level=disabled" -ar 44100 -ac 1 -b:a 128k saida.mp3
```
- `0.89` = cerca de -1 dBFS.
- **Efeito de telefone:** o padrão é **não** aplicar. O jogo coloca o chiado de linha. (Os briefings dizem isso.) Só as "provas" (ex.: gravação do falso neto, recado) levam chiado/ruído feito por nós.
- **Eco leve** (M., recado): `aecho=0.8:0.5:90|180:0.28|0.15`.
- **Alterar tom** sem mudar a duração: `rubberband=pitch=0.9` (o ffmpeg precisa ter `rubberband`).
- **Acelerar um pouco** sem mudar o tom: `atempo=1.04` (usei só até 4% para caber em duração; mais que isso soa artificial).
- Fundos (chiado de TV, rua, fogos, sino, carne na brasa, respiração) foram **sintetizados por código** com numpy (ruído filtrado, tons e envelopes) e misturados com `amix`, sem banco de sons.
- O ffmpeg às vezes imprime "non monotonically increasing dts" ao gerar MP3: é inofensivo, o arquivo sai certo.

---

## 7. Nomes e pastas

Os nomes **vêm do briefing e devem ser exatamente iguais** (o jogo procura pelo nome; se não achar, toca um som genérico). Eu não deduzo nomes. Padrões vistos:

| Padrão | O que é |
|---|---|
| `cN_r_<pessoa>.mp3` e `cN_r_<pessoa>_a.mp3` | ligação espontânea de um personagem do caso comum N (c0 a c9), versões Delegado/Delegada. O "r" aparece em todos os nomes; **não sei** o significado exato da sigla. |
| `eN_r_<pessoa>.mp3` / `_a` | o mesmo para os casos "e" (e1 a e4). **Não sei** a sigla exata; vem dos briefings. |
| `c7_ligacao.mp3`, `c9_recado.mp3` | **provas de áudio** (uma versão só, sem `_a`): gravação do falso neto, recado do Ernesto. |
| `e4_xarope.mp3` e demais do caso 04 `<cena>__NN.mp3` | trechos do caso 04 (A Voz da Madrugada). O caso 04 tem 53 arquivos de cenas (rádio, vinheta, porta, etc.). |
| `fim_<cidade>_1.mp3`, `_1_a`, `_2` | ligação da chefe Regina no fim de cada cidade, em duas partes. |
| `rev_leonor_1`, `_1_a`, `_2`, `rev_regina_1`, `_1_a`, `_2` | ligações da revelação (fim de Santos). |
| `e3_susto_*.mp3` | sustos do caso 03 (risada de bruxa, sussurro, caixa, palhaço). |
| `lia-m1`, `radio-lu1`, `grupo3-call-01`... | "Só Pra Você": `*-mN` = mensagem de voz; `*-call-NN` = fala de chamada (os números que faltam são narração). **Projeto diferente do SISP.** |

- **Pasta de entrega:** `assets/voz/` dentro de um zip (mais `LICENCAS.md`). É assim que o cliente espera receber.
- **Onde cada tipo toca no jogo:** o briefing de cada entrega diz (ex.: "ligação espontânea", "prova de áudio", "recado deixado para o contato 'Salão 7'"). Eu confio no briefing e **não sei** o caminho de código do jogo. Para o mapa completo dos arquivos do jogo, ler `00_INDICE.md` e os guias do projeto SISP (`01_caso_comum__...`, `09_arquivo_reservado__...`).
- **Como sei qual é qual:** só pelo nome e pelo texto do briefing. Se a tabela do briefing e o texto não baterem, perguntar antes de gravar.
- Se o texto gravado mudar alguma palavra (ex.: "estava" em vez de "tava"), **avisar** no `LICENCAS.md` e na mensagem, porque o cliente ajusta o texto do jogo ao áudio.

---

## 8. Como confere

**Medidas feitas em todo arquivo antes de entregar:**
1. **Duração** (`ffprobe -show_entries format=duration`) comparada com a pedida no briefing (os briefings dizem "cerca de"; quando passa de uns 20% para mais ou para menos, avisar na entrega).
2. **Volume integrado e pico** (`ebur128=peak=true`): ≈ -16 LUFS (sussurro ≈ -18), pico ≤ -1 dBFS.
3. **Transcrição automática** com Whisper (`faster-whisper`, modelo `medium`, CPU `int8`, `language="pt"`, `beam_size=5`). Compara-se palavra por palavra com o texto (números em dígito na transcrição são normalizados). Atenção: o Whisper erra em sussurro, em japonês e em palavras como "uai", "pro nada", "às quatro" vs "as quatro". Nesses casos **não** é prova de erro nem de acerto: avisar que só ouvindo.
   - Não use `initial_prompt` com nomes: ele enviesa a transcrição (o nome "Rui" fez o Whisper escrever "uai").
4. **Altura média da voz (f0)** por autocorrelação (janelas de 30 ms, faixa 70 a 400 Hz). Serve para comparar takes e versões Delegado/Delegada e para ver se a voz de um personagem derrapou. Valores em 400 Hz são erro de medição (limite da faixa), ignore.
5. **Velocidade de fala** em sílabas por segundo (grupos de vogais ÷ duração da fala), comparada com um arquivo de referência do mesmo personagem. Foi assim que se resolveu "áudio acelerado": regerar até ficar com ritmo parecido com o da referência (não há um número fixo de tolerância; foi julgamento).
6. **Sussurro:** percentual de quadros "vozeados" abaixo de ~25%. Voz normal baixa fica em 50% ou mais.
7. **Silêncios:** `silencedetect=n=-40dB:d=0.4` para achar pausas longas ou buracos (um take de 30 s para uma frase de 4 s tinha um silêncio enorme no meio).
8. **Pronúncia de nomes e números:** pela transcrição. Os números vão por extenso no texto ("vinte e uma e trinta", "catorze de março").

**O que só se confirma ouvindo (e o cliente deve ouvir):** sotaque, emoção, sussurro real, cantar, japonês, se o "plim-plim"/efeitos estão claros, se a voz "parece" idosa.

**Padrão de comunicação:** sempre listar, na entrega, o que **não** foi verificado. Nunca dizer "ouvi".

---

## 9. Problemas conhecidos e como contorno

| Problema | Como contorno |
|---|---|
| Cota diária estourada (HTTP 429 `PerDay`) | passar para a próxima chave (rodízio); esperar a virada (~05:00 BRT). |
| Resposta vazia (sem `candidates[0].content.parts`) | repetir o pedido (até 4 vezes, com 3 s de espera). |
| Timeout ou demora (>120 s) / ffmpeg travado | timeout de 120 s por pedido; repetir. Uma vez o arquivo `.mp3` ficou com 0 byte e o processo travou: matar, converter o `.pcm` manualmente. |
| Voz muda de timbre a cada take | gerar 2 a 4 takes e escolher pelo f0 mais próximo do personagem; manter sempre a mesma voz do modelo. |
| Voz "acelerada" ou lenta demais | medir sílabas/s; regerar com direção de ritmo; como último recurso `atempo` até 1,04. |
| Pronúncia errada ("vincthê" em vez de "vinte", "zero horã", "gótas", "nõva") | trocar a palavra por outra forma (ex.: "meia-noite"), pedir "diga X claramente", regerar. |
| Número estranho ("zero hora", "20h") | escrever por extenso no texto e pedir "fale números por extenso". |
| Modelo acrescenta risada/suspiro/"haha" ("achando graça" virou "haha") | tirar da direção a palavra que induz; pedir "sem rir"; ou cortar o trecho. Cuidado: dizer "sem fazer ha ha" pode induzir o "haha". |
| Sussurro vira voz baixa | pedir "sussurro, quase sem voz, mas com um pouco de voz"; medir % vozeado. |
| Voz de idoso que não soa idosa | pedir "voz envelhecida, rouca, levemente trêmula", idade explícita (78 a 80); usar Gacrux; confirmar ouvindo. |
| "Né" ou interjeição muito marcada | instrução: "colado na palavra anterior, curto, baixo, sem pausa antes, sem subir o tom". |
| Fala longa vira bagunça ou fica lenta/arrastada | quebrar em frases e montar com pausas de 0,3 a 0,6 s via ffmpeg. |
| Cantar / efeitos sonoros | o modelo não canta nem faz efeito. Efeitos são sintetizados por código ou, se nada serve, avisar. |
| Japonês não verificável | avisar que a transcrição automática não confirma; só ouvindo. |
| Alterar tom para parecer outro personagem (falso neto) | `rubberband=pitch=0.9` sobre a voz de homem mais grave. |
| `loudnorm` em fala curta fica abaixo do alvo | medir e aplicar ganho fixo com `alimiter` (seção 6). |
| Modelo `-preview` aposentado | testar o modelo novo com um personagem antes de regravar o resto. **Não sei** se as vozes ficam iguais. |

---

## 10. Roteiro de produção (passo a passo)

1. **Ler o briefing** inteiro: lista de arquivos (nome exato), personagens, idade, tom, sotaque, duração, versões Delegado/Delegada, fundo e efeitos.
2. **Montar a tabela de itens**: arquivo, personagem, voz, direção, texto (sem o que está entre colchetes), duração alvo.
3. **Escolher a voz** de cada personagem: reutilizar a da tabela da seção 3 (mesma pessoa = mesma voz). Se for novo, escolher uma voz não usada no mesmo caso e anotar.
4. **Escrever o texto limpo**: números por extenso, sem colchetes, sem SSML. Para a versão `_a`, trocar "Delegado" por "Delegada".
5. **Gerar** com `gerar_audio.py` (seção 11) com `GEMINI_API_KEY` definida. Gere 2 a 4 takes dos itens críticos; para cada item guarde os takes.
6. **Medir cada take**: duração, f0, sílabas/s, % vozeado (se sussurro), silêncios, volume, pico.
7. **Transcrever** com Whisper e comparar com o texto. Anotar divergências.
8. **Escolher o take** que (a) casa com o texto, (b) está na duração, (c) tem ritmo natural e (d) tem f0 coerente com as outras falas do personagem. Se nada serve, regerar com direção ajustada (seção 9).
9. **Emparelhar Delegado/Delegada**: confirmar que as duas versões têm f0 e ritmo parecidos.
10. **Efeitos/mistura** (se pedido): sintetizar o fundo, misturar com `amix`, ajustar o volume.
11. **Nivelar** todos: -16 LUFS (sussurro -18), pico ≤ -1 dBFS, 0,25 s de silêncio nas pontas, MP3 mono 44,1 kHz 128 kbps.
12. **Conferir a lista**: todos os nomes do briefing existem, com os nomes exatos, nada sobrando.
13. **Montar o zip**: `assets/voz/*.mp3` + `LICENCAS.md` (ferramenta, voz por personagem, licença com a ressalva de uso comercial, diferenças de texto, e a lista honesta do que não foi verificado).
14. **Entregar** com um resumo curto: o que mudou de texto, durações fora do alvo, e o que só se confirma ouvindo.

---

## 11. Script pronto

Salvar como `gerar_audio.py`. Precisa de Python 3, `ffmpeg` e `ffprobe`, e da variável `GEMINI_API_KEY` (ou `GEMINI_API_KEYS` com várias chaves separadas por vírgula). Falha com mensagem clara se não houver chave. Testado com uma chave real: gera o MP3 tratado e mede duração, LUFS e pico.

```bash
export GEMINI_API_KEY="..."   # não escreva a chave em arquivo
python3 gerar_audio.py \
  --texto "Delegado, lembrei de uma coisa: ele ligou uma vez só." \
  --voz Gacrux \
  --estilo "Voz de senhora idosa de 78 anos, doce, um pouco trêmula, ao telefone" \
  --saida c7_r_lurdes.mp3 --delegada     # gera também c7_r_lurdes_a.mp3
```

```python
#!/usr/bin/env python3
"""Gera uma fala com Gemini TTS e entrega o MP3 já tratado (SISP).

Uso:
  export GEMINI_API_KEY="..."          # ou GEMINI_API_KEYS="chave1,chave2,..." (rodízio)
  python3 gerar_audio.py --texto "Delegado, lembrei de uma coisa." \
      --voz Gacrux --estilo "Voz de senhora idosa de 74 anos, trêmula, ao telefone" \
      --saida c6_r_iracema.mp3 [--delegada] [--lufs -16]

--delegada  também gera <nome>_a.mp3, trocando "Delegado" por "Delegada" no texto.
Falha com mensagem clara se não houver chave. Nunca escreve a chave em arquivo.
"""
import argparse, base64, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request

MODELO = os.environ.get("GEMINI_TTS_MODEL", "gemini-2.5-flash-preview-tts")
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODELO}:generateContent"
BASE = ("Voz limpa e seca, sem eco, sem música, sem ruído de fundo, sem efeito de telefone. "
        "Pronuncie 'Delegado' e 'Delegada' com o D bem claro. Fale números por extenso. "
        "Leia exatamente o texto, sem acrescentar nada e sem ler as indicações")

def chaves():
    lista = [c.strip() for c in os.environ.get("GEMINI_API_KEYS", "").split(",") if c.strip()]
    if os.environ.get("GEMINI_API_KEY", "").strip():
        lista.insert(0, os.environ["GEMINI_API_KEY"].strip())
    if not lista:
        sys.exit("ERRO: defina a variável de ambiente GEMINI_API_KEY (ou GEMINI_API_KEYS com várias chaves separadas por vírgula). "
                 "A chave vem de https://aistudio.google.com/apikey e não deve ser escrita em arquivo nem no chat.")
    return lista

def pede_audio(chave, estilo, texto, voz):
    prompt = f"Fale em português do Brasil. {estilo}. {BASE}: {texto}"
    corpo = {"contents": [{"parts": [{"text": prompt}]}],
             "generationConfig": {"responseModalities": ["AUDIO"],
                                  "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voz}}}}}
    req = urllib.request.Request(URL, json.dumps(corpo).encode(),
                                 {"x-goog-api-key": chave, "Content-Type": "application/json"})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    return base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])  # PCM s16le 24 kHz mono

def gera_pcm(estilo, texto, voz, ks):
    i = 0
    while i < len(ks):
        for tent in range(4):
            try:
                return pede_audio(ks[i], estilo, texto, voz)
            except (KeyError, IndexError):          # resposta vazia: tentar de novo
                print("resposta vazia, repetindo...", file=sys.stderr); time.sleep(3)
            except urllib.error.HTTPError as e:
                corpo = e.read().decode(errors="ignore")
                if e.code == 429 and "PerDay" in corpo:
                    print(f"chave {i+1}: cota diária esgotada, passando para a próxima", file=sys.stderr); break
                if e.code in (400, 401, 403):
                    sys.exit(f"ERRO HTTP {e.code}: chave inválida ou pedido recusado: {corpo[:300]}")
                time.sleep(20 * (tent + 1))
            except Exception as e:                  # timeout/rede
                print("falha de rede/timeout:", str(e)[:80], file=sys.stderr); time.sleep(10)
        else:
            sys.exit("ERRO: falha repetida na geração.")
        i += 1
    sys.exit("ERRO: todas as chaves estão sem cota diária (a cota zera por volta das 05:00 no horário de Brasília).")

def trata(pcm, saida, lufs):
    with tempfile.NamedTemporaryFile(suffix=".pcm", delete=False) as f:
        f.write(pcm); raw = f.name
    af = ("silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
          "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
          f"loudnorm=I={lufs}:TP=-1.5:LRA=7,adelay=250:all=1,apad=pad_dur=0.25")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw,
                    "-af", af, "-ar", "44100", "-ac", "1", "-b:a", "128k", saida], check=True, stderr=subprocess.DEVNULL)
    os.remove(raw)

def mede(saida):
    o = subprocess.run(["ffmpeg", "-i", saida, "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    lu = re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1]; pk = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", o)[-1]
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", saida],
                       capture_output=True, text=True).stdout.strip()
    print(f"{saida}: {float(d):.1f} s | {lu} LUFS | pico {pk} dBFS")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--texto", required=True); ap.add_argument("--voz", required=True)
    ap.add_argument("--estilo", required=True); ap.add_argument("--saida", required=True)
    ap.add_argument("--lufs", type=float, default=-16.0); ap.add_argument("--delegada", action="store_true")
    a = ap.parse_args(); ks = chaves()
    versoes = [(a.saida, a.texto)]
    if a.delegada:
        base, ext = os.path.splitext(a.saida)
        versoes.append((f"{base}_a{ext}", a.texto.replace("Delegado", "Delegada").replace("delegado", "delegada")))
    for saida, texto in versoes:
        trata(gera_pcm(a.estilo, texto, a.voz, ks), saida, a.lufs); mede(saida)

if __name__ == "__main__":
    main()
```

**Limites deste script (honestidade):** ele gera **um take** por vez. Escolher entre takes, medir f0/velocidade, transcrever no Whisper e misturar fundos (seções 6 a 9) são passos manuais do agente. Não tem SSML. Não aceita MP3 já pronto como entrada.

---

*Gerado a partir do histórico real de trabalho deste chat. Se algo aqui divergir do que o jogo precisa, vale o briefing mais recente da Lary.*
