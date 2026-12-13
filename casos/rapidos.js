/* Casos rápidos: dados (vieram de casos_rapidos.json). Os palpites do parceiro ficam guardados para o modo Parceiro. */
const RQC=[
 {
  "id": "r1",
  "tipo": "rapido",
  "titulo": "O Bolo Desaparecido",
  "cenario": {
   "local": "Confeitaria Doce Vida, dia do concurso Bolo de Ouro",
   "horario_do_crime": "entre 14h e 14h30",
   "resumo": "O bolo de morango com pimenta-rosa de Dona Cecília, favorito do concurso, sumiu da mesa de exposição pouco antes do julgamento das 15h."
  },
  "abertura_chefe": "O julgamento é às 15h e o bolo favorito sumiu. Três pessoas passaram pela confeitaria. Descubra quem levou e onde está o bolo.",
  "suspeitos": [
   {
    "id": "rogerio",
    "nome": "Rogério Tavares",
    "idade": 45,
    "papel": "Confeiteiro rival",
    "aparencia": "Bigode fino, avental AZUL, mãos com farinha",
    "perfil": "Competitivo e vaidoso. Acha o próprio bolo o melhor da cidade."
   },
   {
    "id": "livia",
    "nome": "Lívia Prado",
    "idade": 19,
    "papel": "Ajudante da Dona Cecília",
    "aparencia": "Cabelo preso, avental VERDE, tênis coloridos",
    "perfil": "Dedicada e nervosa. Teme ser acusada por ter saído."
   },
   {
    "id": "helio",
    "nome": "Hélio Matos",
    "idade": 62,
    "papel": "Jurado do concurso",
    "aparencia": "Terno cinza, óculos redondos, caderneta de notas",
    "perfil": "Pontual e gentil. Adora doce de morango."
   }
  ],
  "interrogatorio": {
   "rogerio": [
    {
     "pergunta": "Onde você estava entre 14h e 14h30?",
     "resposta": "Na cozinha dos fundos, onde os concorrentes têm bancada, de avental azul e tudo, vigiando meu bolo no forno. Não saí de lá até as 14h40, juro por todas as colheres.",
     "registra_afirmacao": "A1"
    },
    {
     "pergunta": "Você conhece o bolo da Cecília?",
     "resposta": "Todo mundo conhece. Morango com pimenta-rosa. Bonito, mas o meu é melhor."
    }
   ],
   "livia": [
    {
     "pergunta": "Onde você estava?",
     "resposta": "Fui ao mercadinho da esquina porque acabou o granulado. Saí perto das 14h e voltei umas 14h35. Quando voltei, a mesa já estava vazia!"
    },
    {
     "pergunta": "A Cecília era dura com você?",
     "resposta": "Ela é rigorosa, mas me ensinou tudo. Eu nunca faria isso. Só fiquei com medo de ser acusada por ter saído."
    }
   ],
   "helio": [
    {
     "pergunta": "Quando o senhor chegou?",
     "resposta": "Às 14h50, pontualíssimo. Assinei o livro de visitas na entrada."
    },
    {
     "pergunta": "Viu algo estranho?",
     "resposta": "Senti cheiro de morango no corredor dos fundos, perto da despensa. Achei que fosse da cozinha.",
     "libera_prova": "p4"
    }
   ]
  },
  "provas": [
   {
    "id": "p1",
    "nome": "Recibo do mercadinho",
    "descricao": "Recibo de granulado colorido, carimbado 14h12, achado na bolsa da Lívia.",
    "ilustracao_nova": "Papel de recibo térmico amassado ao lado de um saquinho de granulado colorido",
    "disponivel": "inicio"
   },
   {
    "id": "p2",
    "nome": "Livro de visitas",
    "descricao": "Hélio assinou a entrada às 14h50.",
    "ilustracao_nova": "Livro aberto com caneta presa por um barbante e assinatura em cursiva",
    "disponivel": "inicio"
   },
   {
    "id": "p3",
    "nome": "Registro da câmera do corredor",
    "descricao": "14h18: pessoa de avental azul, com bandeja coberta por pano, entra no corredor dos fundos.",
    "ilustracao_nova": "Quadro de câmera em preto e branco com uma figura de avental azul de costas",
    "disponivel": "apos_primeiro_interrogatorio"
   },
   {
    "id": "p4",
    "nome": "Caixa da despensa",
    "descricao": "Dentro de uma caixa de forminhas está o bolo de morango, intacto, com um pano azul por cima.",
    "ilustracao_nova": "Caixa de papelão aberta com o bolo rosa escondido sob um pano azul",
    "disponivel": "apos_helio_q2"
   }
  ],
  "contradicao": {
   "suspeito": "rogerio",
   "afirmacao": "A1",
   "prova": "p3",
   "explicacao": "Rogério disse que não saiu da cozinha até 14h40, mas a câmera mostra alguém de avental azul no corredor às 14h18. Só ele usa avental azul."
  },
  "solucao": {
   "culpado": "rogerio",
   "motivo": "Queria ganhar o Bolo de Ouro.",
   "como": "Aproveitou a saída da Lívia, levou o bolo e escondeu na despensa para devolver só depois do julgamento."
  },
  "dicas": [
   "Compare o horário que cada um diz com o que as provas mostram.",
   "Só uma pessoa usava avental azul naquele dia.",
   "Alguém jura que não saiu do lugar. Procure uma prova que mostre essa pessoa andando pela confeitaria."
  ],
  "palpites_parceiro": [
   {
    "id": "pa",
    "quando": "apos_abrir_caderno",
    "aponta_para": "livia",
    "correto": false,
    "texto": {
     "marcos": "Meu faro de sabujo diz que foi a ajudante. Quem sai na hora do crime é sempre a ajudante. Está escrito em algum lugar, tenho certeza. Não sei onde, mas tenho.",
     "beatriz": "Ela sumiu justo na hora... Deixa que eu ilumino: só pode ter sido a Lívia, não é?"
    }
   },
   {
    "id": "pb",
    "quando": "apos_p3",
    "aponta_para": "rogerio",
    "correto": true,
    "texto": {
     "marcos": "Avental azul! Meu faro nunca falha. Foi o Rogério. E eu cheguei nele antes, tá? Anota aí a hora.",
     "beatriz": "Faísca acesa! Avental azul, e só um dono. É o Rogério."
    }
   }
  ],
  "final": {
   "acerto": "O bolo voltou à mesa às 14h58. Dona Cecília ganhou o Bolo de Ouro, e Rogério foi desclassificado.",
   "erro": "Sem a prova certa, o bolo só apareceu depois do julgamento. Releia a câmera e as falas."
  }
 },
 {
  "id": "r2",
  "tipo": "rapido",
  "titulo": "O Relógio da Praça",
  "cenario": {
   "local": "Praça do Pelicano, na véspera da inauguração do relógio reformado",
   "horario_do_crime": "quinta-feira à noite",
   "resumo": "O relógio da torre, orgulho do bairro, parou na quinta à noite. A engrenagem de bronze original sumiu da torre."
  },
  "abertura_chefe": "O relógio da praça parou e a engrenagem original desapareceu. Três pessoas conhecem bem aquela torre. Quem mexeu nela?",
  "suspeitos": [
   {
    "id": "ze",
    "nome": "Zé Carlão",
    "idade": 58,
    "papel": "Zelador da praça",
    "aparencia": "Boné azul, macacão cinza, chaveiro enorme",
    "perfil": "Carinhoso com a torre. Fala alto e conta histórias."
   },
   {
    "id": "marlene",
    "nome": "Marlene Gomes",
    "idade": 41,
    "papel": "Vendedora de sorvete",
    "aparencia": "Touca branca, carrinho colorido, celular sempre na mão",
    "perfil": "Simpática e observadora. Posta fotos da praça todo dia."
   },
   {
    "id": "paulo",
    "nome": "Paulo Ribeiro",
    "idade": 50,
    "papel": "Mestre de obras da reforma",
    "aparencia": "CAPACETE AMARELO, colete laranja, prancheta",
    "perfil": "Apressado e vago. Odeia dar explicações."
   }
  ],
  "interrogatorio": {
   "ze": [
    {
     "pergunta": "Quem tem a chave da torre?",
     "resposta": "Eu, mas o livro e a chave ficam na guarita, que a equipe da obra também usa, e tudo é anotado no livro. Na quinta saí às 17h30 porque meu neto tinha dentista. Pergunta pra quem quiser!"
    },
    {
     "pergunta": "O que o relógio significa para o senhor?",
     "resposta": "É a minha vida. Se fosse eu quem quebrou, eu me jogava no chafariz."
    }
   ],
   "marlene": [
    {
     "pergunta": "Viu algo na praça na quinta?",
     "resposta": "Vi o Zé fechando o portão cedo, umas 17h30. Depois fiquei no meu carrinho, em frente ao chafariz, vendendo até as 19h30, e de lá tirei uma foto da torre acesa para o meu perfil de sorvete.",
     "libera_prova": "p3"
    },
    {
     "pergunta": "Quem usa o quê aqui na praça?",
     "resposta": "O Zé usa boné, eu, touca de sorveteira, e capacete amarelo é só o pessoal da obra. Na sexta cedo, aliás, vi a caminhonete da Ribeiro Obras parada na porta do antiquário.",
     "libera_prova": "p4"
    }
   ],
   "paulo": [
    {
     "pergunta": "Quando o senhor subiu na torre pela última vez?",
     "resposta": "Terça-feira. Desde então só dei ordens aqui de baixo, por rádio.",
     "registra_afirmacao": "A1"
    },
    {
     "pergunta": "Por que a reforma ainda não terminou?",
     "resposta": "Imprevistos de obra. Peças atrasam, é normal. Eu não tenho culpa de nada."
    }
   ]
  },
  "provas": [
   {
    "id": "p1",
    "nome": "Livro de chaves",
    "descricao": "Quinta, 17h50: chave da torre retirada da guarita, com assinatura borrada começando com P. Devolvida às 19h10.",
    "ilustracao_nova": "Livro de chaves com linha manuscrita e um P borrado",
    "disponivel": "inicio"
   },
   {
    "id": "p2",
    "nome": "Folha de ponto do Zé",
    "descricao": "Zé bateu o ponto de saída às 17h30 na quinta.",
    "ilustracao_nova": "Cartão de ponto com carimbo 17:30",
    "disponivel": "inicio"
   },
   {
    "id": "p3",
    "nome": "Foto da Marlene",
    "descricao": "Quinta, 18h07: janela da torre acesa e um homem de capacete amarelo. Tirada do carrinho da Marlene, em frente ao chafariz, do outro lado da praça.",
    "ilustracao_nova": "Foto de celular da torre à noite, silhueta com capacete amarelo na janela",
    "disponivel": "apos_marlene_q1"
   },
   {
    "id": "p4",
    "nome": "Nota da loja de antiguidades",
    "descricao": "Venda de peça de bronze de relógio antigo, feita por Ribeiro Obras ao antiquário, na sexta de manhã.",
    "ilustracao_nova": "Nota fiscal amarelada com timbre de antiquário",
    "disponivel": "apos_marlene_q2"
   }
  ],
  "contradicao": {
   "suspeito": "paulo",
   "afirmacao": "A1",
   "prova": ["p3", "p1"],
   "explicacao": "Paulo disse que não subiu na torre desde terça, mas a foto de quinta às 18h07 mostra um homem de capacete amarelo na janela. Só o pessoal da obra usa capacete amarelo."
  },
  "solucao": {
   "culpado": "paulo",
   "motivo": "Vendeu a engrenagem original para um antiquário e precisava esconder que a reforma não foi feita.",
   "como": "Subiu na quinta com a chave, retirou a peça e parou o relógio para adiar a inauguração."
  },
  "dicas": [
   "Quem estava na torre na quinta, entre 17h50 e 19h10?",
   "Veja quem usa o que na praça: boné, touca ou capacete.",
   "Alguém diz que não subiu na torre. Procure uma prova que mostre uma pessoa lá em cima na quinta à noite."
  ],
  "palpites_parceiro": [
   {
    "id": "pa",
    "quando": "apos_abrir_caderno",
    "aponta_para": "ze",
    "correto": false,
    "texto": {
     "marcos": "O zelador, claro. Quem tem o chaveiro maior é sempre suspeito. Meu faro nunca falha, só às vezes demora.",
     "beatriz": "O Zé vive naquela torre, deve ter visto tudo... ou feito tudo!"
    }
   },
   {
    "id": "pb",
    "quando": "apos_p3",
    "aponta_para": "paulo",
    "correto": true,
    "texto": {
     "marcos": "Capacete amarelo! Quem usa isso numa torre? O mestre de obras. Eu já suspeitava, tá? Desde o café da manhã.",
     "beatriz": "Faísca acesa! Capacete amarelo na janela. Só tem um dono: Paulo."
    }
   }
  ],
  "final": {
   "acerto": "A engrenagem foi recuperada no antiquário. O relógio voltou a bater na sexta, com o bairro inteiro na praça.",
   "erro": "Ainda faltou ligar o capacete amarelo à janela da torre. Veja de novo a foto e o que o Paulo disse."
  }
 },
 {
  "id": "r3",
  "tipo": "rapido",
  "titulo": "O Livro Raro",
  "cenario": {
   "local": "Biblioteca Municipal, sala de obras raras",
   "horario_do_crime": "quinta-feira à noite",
   "resumo": "O Atlas dos Mares, de 1790, sumiu da vitrine da sala de obras raras. Ninguém arrombou nada."
  },
  "abertura_chefe": "Um atlas de mais de duzentos anos sumiu sem sinal de arrombamento. Três pessoas têm motivo para estar por perto. Descubra quem o levou.",
  "suspeitos": [
   {
    "id": "berta",
    "nome": "Dona Berta",
    "idade": 57,
    "papel": "Bibliotecária",
    "aparencia": "Cabelo grisalho em coque, cardigã vinho, óculos na corrente",
    "perfil": "Organizada e preocupada. Cuida da biblioteca como da própria casa."
   },
   {
    "id": "caio",
    "nome": "Caio Duarte",
    "idade": 20,
    "papel": "Estudante pesquisador",
    "aparencia": "Mochila grande, fone no pescoço, moletom",
    "perfil": "Nervoso e agitado. Tem prova na semana."
   },
   {
    "id": "alvaro",
    "nome": "Prof. Álvaro Siqueira",
    "idade": 54,
    "papel": "Professor de História",
    "aparencia": "Blazer de veludo, gravata borboleta, pasta de couro",
    "perfil": "Educado e cheio de títulos. Fala bonito, mas escapa das perguntas."
   }
  ],
  "interrogatorio": {
   "berta": [
    {
     "pergunta": "Quem pode entrar na sala de obras raras?",
     "resposta": "Só pesquisadores credenciados e eu. Cada um usa um crachá numerado, sem nome: o do Caio é o nº 3, o do professor Álvaro é o nº 7. O cartão registra tudo, mas a impressora do registro estava quebrada, só consegui imprimir hoje de manhã.",
     "libera_prova": "p1"
    },
    {
     "pergunta": "Quando percebeu o sumiço?",
     "resposta": "Sexta, às 9h, ao abrir. A vitrine estava aberta, sem arrombamento."
    }
   ],
   "caio": [
    {
     "pergunta": "Onde você estava quinta à noite?",
     "resposta": "No café da biblioteca, estudando até tarde. Estou nervoso porque tenho prova, só isso."
    },
    {
     "pergunta": "Conhece o Atlas dos Mares?",
     "resposta": "Vi na vitrine, mas nunca toquei. Uso só a cópia digital."
    }
   ],
   "alvaro": [
    {
     "pergunta": "Quando o senhor esteve na biblioteca?",
     "resposta": "Só na quarta. Na quinta dei aula e jantei em casa.",
     "registra_afirmacao": "A1"
    },
    {
     "pergunta": "O que o senhor pesquisa?",
     "resposta": "Mapas antigos, mas só cópias digitais. O original é frágil demais para mim.",
     "libera_prova": "p4"
    }
   ]
  },
  "provas": [
   {
    "id": "p1",
    "nome": "Registro de acesso da sala",
    "descricao": "Quinta, 19h05 a 19h30: entrada com o crachá nº 7. O registro guarda só o número, sem nome.",
    "ilustracao_nova": "Folha impressa com linhas de horário e uma linha destacada",
    "disponivel": "apos_berta_q1"
   },
   {
    "id": "p2",
    "nome": "Gravação do café",
    "descricao": "Câmera do café mostra Caio estudando das 19h às 20h30.",
    "ilustracao_nova": "Quadro de câmera de um café com um estudante entre livros",
    "disponivel": "inicio"
   },
   {
    "id": "p3",
    "nome": "Escala de Dona Berta",
    "descricao": "Quinta, 18h30 às 20h: clube do livro com 12 pessoas, dirigido por Berta.",
    "ilustracao_nova": "Cartaz do clube do livro com horário",
    "disponivel": "inicio"
   },
   {
    "id": "p4",
    "nome": "Bilhete do leilão",
    "descricao": "Encontrado na pasta do professor: 'Leilão Boreal: entrega do Atlas dos Mares no sábado', assinado A.S.",
    "ilustracao_nova": "Papel dobrado saindo de uma pasta de couro, com letra inclinada",
    "disponivel": "apos_alvaro_q2"
   }
  ],
  "contradicao": {
   "suspeito": "alvaro",
   "afirmacao": "A1",
   "prova": "p1",
   "explicacao": "O professor disse que só esteve na biblioteca na quarta, mas o registro mostra o crachá nº 7, que a bibliotecária disse ser dele, na sala rara quinta às 19h05."
  },
  "solucao": {
   "culpado": "alvaro",
   "motivo": "Vendeu o Atlas para um leilão particular.",
   "como": "Usou o próprio crachá de pesquisador, abriu a vitrine e saiu com o livro num carrinho de livros coberto por um pano."
  },
  "dicas": [
   "O registro de acesso diz quem entrou na sala e quando.",
   "Compare o que o professor disse com o horário do registro.",
   "Uma fala sobre os dias de visita não fecha com o registro da sala rara. Descubra de quem é o crachá que aparece nele."
  ],
  "palpites_parceiro": [
   {
    "id": "pa",
    "quando": "apos_abrir_caderno",
    "aponta_para": "caio",
    "correto": false,
    "texto": {
     "marcos": "O estudante. Nervoso, jovem, perto de livro raro. Caso fechado, vamos tomar um café. Com bolo, de preferência.",
     "beatriz": "O Caio está suando mais que sorvete no sol. Aposto nele!"
    }
   },
   {
    "id": "pb",
    "quando": "apos_p1",
    "aponta_para": "alvaro",
    "correto": true,
    "texto": {
     "marcos": "Professor ensinando mentira, é? O crachá nº 7 é dele, a Berta contou. Faro de sabujo, de novo. Alguém me dá um biscoito.",
     "beatriz": "Número 7 da sorte... pra gente. É o professor."
    }
   }
  ],
  "final": {
   "acerto": "O Atlas foi recuperado antes do leilão e voltou à vitrine. A biblioteca ganhou um sistema novo de registro.",
   "erro": "A resposta está no horário do registro de acesso. Compare com o que o professor disse."
  }
 },
 {
  "id": "r4",
  "tipo": "rapido",
  "titulo": "A Receita Roubada",
  "cenario": {
   "local": "Restaurante Sabor da Vovó, sábado depois do almoço",
   "horario_do_crime": "entre 15h e 15h50",
   "resumo": "O caderno com a receita secreta do molho da casa sumiu da gaveta da despensa. Ele voltou ao balcão 50 minutos depois, mas as folhas do molho estão com borda preta de fotocópia: alguém copiou a receita."
  },
  "abertura_chefe": "A receita do molho de Dona Nair é o segredo do restaurante. O caderno sumiu por 50 minutos e voltou copiado. Três pessoas estavam por perto. Descubra quem copiou.",
  "suspeitos": [
   {
    "id": "caiod",
    "nome": "Caio Dantas",
    "idade": 28,
    "papel": "Cozinheiro",
    "aparencia": "Touca branca, dólmã branco, tatuagem de colher no antebraço",
    "perfil": "Calmo e brincalhão. Vive reclamando que ninguém o deixa almoçar em paz."
   },
   {
    "id": "marisa",
    "nome": "Marisa Silveira",
    "idade": 24,
    "papel": "Garçonete",
    "aparencia": "Avental BORDÔ, rabo de cavalo, tênis branco",
    "perfil": "Simpática e rápida. Sorri muito, mesmo quando está nervosa."
   },
   {
    "id": "duarte",
    "nome": "Seu Duarte",
    "idade": 58,
    "papel": "Fornecedor de verduras",
    "aparencia": "Boné verde, camisa xadrez, caderneta de entregas no bolso",
    "perfil": "Pontual e falante. Adora contar o que viu na rua."
   }
  ],
  "interrogatorio": {
   "caiod": [
    {
     "pergunta": "Onde você estava entre 15h e 15h50?",
     "resposta": "Almoçando na lanchonete da esquina! Saí às 14h55 e só voltei às 15h50. É o único horário que me deixam respirar. Tenho o recibo no bolso.",
     "registra_afirmacao": "A0"
    },
    {
     "pergunta": "Quem pode mexer na gaveta da despensa?",
     "resposta": "A chave fica no quadro de chaves da cozinha, pendurada num gancho. Qualquer um que passe por lá pega, é só querer."
    }
   ],
   "marisa": [
    {
     "pergunta": "Onde você estava durante esse tempo?",
     "resposta": "No salão, o tempo todo! Mesa 4, mesa 6, café, conta. Não saí do salão nem um minutinho desde as 14h.",
     "registra_afirmacao": "A1"
    },
    {
     "pergunta": "Você conhece a receita do molho?",
     "resposta": "Ninguém conhece! Nem eu sei o que tem lá. Só sei que tem cheiro de tomate e de saudade.",
     "libera_prova": null
    }
   ],
   "duarte": [
    {
     "pergunta": "Quando o senhor entregou as verduras?",
     "resposta": "Entreguei às 15h10, certinho. Deixei as caixas na cozinha, assinei o recibo, conferi tudo com calma e fui embora. A cozinha estava vazia, nem o Caio estava."
    },
    {
     "pergunta": "O senhor viu algo estranho ao sair?",
     "resposta": "Vi sim! Quando fui pegar a caminhonete, vi a moça de avental bordô atravessando a rua, com pressa, segurando um envelope grande. Entrou na Copiadora Expressa, bem na esquina.",
     "libera_prova": "p4"
    }
   ]
  },
  "provas": [
   {
    "id": "p1",
    "nome": "Caderno de ponto da cozinha",
    "descricao": "Caio marcou saída às 14h55 e volta às 15h50.",
    "ilustracao_nova": "Folha de ponto de cozinha, manchada de molho, com os horários escritos a lápis",
    "disponivel": "inicio",
    "arquivo": "assets/provas/r4_p1_caderno_de_ponto.png"
   },
   {
    "id": "p2",
    "nome": "Recibo da lanchonete",
    "descricao": "Prato executivo, hora do pedido 15h02 e conta fechada às 15h40, no bolso de Caio.",
    "ilustracao_nova": "Recibo térmico de lanchonete ao lado de um palito de dente e um guardanapo dobrado",
    "disponivel": "inicio",
    "arquivo": "assets/provas/r4_p2_recibo_lanchonete.png"
   },
   {
    "id": "p3",
    "nome": "Caderno devolvido",
    "descricao": "As folhas do molho têm uma borda preta nas laterais, típica de fotocópia feita com a tampa aberta.",
    "ilustracao_nova": "Caderno de capa de tecido xadrez aberto na receita, com borda escura nas laterais da folha",
    "disponivel": "inicio",
    "arquivo": "assets/provas/r4_p3_caderno_devolvido.png"
   },
   {
    "id": "p4",
    "nome": "Recibo da Copiadora Expressa",
    "descricao": "15h22: 38 cópias, pagas em dinheiro. O papel traz o nome 'M. Silveira' escrito à mão no campo 'cliente'.",
    "ilustracao_nova": "Recibo de copiadora com carimbo do horário e nome escrito à caneta, ao lado de um clipe bordô",
    "disponivel": "apos_duarte_falar",
    "arquivo": "assets/provas/r4_p4_recibo_copiadora.png"
   },
   {
    "id": "p5",
    "nome": "Câmera da rua em frente",
    "descricao": "15h21: uma pessoa de avental bordô atravessa a rua com um envelope grande e entra na copiadora. 15h31: volta pelo mesmo caminho.",
    "ilustracao_nova": "VIDEO curto (6 s) em preto e branco de câmera de rua, com horário no canto",
    "video": "r4_camera_rua.mp4",
    "disponivel": "apos_p4",
    "arquivo": "assets/provas/r4_camera_rua.mp4",
    "miniatura": "assets/provas/r4_camera_rua.png"
   }
  ],
  "contradicao": {
   "suspeito": "marisa",
   "afirmacao": "A1",
   "prova": ["p4", "p5"],
   "explicacao": "Marisa disse que não saiu do salão desde as 14h, mas o recibo da copiadora às 15h22 está no nome dela e a câmera da rua mostra o avental bordô, que só ela usa."
  },
  "solucao": {
   "culpado": "marisa",
   "motivo": "Uma prima dela vai abrir um restaurante e pediu a receita do molho.",
   "como": "Pegou a chave no quadro quando Caio saiu para almoçar, tirou o caderno da gaveta, copiou as folhas na copiadora da esquina e devolveu o caderno ao balcão."
  },
  "dicas": [
   "Compare o horário que cada um diz com o que as provas mostram.",
   "Só uma pessoa usava avental bordô naquele dia.",
   "Caio tem um recibo que cobre quase todo o horário dele."
  ],
  "palpites_parceiro": [
   {
    "id": "pa",
    "quando": "apos_abrir_caderno",
    "aponta_para": "caiod",
    "correto": false,
    "texto": {
     "marcos": "O cozinheiro! Quem mais mexe na cozinha? Meu faro de sabujo nunca falha. Não que ele falhe muito... só às vezes.",
     "beatriz": "Foi na cozinha, então só pode ter sido o Caio. Faísca acesa!"
    }
   },
   {
    "id": "pb",
    "quando": "apos_p4",
    "aponta_para": "marisa",
    "correto": true,
    "texto": {
     "marcos": "Avental bordô e recibo no nome dela! Eu desconfiava desde o começo. Anota aí que eu falei.",
     "beatriz": "Aquela garçonete sorridente demais... Foi a Marisa, e a prova está no papel."
    }
   }
  ],
  "final": {
   "acerto": "Marisa confessou. O caderno ficou com Dona Nair, e a prima de Marisa não abriu o restaurante com o molho.",
   "erro": "Sem a prova certa, a receita já estava nas mãos de outra cozinha. Releia o que cada um disse e o recibo da copiadora."
  }
 },
 {
  "id": "r5",
  "tipo": "rapido",
  "titulo": "O Perfil Falso",
  "cenario": {
   "local": "Cursinho Pré-Vestibular Savassi, na semana do simulado",
   "horario_do_crime": "terça-feira, por volta das 13h50",
   "resumo": "Um perfil anônimo, @verdadesobreaduda, passou três dias postando montagens e \"segredos\" sobre a aluna Duda Mendes, de 19 anos, primeira colocada no simulado. Ela parou de ir às aulas, e a família registrou a ocorrência."
  },
  "abertura_chefe": "Uma aluna de cursinho está sendo humilhada por um perfil falso. Não tem sangue, mas tem estrago. Três pessoas tinham acesso às fotos da turma. Descubra quem está por trás do perfil.",
  "suspeitos": [
   {
    "id": "kaue",
    "nome": "Kauê Seixas",
    "idade": 19,
    "papel": "Ex-namorado da Duda, mesma turma",
    "aparencia": "Moletom de time, boné virado para trás",
    "perfil": "Magoado com o fim do namoro. Respondeu mal num story."
   },
   {
    "id": "bruna",
    "nome": "Bruna Coelho",
    "idade": 23,
    "papel": "Monitora de redação",
    "aparencia": "Óculos redondos, crachá, pilha de redações",
    "perfil": "Organizada e cansada. Guarda as fotos da turma no notebook."
   },
   {
    "id": "lara",
    "nome": "Lara Fontana",
    "idade": 18,
    "papel": "Colega de turma, segunda colocada no simulado",
    "aparencia": "Rabo de cavalo alto, caderno cheio de post-its",
    "perfil": "Educada e competitiva. Diz que mal conhece a Duda."
   }
  ],
  "interrogatorio": {
   "kaue": [
    {
     "pergunta": "Você tem raiva da Duda?",
     "resposta": "Tive, né. Postei um story bravo quando a gente terminou. Mas montagem? Eu nem sei mexer nisso. Terça à tarde eu tava no trabalho, na loja do meu tio. Bati o ponto e tudo.",
     "libera_prova": "p3",
     "registra_afirmacao": "A0"
    },
    {
     "pergunta": "Quem mais podia ter as fotos?",
     "resposta": "As fotos da turma ficam com a monitora. Mas aquela foto da prova do simulado, no primeiro post? Só tirou quem tava na sala 3, no fundão. Dá pra ver a janela.",
     "libera_prova": "p4"
    }
   ],
   "bruna": [
    {
     "pergunta": "As fotos da turma ficam com você?",
     "resposta": "Ficam no meu notebook e no grupo da turma. Qualquer aluno do grupo baixa o que quiser. Eu só organizo."
    },
    {
     "pergunta": "Onde você estava na terça à tarde?",
     "resposta": "Em reunião de correção, das 13h30 às 14h30, com a coordenação. Tem ata assinada, pode pedir.",
     "libera_prova": "p5",
     "registra_afirmacao": "A2"
    }
   ],
   "lara": [
    {
     "pergunta": "Você conhece bem a Duda?",
     "resposta": "Mal, a gente nem conversa. E terça à tarde eu nem tava no cursinho, fiquei estudando em casa.",
     "registra_afirmacao": "A1",
     "libera_prova": "p2"
    },
    {
     "pergunta": "Como foi o simulado?",
     "resposta": "Fui bem. Segunda colocada. Por pouco, mas tudo bem, né? Ainda tem o semestre inteiro.",
     "libera_prova": "p6"
    }
   ]
  },
  "provas": [
   {
    "id": "p1",
    "nome": "Prints do perfil",
    "descricao": "O perfil @verdadesobreaduda foi criado na terça, às 13h52, de um aparelho conectado à rede Alunos_Savassi. O primeiro post é uma foto da prova do simulado, tirada de uma carteira do fundo, com a janela à esquerda.",
    "ilustracao_nova": "Tela de celular com o perfil anônimo e a foto da prova",
    "disponivel": "inicio"
   },
   {
    "id": "p2",
    "nome": "Registro do Wi-Fi",
    "descricao": "Terça, das 13h48 às 14h20: o celular \"LA-cel\", cadastrado em nome de Lara Fontana, usou a rede Alunos_Savassi, no roteador da sala 3.",
    "ilustracao_nova": "Lista do roteador com a linha do LA-cel destacada",
    "disponivel": "apos_lara_q1"
   },
   {
    "id": "p3",
    "nome": "Ponto do Kauê",
    "descricao": "Na terça, Kauê bateu o ponto na loja do tio às 13h00 e saiu às 18h00.",
    "ilustracao_nova": "Cartão de ponto com 13:00 e 18:00",
    "disponivel": "apos_kaue_q1"
   },
   {
    "id": "p4",
    "nome": "Mapa da sala 3",
    "descricao": "No dia do simulado, a janela fica à esquerda. Na última fileira sentaram Lara Fontana, Iago Matos e Tainá Lins.",
    "ilustracao_nova": "Mapa das carteiras da sala 3 com a última fileira destacada",
    "disponivel": "apos_kaue_q2"
   },
   {
    "id": "p5",
    "nome": "Ata da reunião",
    "descricao": "Reunião de correção das 13h30 às 14h30 de terça, assinada por Bruna Coelho e pela coordenação.",
    "ilustracao_nova": "Folha de ata com horários e duas assinaturas",
    "disponivel": "apos_bruna_q2"
   },
   {
    "id": "p6",
    "nome": "Ranking da bolsa",
    "descricao": "1º lugar: Duda Mendes, 742 pontos. 2º lugar: Lara Fontana, 739 pontos. A bolsa integral fica com quem estiver em 1º no fim do semestre.",
    "ilustracao_nova": "Quadro do ranking com os dois primeiros nomes",
    "disponivel": "apos_lara_q2"
   }
  ],
  "contradicao": {
   "suspeito": "lara",
   "afirmacao": "A1",
   "prova": "p2",
   "explicacao": "Lara disse que não estava no cursinho na terça à tarde, mas o celular dela, \"LA-cel\" (cadastrado em nome de Lara Fontana), estava na rede da sala 3 das 13h48 às 14h20, e o perfil foi criado às 13h52."
  },
  "solucao": {
   "culpado": "lara",
   "motivo": "Queria que a Duda desistisse do semestre para a bolsa integral ficar com ela, 3 pontos atrás.",
   "como": "Na terça, entrou no Wi-Fi da sala 3, criou o perfil às 13h52 e postou a foto do simulado tirada da carteira dela, na última fileira."
  },
  "dicas": [
   "Compare onde cada um diz que estava com o que as provas mostram.",
   "Repare de onde foi tirada a foto do primeiro post.",
   "Kauê e Bruna têm comprovantes de onde estavam. Lembre que o perfil foi criado a partir de um aparelho na rede do cursinho."
  ],
  "palpites_parceiro": [
   {
    "id": "pa",
    "quando": "apos_abrir_caderno",
    "aponta_para": "kaue",
    "correto": false,
    "texto": {
     "marcos": "Ex-namorado bravo, story atravessado... Isso tem cheiro de vingança, igual pão de queijo queimado tem cheiro de pão de queijo queimado. É o Kauê.",
     "beatriz": "Ex magoado e um story raivoso? Faísca acesa! Eu apostaria no Kauê."
    }
   },
   {
    "id": "pb",
    "quando": "apos_p4",
    "aponta_para": "lara",
    "correto": true,
    "texto": {
     "marcos": "Espera aí. A foto foi tirada do fundão, e quem senta lá é a Lara. Quem senta no fundão tirou aquela foto, então o culpado está entre três pessoas. Meu faro diz que vale conferir quem estava mesmo no cursinho.",
     "beatriz": "A foto saiu da última fileira, e a Lara senta lá. Só três alunos sentaram ali, e a Lara é uma delas. Vale ouvir o que ela tem a dizer."
    }
   }
  ],
  "final": {
   "acerto": "O perfil saiu do ar no mesmo dia. Lara foi desligada do cursinho e vai responder por perseguição e crime contra a honra. Duda voltou às aulas na segunda e mantém a bolsa.",
   "erro": "A pessoa que você acusou tem como provar onde estava quando o perfil foi criado. O perfil continua no ar. Releia o registro do Wi-Fi."
  }
 },
 {
  "id": "r6",
  "tipo": "rapido",
  "titulo": "Carga Desviada",
  "cenario": {
   "local": "Terminal Valongo, Porto de Santos, portão 4, na noite de quarta-feira",
   "horario_do_crime": "quarta-feira, às 22h17",
   "resumo": "Um caminhão com a placa FTR-6C41, igual à de um caminhão da Transportadora Rota Azul, retirou do terminal um contêiner de café especial pronto para exportação. Na quinta de manhã, o caminhão verdadeiro chegou para buscar o mesmo contêiner, e ele já não estava lá."
  },
  "abertura_chefe": "Sumiu um contêiner inteiro do Terminal Valongo. Saiu pela porta da frente, num caminhão com placa certa e senha certa. Três pessoas sabiam dessa retirada. Descubra quem entregou o caminho.",
  "suspeitos": [
   {
    "id": "severino",
    "nome": "Severino Paixão",
    "idade": 61,
    "papel": "Motorista da Rota Azul, dono do caminhão verdadeiro",
    "aparencia": "Bigode grisalho, boné desbotado, camisa xadrez de manga curta",
    "perfil": "Calmo e desconfiado. Está endividado com a reforma do caminhão."
   },
   {
    "id": "akemi",
    "nome": "Akemi Okamura",
    "idade": 29,
    "papel": "Conferente do portão 4, que liberou a saída",
    "aparencia": "Cabelo preto curto com franja reta, colete refletivo laranja, rádio no ombro",
    "perfil": "Rápida e direta. Segue o procedimento à risca e não aceita a culpa."
   },
   {
    "id": "adalberto",
    "nome": "Adalberto Freire",
    "idade": 47,
    "papel": "Despachante aduaneiro do exportador",
    "aparencia": "Cabelo grisalho penteado para trás, óculos de aro dourado, terno azul-marinho, pasta de couro",
    "perfil": "Simpático e falante. Cuida de toda a papelada do contêiner."
   }
  ],
  "interrogatorio": {
   "severino": [
    {
     "pergunta": "O caminhão é seu. Onde ele estava na quarta à noite?",
     "resposta": "No pátio da Rota Azul, em Cubatão, com a chave no meu bolso. Eu tava em casa vendo o jogo. Põe o rastreador pra provar, que eu não tenho o que esconder.",
     "libera_prova": "p3"
    },
    {
     "pergunta": "Quem sabia que você ia buscar esse contêiner?",
     "resposta": "Eu só recebo a placa e o horário. O PIN o despachante me passa por telefone na hora de sair, e na quarta ninguém me ligou. Eu nem sabia dessa retirada.",
     "libera_prova": "p4"
    }
   ],
   "akemi": [
    {
     "pergunta": "Como o caminhão passou pelo portão?",
     "resposta": "Placa certa, PIN certo, lacre certo. O sistema liberou e eu abri a cancela. Eu não vejo o PIN, só a luz verde. Tem foto de tudo que sai.",
     "libera_prova": "p5"
    },
    {
     "pergunta": "Onde você estava às 22h17?",
     "resposta": "Na guarita do portão 4, das 18h às 6h, sem sair do posto. Às 22h17 eu só abri a cancela pela luz verde do sistema, e a câmera do pátio mostra a saída."
    }
   ],
   "adalberto": [
    {
     "pergunta": "Quem recebeu o PIN da retirada?",
     "resposta": "Eu, como sempre. Repasso para a transportadora de manhã. Mas quarta à noite eu estava em São Paulo, num jantar com cliente. Nem cheguei perto do porto.",
     "registra_afirmacao": "A1"
    },
    {
     "pergunta": "Por que esse contêiner era tão importante?",
     "resposta": "Café especial, quase um milhão de reais. E já estava liberado pela Receita, pronto para embarcar na sexta. Um carregamento desses a gente cuida com muito carinho.",
     "libera_prova": "p6"
    }
   ]
  },
  "provas": [
   {
    "id": "p1",
    "nome": "Ficha do contêiner",
    "descricao": "Contêiner VLGU 482 113-7: 320 sacas de café especial, liberado pela Receita, embarque marcado para sexta, às 6h. Retirado na quarta, às 22h17, pela placa FTR-6C41.",
    "ilustracao_nova": "Ficha do terminal com os dados do contêiner e a hora da retirada",
    "disponivel": "inicio"
   },
   {
    "id": "p2",
    "nome": "Câmera do pátio",
    "descricao": "Às 22h17, o caminhão sai pelo portão 4. O motorista usa capuz e não olha para a câmera. A cancela abre pela luz verde, com a conferente Akemi dentro da guarita.",
    "ilustracao_nova": "Quadro da câmera do portão com o caminhão saindo",
    "disponivel": "inicio"
   },
   {
    "id": "p3",
    "nome": "Rastreador do caminhão verdadeiro",
    "descricao": "O caminhão FTR-6C41 da Rota Azul ficou parado no pátio de Cubatão das 19h de quarta às 5h40 de quinta.",
    "ilustracao_nova": "Mapa do rastreador com o caminhão parado em Cubatão",
    "disponivel": "apos_severino_q1"
   },
   {
    "id": "p4",
    "nome": "E-mail da ordem de retirada",
    "descricao": "O PIN 7720 foi enviado na quarta, às 16h03, para um único endereço: o do despachante Adalberto Freire.",
    "ilustracao_nova": "E-mail com o PIN e um único destinatário",
    "disponivel": "apos_severino_q2"
   },
   {
    "id": "p5",
    "nome": "Foto do portão 4",
    "descricao": "A foto da saída mostra o caminhão com a placa FTR-6C41 e o adesivo azul da Rota Azul na porta, idêntico ao do caminhão verdadeiro. Da guarita, não dava para perceber a clonagem.",
    "ilustracao_nova": "Foto do portão com o caminhão, a placa e o adesivo",
    "disponivel": "apos_akemi_q1"
   },
   {
    "id": "p6",
    "nome": "Registro da cancela do estacionamento",
    "descricao": "O carro do Adalberto, pela tag do pedágio, entrou no estacionamento do terminal às 21h58 e saiu às 22h40 na quarta.",
    "ilustracao_nova": "Lista da cancela com a linha da tag do Adalberto destacada",
    "disponivel": "apos_adalberto_q2"
   }
  ],
  "contradicao": {
   "suspeito": "adalberto",
   "afirmacao": "A1",
   "prova": "p6",
   "explicacao": "Adalberto disse que na quarta à noite estava em São Paulo, num jantar, mas a tag do carro dele entrou no estacionamento do terminal às 21h58 e só saiu às 22h40, na hora exata da retirada do contêiner."
  },
  "solucao": {
   "culpado": "adalberto",
   "motivo": "O café valia quase um milhão de reais e o contêiner, já liberado pela Receita, saía do porto sem ninguém abrir: bastava desviá-lo para revender a carga no Guarujá.",
   "como": "Recebeu o PIN às 16h03, passou a placa e o PIN para o motorista do caminhão clonado e esperou no estacionamento do terminal até o contêiner sair."
  },
  "dicas": [
   "Procure quem recebeu o PIN da retirada.",
   "Um caminhão pode ter a placa certa e não ser o caminhão verdadeiro. Veja onde o verdadeiro estava.",
   "Compare onde cada pessoa diz que estava às 22h17 com o que os registros mostram."
  ],
  "palpites_parceiro": [
   {
    "id": "pa",
    "quando": "apos_abrir_caderno",
    "aponta_para": "severino",
    "correto": false,
    "texto": {
     "marcos": "A placa é do caminhão dele e ele está devendo. Tem cheiro de desespero, igual panela esquecida no fogo tem cheiro de panela esquecida no fogo. É o Severino.",
     "beatriz": "Dono do caminhão, cheio de dívida? Faísca acesa! Eu apostaria no Severino."
    }
   },
   {
    "id": "pb",
    "quando": "apos_p6",
    "aponta_para": "adalberto",
    "correto": true,
    "texto": {
     "marcos": "Espera aí. O carro do Adalberto estava dentro do terminal na hora da retirada? Isso é coincidência demais. Meu faro diz que essa conta não fecha.",
     "beatriz": "A tag do carro do Adalberto estava no estacionamento às 22h17. Ele tem muito o que explicar."
    }
   }
  ],
  "final": {
   "acerto": "Adalberto foi preso no escritório, com a pasta cheia de ordens de retirada. As 320 sacas foram achadas num galpão do Guarujá, prontas para revenda. O motorista encapuzado do caminhão clonado ainda não foi identificado.",
   "erro": "A pessoa que você acusou tem como provar onde estava às 22h17. O contêiner continua sumido. Releia o e-mail do PIN e o registro da cancela."
  }
 }

];
