# A Rede Boreal: a história que liga todos os casos

Aprovada em 29/11. Atualizada em 13/12 (Farol Branco integrado em 7/12, revelação com voz, ajustes de enredo decididos depois da revisão de coerência).

As pontes, o Dossiê dos Vazamentos e a revelação em Santos já estão no jogo. A revelação aparece depois de A Noite do Farol Branco.

- Mensagens de ponte: `casos/pontes.js` (dados) e `js/52-pontes.js` (tela).
- Dossiê: `casos/dossie.js` (vazamentos, suspeitos, rede e mensagens da Corregedoria) e `js/53-dossie.js` (tela).
- Revelação: `js/54-revelacao.js` e `casos/revelacao.js`.

## A ideia

Em vários casos, o objeto roubado termina vendido: num penhor, num antiquário, num leilão. Por trás disso está a **Rede Boreal**, que compra peças roubadas e as tira do país pelo porto de Santos. Toda vez que a polícia chega perto, a Boreal já foi avisada. **Alguém da polícia avisa.**

A informante é a **Superintendente Regina Vaz**. A revelação acontece só em Santos.

## Quem fala o quê

- **Regina:** fecha cada caso, apresenta o próximo e pede "o relatório antes de agir". Nunca fala da Boreal. Em Piracicaba, planta a suspeita no Dr. José ("a Noêmia sabia da alavanca, e isso estava no laudo dele").
- **Dr. José:** traz o que a perícia achou da Boreal depois de cada caso, numa segunda mensagem.
- **Malu Rangel (escrivã júnior da Superintendência, 25 anos, coque duplo castanho, sardas, fones com fio e jaqueta jeans):** protocola os relatórios e põe no sistema. Aparece na ficha de abertura dos casos comuns ("Autuado por Malu Rangel") e em algumas mensagens de ponte: apresenta-se depois de O Sumiço do Troféu, avisa do curso de dois dias em BH depois de O Sumiço do Rolo, dá as boas-vindas em Nova Friburgo depois de A Última Xícara e aparece depois de A Mala na Estação e de A Falsificação na Galeria.
- **Corregedoria (número desconhecido):** depois da ligação de fim de Tiradentes, pede ao delegado que registre cada vazamento em segredo e abre o Dossiê. Volta a escrever depois do fim de cada cidade. Só se identifica em Santos.

## Trilha

- O tutorial leva ao **Bolo de Ouro** (caso rápido de Tiradentes).
- **A Última Xícara** abre Nova Friburgo.

## Pontes

- Ao voltar de um caso concluído para a trilha, chega a mensagem de ponte.
- O **último caso de cada cidade não tem ponte**: a ligação da Regina de fim de cidade já faz essa passagem.
- **A Noite do Farol Branco** é o último caso de Santos. A ponte da Sala Trancada (Dr. José) já o apresenta.

## O Dossiê dos Vazamentos

Abas:
1. **Vazamentos:** uma ficha por vazamento, agrupada por cidade, com:
   - uma linha do tempo (relatório enviado, aviso à Boreal, polícia chega);
   - o que vazou, quem sabia e o resultado.
   
   Tocar num rosto explica por que a pessoa sabia ou não sabia. Ficha nova chega com o carimbo NOVO.
2. **Suspeitos:** polaroides dos 5 que leem os relatórios: Regina, Dr. José, Marcos, Beatriz e a escrivã júnior Malu Rangel. Quem não sabia de algum vazamento sai da lista, riscado e com o motivo. O botão "Desconfio" guarda um palpite por cidade.
3. **A rede:** o número "Boreal · compras" no topo e uma linha por cidade, com cada lugar ou pessoa por onde as peças passaram. Tocar num ponto abre o vazamento ligado a ele. A próxima cidade aparece como "Próxima parada".
4. **Contato:** as mensagens da Corregedoria.

Ordem de saída dos suspeitos. O jogador pode trocar de parceiro a cada caso, então os motivos nunca dependem de quem acompanhou o caso: todos falam do momento em que o relatório foi enviado, depois do caso.
- **Tiradentes:** a Malu (num curso de dois dias em BH, só na noite do vazamento do relógio).
- **Nova Friburgo:** a Beatriz (saiu para uma operação em Petrópolis antes do relatório).
- **Piracicaba:** o Marcos (de folga, num casamento, na noite do relatório).
- **Chegam a Santos:** a Regina e o Dr. José.

## Vazamentos, caso a caso

| Cidade | Caso | O que vazou | Quem sai |
|---|---|---|---|
| Tiradentes | O Sumiço do Troféu | Busca na Boreal Penhores | ninguém |
| Tiradentes | O Relógio da Praça | Apreensão no antiquário | Malu |
| Tiradentes | A Última Safra | Batida na gráfica sem registro | ninguém |
| Tiradentes | O Silêncio de Santa Clara | Pedido de apreensão do lote 214 | ninguém |
| Nova Friburgo | O Livro Raro | Apreensão do Atlas no leilão | ninguém |
| Nova Friburgo | O Tempo de Bastos | Busca na Boreal Penhores de Nova Friburgo | Beatriz |
| Piracicaba | A Última Vitrine | Campana na entrega de segunda | Marcos |
| Belo Horizonte | A Falsificação na Galeria | Resultado da perita | ninguém |
| Santos | A Última Travessia | Vistoria do porão do navio | ninguém |

Na rede também entram, sem vazamento, o Sr. Nélio (O Sumiço do Rolo) e o Cláudio (A Mala na Estação), que tinham o contato "Boreal · compras".

## A Noite do Farol Branco (Santos, premium e5)

- Acontece no **sábado, 12 de setembro**. Os papéis, a chapelaria e o PIN do celular já dizem 12/09 e PIN **1209**.
- O **Relógio da Maré** aparece depois de coletar a tábua de marés: um relógio de latão mostra o farol, a água do túnel e a luz da lanterna, e confere as falas com a maré.
- **A Descida** é a cena final: no domingo, a descida ao túnel vira uma cena com o relógio e a água subindo.
- Depois de Farol Branco, no túnel do contrabando, o delegado acha o caderno da Boreal (ver a revelação abaixo).

## A revelação (fim de Santos)

Já está no jogo (js/54-revelacao.js, casos/revelacao.js). Abre depois de A Noite do Farol Branco, quando o delegado pega o caderno no túnel. A Corregedora se chama **Leonor Bittencourt**. As ligações da Corregedoria e da Regina já estão gravadas (30/11), nas versões Delegado e Delegada.

1. Depois de A Noite do Farol Branco, no túnel do contrabando, o delegado acha o **caderno de pagamentos da Boreal**.
2. A Corregedoria se identifica e liga.
3. **Acusação final no Dossiê:** "Quem avisava a Boreal?"
   - O jogador escolhe entre a Regina e o Dr. José.
   - Anexa 3 provas do dossiê, por exemplo o caderno e as fichas.
   - O jogo mostra os palpites de "Desconfio" de cada cidade.
4. Os pagamentos a "R.V." caem sempre logo depois de um relatório. O detalhe da alavanca (Bastos) saiu do relatório que a Regina pediu, não do laudo do Dr. José. O caderno diz "para a Noêmia".
5. **Última ligação:** a Regina, sem negar. É um áudio novo, com versões Delegado e Delegada.
6. Uma nova chefia assume, o que abre espaço para a continuação.

## Ajustes de enredo já decididos

Decisões da Lary, aplicadas depois da revisão de coerência (`escritorio/revisao_coerencia/`). Só mexem em texto, horários, provas ou regras pontuais; nenhuma acusação mudou.

- **Data do Farol:** sábado, 12 de setembro (PIN 1209). **O e2 (O Tempo de Bastos) acontece em 11 de setembro.**
- **Sala Trancada (c9):** a chave/sala trancada usa `t0` 500. O alarme só arma às 22h; as entradas de sábado e domingo não pedem código.
- **O Celular Encontrado (c8):** a bolsa é **prova falsa** (não dá dedução). Gustavo aparece mais cedo, numa menção no 2º local.
- **Sr. Ícaro virou Sr. Leôncio** (pontes e linha do tempo). O Comandante Ícaro Duarte, do c4, continua.
- **Corrida:** dicas somam **15 s** ao tempo. Conquistas g4, g5 e g6 foram retiradas (ficam só g1 a g3).
- **O Livro Raro:** a credencial nº 7 virou "crachá sem nome".
- **A Orquídea Cortada:** o Tomás ganhou um depoimento curto (foi trocar o fusível do irrigador). Culpada continua a Raquel.

## O que mudou nos casos que já existem

Nada que mude a história da Boreal dentro dos casos. Tudo da Boreal chega depois de cada caso, nas mensagens e no Dossiê. Os ajustes da seção acima são textos, horários e poucas provas ou regras pontuais.
