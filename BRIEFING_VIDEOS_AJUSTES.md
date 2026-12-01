# Briefing de ajuste: vídeos de reconstrução (b2 a b5) dos casos c7, c8 e c9

Os 36 vídeos que você entregou têm o formato certo, e a fila (`b0`) e a prisão (`b1`) estão bons. **O que precisa ser refeito são as 12 reconstruções** (`b2`, `b3`, `b4` e `b5` de cada caso), porque ficaram muito diferentes dos vídeos dos casos antigos e com as pessoas bugadas.

Este pacote traz, na pasta `referencias/`, os vídeos antigos (`c6_b2` a `c6_b5` e `c5_b2` a `c5_b5`) para você abrir e **copiar o padrão**, e um quadro dos vídeos recusados, para saber o que não repetir.

## O que está diferente, e precisa mudar

### 1. As pessoas
- **Hoje:** as silhuetas são retângulos pretos chapados, com braços e pernas como palitos duros. Algumas poses não fazem sentido: a figura sentada parece um bloco quebrado, e a que está de pé às vezes não toca em nada.
- **Nos antigos:** cada pessoa tem **corpo inteiro com anatomia**: cabeça, pescoço, ombros, tronco, cintura, quadril e pernas, com proporção de adulto e uma **pose clara**, que mostra uma ação. Há **contorno de luz** nas bordas, e dá para reconhecer o personagem pelo detalhe de roupa ou cabelo.
- **O que fazer:** redesenhe cada pessoa com o mesmo cuidado dos antigos. Veja `referencias/c6_b2.mp4` a `c6_b5.mp4` (o restaurador, o ajudante e a perita).
- **A pessoa precisa ser reconhecível pelo retrato** (o PNG de cada suspeito está no pacote anterior). Mantenha o traço marcante dele, mesmo em silhueta:
  - **Danilo** (O Número Novo): cabelo curto e escuro, crachá vermelho no pescoço.
  - **Márcio** (O Número Novo): boné azul.
  - **Dona Lurdes** (O Número Novo): coque grisalho, em pé ou sentada no sofá.
  - **Gustavo** (O Celular Encontrado): careca de barba, camiseta laranja.
  - **Yasmin** (O Celular Encontrado): cabelo cacheado.
  - **Ernesto** (A Sala Trancada): cabelo branco penteado para trás, barba de bode, blazer.
  - **Sabrina e o segundo homem** (A Sala Trancada, `b4`): proporções diferentes entre si.

### 2. A prova em destaque
- **Hoje:** a prova é pequena e fica num canto.
- **Nos antigos:** a prova aparece **grande**, ocupando uns **30% a 40% da altura do quadro**, **ampliada**, como um documento ou um objeto de primeiro plano, **com o círculo laranja em volta** (`#eaa73c`, linha de 3 px). O jogador lê o que é.
- **O que fazer:** em cada reconstrução, quando a ação acontece, **a prova cresce** até esse tamanho e **fica nítida** até o fim do vídeo. Os arquivos de cada prova estão em `provas/` do pacote anterior.

### 3. A luz e a cor
- **Hoje:** a cena inteira é escurecida, e o terço de baixo é preto vazio.
- **Nos antigos:** a cena tem **um cone de luz** vindo do alto, que ilumina a ação, **cor** nos objetos e **poeira no ar**. O preto só ocupa a faixa do rodapé, onde o jogo escreve a legenda.
- **O que fazer:** use a luz para guiar o olhar do jogador para a pessoa e para a prova, e deixe o resto em penumbra, mas com cor.

### 4. O movimento
- **Nos antigos:** a pessoa **se move de verdade**: caminha, vira, aponta, pega. A câmera faz uma aproximação lenta.
- **Hoje:** a figura quase não se move.
- **O que fazer:** uma ação clara em cada vídeo, em 7 s: começa, acontece, e a prova aparece.

## O que NÃO mudar

- O formato: 450 × 800, 24 fps, H.264, sem áudio, 7 s para `b2`, `b3` e `b4`, cerca de 8,8 s para `b5`.
- A **margem de segurança**: tudo o que importa nos 80% centrais da largura.
- O **terço de baixo livre** para a legenda do jogo.
- Os **cenários** e as **provas** do pacote anterior (a aparência oficial).
- Os vídeos `b0` e `b1`: ficaram bons.

## Os 12 vídeos, com a ação de cada um

| Vídeo | Cena | Prova em destaque (grande) | A ação |
|---|---|---|---|
| `c7_b2` | Cell Fix, sábado 22h10 | Notebook | Danilo, de pé na bancada, abre o notebook e copia o WhatsApp da Cris: uma barra de cópia enche. |
| `c7_b3` | Cell Fix, sábado à noite | Gaveta de chips | Danilo abre a gaveta, escolhe um chip e o coloca num celular. O relógio avança. |
| `c7_b4` | Casa da Dona Lurdes, domingo 9h12 | Celular e a gravação | Dona Lurdes, sentada no sofá, lê o celular. Do aparelho sobem balões verdes. O cachorro dorme no tapete. |
| `c7_b5` | Casa do Márcio, domingo 10h50 | Comprovante | Márcio, sentado na cama, repassa o dinheiro: setas de R$ vão de uma conta para outra. |
| `c8_b2` | Academia, duas semanas antes | Livro da recepção | Gustavo tira uma chave do quadro de chaves e anota o livro. Ao fundo, uma aula de spinning. |
| `c8_b3` | Ponto de ônibus, quinta 22h41 | Câmera da farmácia | Yasmin corre pela calçada, o celular cai no banco. Do outro lado, os faróis do sedã. |
| `c8_b4` | Casa da avó, quinta 23h | Bolsa e rastreador | Yasmin, sentada na poltrona, abraça a bolsa. O forro brilha com um ponto: o rastreador. |
| `c8_b5` | Academia, sexta | Carro do Gustavo | Gustavo abre o porta-luvas do sedã e pega um chip. |
| `c9_b2` | Sala Rara, quinta | Pasta preta | Ernesto, de blazer e com a pasta preta, fotografa os cinco itens da vitrine. |
| `c9_b3` | Guarita, domingo 19h10 | Livro da guarita | Ernesto assina o livro da guarita e some por uma porta lateral. |
| `c9_b4` | Sala Rara, segunda 1h52 | Vitrine e registro do alarme | Ernesto digita o código no teclado. A vitrine é esvaziada por duas pessoas, que passam as caixas pela porta dos fundos. |
| `c9_b5` | Guarita, segunda 2h45 | Caixa de arquivo e celular | A van sai pela janela. Ernesto larga a caixa na lixeira e o celular no balcão, e vai embora. |

## Depois de gerar

Me envie só os **12 vídeos refeitos**, com os mesmos nomes (`c7_b2.mp4` a `c9_b5.mp4`), e os 12 pôsteres `.jpg`, num zip.
