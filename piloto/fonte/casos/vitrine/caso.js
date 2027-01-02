/* A Última Vitrine, caso comum. Roteiro em roteiros/A_ULTIMA_VITRINE.md; ordem em A_ULTIMA_VITRINE.ordem.json. */
const CASO4=(()=>{
const pessoas={
armando:{n:'Armando Teixeira',p:'Dono da joalheria',id:61,cap:1,fig:{g:'m',pele:10,cab:'branco',pent:'entradas',idade:'maduro',oculos:'redondo',marca:'curativo',roupa:'sueter',cor:'auArmando',calca:'carvao',corpo:'forte',sobrancelha:'grossa',fundo:'#3a2a2e'},
 oi:'Armando Teixeira. Quarenta anos de balcão, detetive, e nunca tinham me encostado a mão. Pode perguntar, a cabeça dói, mas funciona.',boi:84,soi:'Encosta a mão no curativo.',nada:'Isso eu não reconheço, detetive.',
 q:[
 {id:'lembra',q:'O que o senhor lembra?',a:'Eu estava contando o caixa, como todo dia, às quinze para as sete. Eles vieram pelos fundos, me empurraram até o cofre e mandaram abrir. Sabiam direitinho a hora.',b:98,s:'A mão ainda treme um pouco.',h:'triste'},
 {id:'como',q:'Como eles eram?',a:'Touca, luva, roupa escura. Um tinha a voz rouca, de quem fuma. O outro não disse uma palavra. Só apontava.',b:92,s:'Olha para o chão, lembrando.'},
 {id:'chave',q:'A porta foi aberta com chave. Quem tem uma?',a:'Dos fundos? Só eu e minha filha. Não vá pensar bobagem, detetive.',b:96,s:'Olhou para a Lúcia antes de responder.',h:'receio',req:['z_porta']}],
 c:{camera:{a:'Espera. Essa andorinha... É do Davi. O Davi Moura, que foi meu aprendiz. Por isso ele não abriu a boca. Eu ia conhecer a voz.',b:124,s:'Tirou os óculos e chegou mais perto da imagem.',h:'surpreso'}}},
lucia:{n:'Lúcia Teixeira',p:'Filha do Armando, gerente',id:34,cap:1,fig:{g:'f',pele:11,cab:'castanho',pent:'longo',roupa:'blazer',cor:'auLucia',calca:'preto',brinco:'perola',batom:'#8f1f2b',fundo:'#2b2c44'},
 oi:'Lúcia Teixeira. Eu cuido das contas da loja. Fui eu que achei meu pai no chão. Pergunte logo, por favor.',boi:94,soi:'Aperta a alça da bolsa.',hoi:'triste',nada:'Não sei nada sobre isso.',
 q:[
 {id:'onde',q:'Onde você estava às 18h45?',a:'Na academia. Saí daqui às seis e quinze e fui direto pra lá.',b:117,s:'O coração acelerou nessa resposta.',req:['q_armando_lembra']},
 {id:'cameras',q:'Por que as câmeras não gravaram?',a:'O gravador fica na sala de segurança, ali nos fundos. Quem cuida é a Sentinela, uma empresa de alarmes. Era pra ter gravado tudo.',b:90,s:'Foi ela quem contratou a empresa. O pai nunca falou com o técnico. Atrás dela, a câmera do teto está ligada de novo.'},
 {id:'quintela',q:'Liguei para o Sérgio Quintela. Ele disse que você estava com ele.',a:'Está bem. Eu fui assinar a venda da loja, escondida do meu pai. Saí de lá quase sete e fiquei rodando de carro, sem coragem de contar. Enquanto isso, ele estava no chão.',b:108,s:'Desviou o olhar para a porta onde o pai está.',h:'desvio',req:['t_quintela','q_lucia_onde']},
 {id:'visita',q:'O que você lembrou?',a:'Faz três semanas, o Davi veio pedir emprego de volta. Naquela tarde, a chave dos fundos sumiu. No outro dia, estava em cima do balcão. Achei que fosse distração minha.',b:97,s:'Fala devagar, juntando as partes.',h:'receio',req:['t_lucia']}],
 c:{}},
wesley:{n:'Wesley Prates',p:'Técnico da Sentinela Segurança',id:38,cap:2,fig:{g:'m',pele:12,cab:'castanho',pent:'curto',barba:'rala',olhos:'cansado',sobrancelha:'grossa',roupa:'jaqueta',cor:'auWesley',calca:'preto',acess:'cracha',fundo:'#1f3a44'},
 oi:'Wesley Prates, da Sentinela. Eu instalei aquelas câmeras, detetive. Se elas pararam, também quero saber por quê.',boi:88,soi:'Pigarreia antes de falar.',nada:'Disso eu não sei nada, detetive.',
 q:[
 {id:'onde',q:'Onde você estava às 18h31, quando as câmeras caíram?',a:'Num chamado na Zona Sul, o 7781. Saí de lá quase sete horas.',b:116,s:'Respondeu rápido demais.',req:['z_gravador']},
 {id:'senha',q:'De quem é a senha tec_02?',a:'É a minha, mas o plantão inteiro usa. Senha de empresa é assim, detetive.',b:109,s:'Coçou a barba.',req:['z_gravador']},
 {id:'cancelou',q:'O cliente cancelou o chamado.',a:'Cancelou? Ninguém me avisou. Fiquei um tempão parado na porta dele.',b:119,s:'Uma gota de suor desce pela testa.',req:['t_cliente','q_wesley_onde']},
 {id:'fuma',q:'Você fuma?',a:'Fumo. De menta, desde os vinte. Mas isso não é crime, detetive.',b:103,s:'Guardou o maço no bolso.',req:['e_bituca']},
 {id:'van',q:'O que a sua van fazia no ferro-velho?',a:'Fui deixar um equipamento velho lá. Eu ganho pouco, detetive. Bico a gente não recusa.',b:122,s:'Enxugou o suor com a manga.',req:['e_portao']}],
 c:{}},
neusa:{n:'Neusa Alcântara',p:'Florista, vizinha da joalheria',id:58,cap:2,req:['t_neusa'],fig:{g:'f',pele:12,cab:'grisalho',pent:'ondulado',altura:'baixa',corpo:'gordo',oculos:'redondo',roupa:'avental',cor:'auNeusa',calca:'marrom',brinco:'argola',batom:'#b5475a',fundo:'#2f4a3a'},
 oi:'Neusa Alcântara. Vinte anos de calçada, detetive. Daqui eu vejo a rua inteira.',boi:80,soi:'Limpa a terra das mãos no avental.',nada:'Isso aí não é comigo, não.',
 q:[
 {id:'viu',q:'O que a senhora viu?',a:'Eu estava recolhendo os vasos. Dois homens de touca saíram correndo do beco e entraram num carro cinza. E a minha câmera pega aquele beco, viu?',b:93,s:'Aponta para a rua enquanto fala.',h:'surpreso'},
 {id:'cheiro',q:'Um deles tem a voz rouca, de quem fuma. A senhora sentiu cheiro de cigarro?',a:'Senti, ué. O de voz rouca acendeu um cigarro antes de entrar no carro. De menta. Cheguei a espirrar.',b:85,s:'Imita a tosse rouca do homem e franze o nariz.',h:'desconfiado',req:['e_bituca']},
 {id:'carro',q:'Para onde foi o carro?',a:'Pro lado do ferro-velho Horizonte. De farol apagado e cantando pneu. Coisa boa não era.',b:88,s:'Não tem dúvida nenhuma.',req:['z_camera']}],
 c:{}},
davi:{n:'Davi Moura',p:'Ex-aprendiz da Joalheria Aurora',id:29,cap:3,req:['e_ficha'],fig:{g:'m',pele:13,cab:'preto',pent:'degrade',barba:'curta',nariz:'adunco',sobrancelha:'franzida',corpo:'magro',altura:'alta',roupa:'moletom',cor:'auDavi',calca:'jeans',fundo:'#3a2a2a'},
 oi:'Davi Moura. Faz oito meses que eu não piso naquela oficina. Não sei por que me chamaram.',boi:101,soi:'Puxa a manga sobre o punho.',nada:'Nunca vi isso.',
 q:[
 {id:'onde',q:'Onde você estava às 18h45?',a:'Na pensão, vendo o jogo. Sozinho. Eu sei como isso soa.',b:106,s:'Olhou para as próprias mãos.',h:'desvio'},
 {id:'chave',q:'Você ainda tem chave da loja?',a:'Devolvi todas no dia em que ele me mandou embora. Não fiquei com nada.',b:121,s:'O coração acelerou.',req:['z_porta']},
 {id:'luva',q:'Esta luva é sua?',a:'Luva de relojoeiro é tudo igual. Pode ser de qualquer um da oficina.',b:112,s:'Não quis pegar a luva para olhar.',req:['e_luva']},
 {id:'lote',q:'O lote 14 está no seu nome.',a:'Eu guardo umas coisas lá. Ferramenta, roupa. Desde quando isso é crime?',b:127,s:'O coração disparou.',req:['e_portao']}],
 c:{}}
};
/* conversa do celular: [id, lado (d: quem carrega o aparelho, o: o outro), hora, texto] */
const MSGS=[['saiu','o','18h17','A filha saiu agora. Ele ficou sozinho.'],['rotina','d','18h18','Ele abre o cofre às quinze para as sete. Todo dia igual.'],['cam','o','18h31','Pronto. As câmeras estão apagadas.'],['chave','d','18h33','Me espera na porta do beco. A chave está comigo.'],['voz','d','18h40','Lá dentro, quem fala é você. Ele conhece a minha voz.'],['depois','o','18h41','E depois?'],['porque','d','18h42','Ferro-velho, no meu lote. Fecha às seis, não fica ninguém para ver a gente.'],['cinza','o','18h42','E o carro cinza?'],['van','d','18h43','Fica lá, no meio dos velhos. Ninguém repara. A gente sai na sua van.'],['vem','o','18h44','Tô na porta. Vem.']];
const provas={
cofre:{t:'Painel do cofre',tipo:'recibo',mexe:'puxa',boca:'maquina',acha:['Quarta e quinta, no mesmo minuto.','Hoje, 18h47.','Correta, na primeira tentativa.'],h:'<p class="c"><b>COFRE · ÚLTIMAS ABERTURAS</b></p><p>Quarta · 18h46<br>Quinta · <u>18h46</u></p><p>Sexta · <u>18h47</u></p><p>Senha: <u>correta</u> · Tentativas: 1</p>'},
porta:{t:'Fechadura dos fundos',tipo:'objeto',arte:'tetra',mexe:'lupa',acha:[[140,96,'Só marcas de uso dentro do encaixe. Por fora, nenhum risco.'],[140,166,'Está escrito TETRA. Só um chaveiro consegue copiar essa chave.']],txt:''},
oferta:{t:'Oferta de compra',tipo:'papel',mexe:'dobra',acha:['É para a Lúcia, não para o dono.','Só a metade do que a loja vale.','O pai não sabe da venda.','Um telefone. Dá para ligar.'],h:'<p class="c"><b>JOALHERIA QUINTELA</b></p><p>Aos cuidados de <u>Lúcia Teixeira</u></p>|<p>Compro a Joalheria Aurora pela <u>metade do valor</u>. Pago à vista.</p>|<p><u>Seu pai não precisa saber</u> antes da hora.</p>|<p class="c">Telefone <u>34-6050</u></p>'},
gravador:{t:'Registro do gravador',tipo:'recibo',mexe:'regua',risco:'caneta',acha:['Os homens entraram às 18h45.','Um código. De quem será?','A essa hora, a loja já estava vazia.'],h:'<p class="c"><b>GRAVADOR · SEXTA</b></p><p><u>18h31</u> · acesso de fora<br>Senha: <u>tec_02</u><br>Câmeras desligadas</p><p><u>19h06</u> · acesso de fora<br>Câmeras ligadas</p><p>Sem imagem: 35 minutos</p>'},
ordem:{t:'Ordem de serviço 7781',tipo:'recibo',mexe:'levanta',acha:['Sexta, 18h30, do outro lado da cidade.','W. Prates, da Sentinela.','Ninguém assinou.','O telefone do cliente. Dá para ligar.'],h:'<p class="c"><b>SENTINELA SEGURANÇA</b></p><p>Chamado 7781 · Zona Sul<br>Sexta, <u>18h30</u></p><p>Técnico: <u>W. Prates</u></p><p>Assinatura do cliente: <u>__________</u></p><p class="c">Cliente <u>34-1926</u></p>'},
escala:{t:'Escala de plantão',tipo:'recibo',mexe:'regua',acha:['Um nome por dia.','A regra vale para todos os técnicos.'],h:'<p class="c"><b>SENTINELA · PLANTÃO</b></p><p>Segunda · R. Lemos<br>Terça · J. Alves<br>Quarta · R. Lemos<br>Quinta · J. Alves<br><u>Sexta · W. Prates</u></p><p>Fora do plantão, a senha do técnico <u>fica bloqueada</u>.</p>'},
camera:{t:'Câmera da floricultura',tipo:'objeto',arte:'camflor',mexe:'video',quadro:t=>beco(t),de:0,ate:24,acha:[[4.8,7.4,'Dois homens de touca saem correndo do beco.'],[9.5,12,'Uma andorinha tatuada no punho.'],[15,19,'A luz do freio acende. A placa termina em 47.']],txt:''},
luva:{t:'Luva da lixeira',tipo:'objeto',arte:'luva',mexe:'lupa',acha:[[112,64,'Um óleo fino, do tipo usado em relógios.'],[158,128,'Um pó claro, de polimento.']],txt:''},
bituca:{t:'Bituca de cigarro',tipo:'objeto',arte:'bituca',mexe:'lupa',acha:[[92,120,'Uma faixa verde: cigarro de menta.'],[196,86,'A cinza ainda está seca e fresca. É de hoje.']],txt:''},
ficha:{t:'Ficha de Davi Moura',tipo:'papel',mexe:'solta',itens:[{x:50,y:30,w:44,h:128,g:5,tipo:'foto',a:[1,2],quem:'davi'},{x:3,y:22,w:62,h:62,g:-4,tipo:'cartao',a:[0],html:'ARQUIVO PÚBLICO'}],acha:['Quatro anos lá dentro.','Oito meses.','O Armando não contou essa parte.'],h:'<p class="c"><b>DAVI MOURA, 29 anos</b></p><p>Relojoeiro. <u>Aprendiz da Joalheria Aurora</u> por quatro anos.</p><p><u>Demitido há oito meses</u>, suspeito de sumir com uma pedra.</p><p><u>Nada foi provado.</u></p><p>Mora em uma pensão no Centro.</p>'},
portao:{t:'Registro do portão',tipo:'recibo',mexe:'limpa',suja:'graxa',acha:['Um nome conhecido.','O que essa van fazia aqui?','Você já viu esse número hoje.','19h08. De onde ele vinha?','O telefone do ferro-velho.'],h:'<p class="c"><b>FERRO-VELHO HORIZONTE</b></p><p>Lote 14 · <u>D. Moura</u></p><p>18h05 · entra <u>van da Sentinela</u><br>18h10 · sai carro cinza, <u>final 47</u><br><u>19h08</u> · entra carro cinza<br>19h12 · sai van da Sentinela</p><p class="c">Telefone <u>34-8300</u></p>'},
recibo:{t:'Recibo do chaveiro',tipo:'recibo',mexe:'amassa',acha:['Essa palavra já apareceu em outro lugar.','Três semanas antes do assalto.','A original? Então havia duas.'],h:'<p class="c"><b>CHAVEIRO RÁPIDO</b></p><p>1 cópia de chave <u>TETRA</u></p><p>Cliente: <u>D. Moura</u><br>Há três semanas</p><p>Pago em dinheiro</p>',verso:'<p>Escrito à mão:</p><p style="font-family:cav,cursive;font-size:24px">Deixar a original <u>no balcão</u> amanhã cedo.</p>'},
celular:{t:'Celular rachado',tipo:'papel',mexe:'tela',tela:()=>zapH(MSGS,{dono:'davi',outro:'wesley',prova:[p('cl/dm')||'voz',p('cl/om')||'van']}),msgs:MSGS,acha:[],h:MSGS.map(m=>m[3]).join(' ')}
};
const locais={
joalheria:{n:'Joalheria Aurora',d:'Vitrines vazias e o cofre ainda aberto. Na floricultura ao lado, a luz continua acesa.',cap:1,arte:'joalheria',p:[
 {id:'cof',x:312,y:285,n:'Painel do cofre',da:['cofre'],t:'O painel guarda a hora de cada abertura.'},
 {id:'por',x:92,y:372,n:'Porta dos fundos',pz:'porta',t:'Fechada, inteira, sem um pedaço de madeira no chão.'},
 {id:'gav',x:290,y:628,n:'Gaveta do balcão',da:['oferta'],t:'Uma carta dobrada, embaixo das notas fiscais.'},
 {id:'vit',x:112,y:556,n:'Vitrine do balcão',t:'Catorze marcas redondas no veludo. Aqui ficavam os relógios.'}]},
seguranca:{n:'Sala de segurança',d:'O gravador das câmeras, nos fundos da loja.',cap:2,arte:'seguranca',p:[
 {id:'gra',x:98,y:470,n:'Gravador',pz:'gravador',t:'A lista de acessos de hoje ainda está na tela.'},
 {id:'mes',x:284,y:520,n:'Mesa do técnico',da:['ordem'],t:'Uma prancheta da Sentinela. O técnico passou aqui de manhã, para uma revisão, e esqueceu as ordens do dia.'},
 {id:'tel',x:196,y:250,n:'Telas',t:'Quatro câmeras, todas funcionando agora.'}]},
beco:{n:'Beco dos fundos',d:'Entre a joalheria e a floricultura.',cap:3,arte:'beco',p:[
 {id:'cam',x:316,y:206,n:'Câmera da floricultura',pz:'camera',t:'Pequena e velha, mas aponta direto para o beco.'},
 {id:'lix',x:286,y:560,n:'Lixeira',da:['luva'],t:'No meio das flores murchas, uma luva fina.'},
 {id:'ser',x:92,y:600,n:'Porta de serviço',da:['bituca'],t:'Alguém esperou aqui, encostado na parede.'},
 {id:'vas',x:206,y:594,n:'Vasos da floricultura',t:'Dois vasos virados. Alguém passou correndo.'}]},
ferro:{n:'Ferro-velho Horizonte',d:'Dezenas de carros velhos, todos iguais no escuro. Um deles é cinza.',cap:4,arte:'ferro',p:[
 {id:'reg',x:66,y:330,n:'Registro do portão',da:['portao'],t:'O portão abre com senha e anota tudo sozinho.'},
 {id:'map',x:66,y:432,n:'Mapa do bairro',pz:'mapa',req:['e_portao'],t:'Um mapa do Centro, pregado na guarita.'},
 {id:'lu',x:160,y:548,n:'Porta-luvas do carro',da:['recibo'],req:['e_portao'],t:'Um papel dobrado, no fundo.'},
 {id:'ban',x:262,y:560,n:'Embaixo do banco',pz:'celular',req:['e_portao'],t:'Um celular simples, com a tela rachada.'},
 {id:'pil',x:312,y:300,n:'Carros empilhados',t:'Só ferrugem. Ninguém mexe aqui há anos.'}]}
};
const fones={
'34-6050':{n:'Sérgio Quintela',d:'Dono da Joalheria Quintela',p:'Senhor Quintela, é da polícia. A Lúcia Teixeira esteve aí hoje?',f:'t_quintela',cap:1,a:'Joalheria Quintela. A Lúcia? Esteve aqui, sim, das seis e vinte até quase sete. Veio assinar a venda. E eu queria comprar aquela loja, não roubar.'},
'34-1926':{n:'Cliente do chamado 7781',p:'É da polícia. O técnico da Sentinela foi aí hoje, às 18h30?',f:'t_cliente',cap:2,a:'O chamado da câmera? Eu cancelei, eram dez pras seis. Ela voltou a funcionar sozinha. Não veio técnico nenhum.'},
'34-8300':{n:'Dono do ferro-velho',d:'Ferro-velho Horizonte',p:'É da polícia. O senhor estava aí hoje à noite? E quem aluga o lote 14?',f:'t_otavio',cap:4,a:'Ferro-velho Horizonte. Fechei às seis e fui jantar. O lote 14? Aluguei pra um rapaz, faz um mês. Pagou adiantado, eu não perguntei nada.'}};
const arquivo={
armando:{n:'Armando Teixeira',t:'61 anos. Dono da Joalheria Aurora há quarenta anos. Nada contra ele.',cap:1,k:['armando','armando teixeira','teixeira']},
lucia:{n:'Lúcia Teixeira',t:'34 anos. Gerente da Joalheria Aurora. Filha de Armando. Nada contra ela.',cap:1,k:['lucia','lucia teixeira','teixeira']},
aurora:{n:'Joalheria Aurora',t:'Rua das Acácias, 214, Centro de Piracicaba. Tem uma porta para o beco dos fundos. Os relógios não tinham seguro.',cap:1,k:['aurora','joalheria aurora','joalheria']},
quintela:{n:'Sérgio Quintela',t:'55 anos. Dono da Joalheria Quintela, na rua de cima. Tentou comprar a Aurora três vezes. Nada contra ele.',cap:1,req:['e_oferta'],k:['quintela','sergio','sergio quintela','joalheria quintela','joalheria']},
sentinela:{n:'Sentinela Segurança',f:'e_escala',cap:2,k:['sentinela','sentinela seguranca','plantao']},
wesley:{n:'Wesley Prates',t:'38 anos. Técnico da Sentinela há seis anos. Tem duas contas atrasadas. Nada contra ele.',cap:2,k:['wesley','prates','wesley prates','w prates','w. prates']},
neusa:{n:'Neusa Alcântara',t:'58 anos. Dona da floricultura ao lado da joalheria. Já avisou a polícia de dois furtos na rua.',cap:2,req:['t_neusa'],k:['neusa','alcantara','neusa alcantara','floricultura']},
davi:{n:'Davi Moura',f:'e_ficha',cap:3,req:['c_armando_camera'],k:['davi','moura','davi moura','d moura','d. moura']},
horizonte:{n:'Ferro-velho Horizonte',t:'Compra e guarda carros velhos. Aluga lotes por mês. O portão fecha às 18h e, depois disso, só abre com a senha de quem alugou.',cap:3,req:['q_neusa_carro'],k:['horizonte','ferro-velho','ferro velho','ferro-velho horizonte','ferro velho horizonte','lote 14']}};
const caps=[null,
{n:'Sem arrombar',m:[
 ['q_armando_lembra','Comece por quem estava lá dentro.','Converse com o Armando.','Pergunte ao Armando o que ele lembra.'],
 ['q_armando_como','Eram dois homens. Como eles eram?','Volte a falar com o Armando.','Pergunte ao Armando como eles eram.'],
 ['e_cofre','O cofre guarda mais do que joias.','Procure na Joalheria.','Toque no painel do cofre.'],
 ['z_porta','Por onde eles entraram?','Na Joalheria, examine a porta dos fundos.','A fechadura é igual à terceira: aberta com chave.'],
 ['q_armando_chave','Se não arrombaram, tinham uma chave.','Pergunte ao dono da loja.','Pergunte ao Armando quem tem uma chave.'],
 ['e_oferta','Há um papel que não devia estar ali.','Procure no balcão da Joalheria.','Toque na gaveta do balcão.'],
 ['q_lucia_onde','A filha saiu cedo. Para onde?','Converse com a Lúcia.','Pergunte à Lúcia onde ela estava às 18h45.'],
 ['t_quintela','A oferta tem um telefone.','Ligue para quem fez a oferta.','No Telefone, disque 34-6050.'],
 ['q_lucia_quintela','Alguém disse outra coisa sobre a Lúcia.','Volte a falar com ela.','Conte à Lúcia o que o Quintela disse.'],
 ['q_lucia_cameras','A loja tem câmeras. E as imagens?','Pergunte para quem cuida da loja.','Pergunte à Lúcia por que as câmeras não gravaram.']]},
{n:'Trinta e cinco minutos',m:[
 ['z_gravador','Alguém desligou as câmeras.','Na Sala de segurança, abra o gravador.','O acesso estranho é o das 18h31, sem número de chamado. Foram 35 minutos.'],
 ['e_ordem','O técnico deixou um papel para trás.','Procure na mesa da Sala de segurança.','Toque na mesa do técnico.'],
 ['q_wesley_onde','Quem cuida das câmeras?','Converse com o Wesley.','Depois do gravador, pergunte ao Wesley onde ele estava às 18h31.'],
 ['t_cliente','A ordem de serviço tem um telefone.','Ligue para o cliente.','No Telefone, disque 34-1926.'],
 ['q_wesley_cancelou','O chamado não aconteceu.','Volte a falar com o Wesley.','Conte ao Wesley que o cliente cancelou.'],
 ['q_wesley_senha','O gravador mostrou uma senha.','Pergunte ao técnico.','Pergunte ao Wesley de quem é a senha tec_02.'],
 ['e_escala','O plantão inteiro usa a senha. Será?','Pesquise a empresa no Arquivo.','No Arquivo, pesquise “Sentinela”.'],
 ['q_neusa_viu','Alguém da rua pode ter visto.','Atenda o telefone e vá falar com quem ligou.','Pergunte à Neusa o que ela viu.']]},
{n:'O homem calado',m:[
 ['z_camera','A vizinha tem uma câmera.','No Beco, abra a câmera da floricultura.','Deixe a luz e o foco no meio da faixa verde. Ele tira a luva na lixeira, perto dos 10 segundos.'],
 ['e_luva','Quem foge joga coisas fora.','Procure no Beco.','Toque na lixeira.'],
 ['e_bituca','Alguém esperou perto da porta.','Procure no Beco.','Toque na porta de serviço.'],
 ['q_neusa_cheiro','Alguém pode ter sentido o cigarro.','Pergunte para quem estava na calçada.','Pergunte à Neusa se ela sentiu cheiro de cigarro.'],
 ['q_wesley_fuma','Quem fuma cigarro de menta?','Pergunte ao homem de voz rouca que você já conhece.','Pergunte ao Wesley se ele fuma.'],
 ['q_neusa_carro','O carro foi para algum lugar.','Volte a falar com a florista.','Pergunte à Neusa para onde foi o carro.'],
 ['c_armando_camera','De quem é essa tatuagem?','Mostre a câmera para quem conhece os funcionários.','Com o Armando, use “Mostrar uma prova” e escolha a câmera.'],
 ['e_ficha','Agora o homem calado tem nome.','Pesquise esse nome no Arquivo.','No Arquivo, pesquise “Davi Moura”.'],
 ['q_davi_onde','Onde ele estava?','Converse com o Davi.','Pergunte ao Davi onde ele estava às 18h45.'],
 ['q_davi_chave','Eles entraram com uma chave.','Pergunte para quem já trabalhou lá.','Pergunte ao Davi se ele ainda tem chave.'],
 ['q_davi_luva','A luva é de quem trabalha com relógios.','Pergunte ao relojoeiro.','Pergunte ao Davi sobre a luva.']]},
{n:'Lote 14',m:[
 ['e_portao','O carro entrou em algum lugar.','Procure na guarita do Ferro-velho.','Toque no registro do portão.'],
 ['z_mapa','Do beco até aqui, quanto tempo leva?','No Ferro-velho, abra o mapa do bairro.','O caminho de 16 minutos sobe um quarteirão e anda dois para a direita. Depois sobe, vai para a direita e sobe de novo.'],
 ['e_recibo','O carro guarda mais do que parece.','No Ferro-velho, procure dentro do carro.','Toque no porta-luvas.'],
 ['z_celular','Eles precisavam combinar tudo.','No Ferro-velho, procure embaixo do banco.','O aparelho é do Davi: “Ele conhece a minha voz”. Do outro lado está o Wesley: “A gente sai na sua van”.'],
 ['t_otavio','O registro tem um telefone.','Ligue para o ferro-velho.','No Telefone, disque 34-8300.'],
 ['q_lucia_visita','Alguém lembrou de uma visita.','Atenda o telefone e vá falar com quem ligou.','Pergunte à Lúcia o que ela lembrou.'],
 ['q_wesley_van','A van da Sentinela estava aqui.','Volte a falar com o Wesley.','Pergunte ao Wesley sobre a van.'],
 ['q_davi_lote','O lote tem dono.','Volte a falar com o Davi.','Pergunte ao Davi sobre o lote 14.']]}];
const resumo=[null,
 ['Dois homens de touca entraram pelos fundos da Joalheria Aurora e levaram <b>catorze relógios</b> e uma <b>bandeja de anéis</b>.','Nada foi arrombado e nenhuma câmera gravou.','Sua missão: descobrir <b>como eles entraram</b>.'],
 ['A porta dos fundos foi aberta com uma <b>chave</b>. Falta saber de quem.','Lúcia escondeu do pai a <b>venda da loja</b>.','Sua missão: descobrir <b>por que nenhuma câmera gravou</b>.'],
 ['As câmeras ficaram apagadas das <b>18h31</b> às <b>19h06</b>.','Neusa viu dois homens saindo do beco. Armando contou que um deles <b>não disse uma palavra</b>.','Sua missão: descobrir <b>quem é o homem calado</b>.'],
 ['Armando reconheceu a <b>andorinha</b> no punho: é igual à do Davi Moura, ex-aprendiz da loja.','O carro cinza foi para o <b>ferro-velho Horizonte</b>.','Sua missão: descobrir <b>por que eles foram para lá</b>.'],
 ['Você ouviu todo mundo e juntou as provas. Agora, diga <b>quem fez o quê</b>, <b>como</b> e <b>por quê</b>.']];
const cenas={};
const fim=[
{id:'quem',q:'Quem planejou o assalto?',o:[['lucia','Lúcia Teixeira'],['davi','Davi Moura'],['wesley','Wesley Prates'],['quintela','Sérgio Quintela']],r:'davi'},
{id:'cam',q:'Quem derrubou as câmeras?',o:[['lucia','Lúcia Teixeira'],['otavio','O dono do ferro-velho'],['davi','Davi Moura'],['wesley','Wesley Prates']],r:'wesley'},
{id:'como',q:'Como eles entraram?',o:[['forca','Arrombando a porta'],['copia','Com uma cópia da chave'],['dentro','Alguém abriu por dentro']],r:'copia'},
{id:'porque',q:'Por que planejar isso?',o:[['venda','Para forçar a venda da loja'],['seguro','Para receber o seguro'],['demissao','Para se vingar da demissão']],r:'demissao'}];
const crono=[['t_cliente','17h50','O cliente cancela o chamado do Wesley.'],['e_portao','18h05','A van da Sentinela entra no ferro-velho.'],['q_lucia_onde','18h15','Lúcia sai da loja.'],['t_quintela','18h20','Lúcia está na Joalheria Quintela, até quase 19h.'],['q_wesley_onde','18h30','Wesley diz que está em um chamado, na Zona Sul.','t_cliente'],['z_gravador','18h31','As câmeras são desligadas com a senha tec_02.'],['q_armando_lembra','18h45','Dois homens entram pelos fundos.'],['q_lucia_onde','18h45','Lúcia diz que está na academia.','t_quintela'],['q_davi_onde','18h45','Davi diz que está na pensão, vendo o jogo.','z_celular'],['e_cofre','18h47','O cofre é aberto.'],['z_camera','18h52','Os dois fogem pelo beco, em um carro cinza.'],['z_gravador','19h06','As câmeras voltam.'],['e_portao','19h08','O carro cinza entra no lote 14.'],['e_portao','19h12','A van da Sentinela sai do ferro-velho.']];
const solucao=['<b>A chave.</b> Três semanas antes, Davi pegou a chave dos fundos, fez uma cópia e deixou a original no balcão.','<b>As câmeras.</b> Às 18h31, Wesley desligou tudo com a própria senha. Naquela sexta, só ele estava de plantão.','<b>O homem calado.</b> Davi não falou durante o assalto porque Armando conhecia a voz dele. A do Wesley, não: só a Lúcia tratava com a Sentinela. A andorinha no punho o entregou.','<b>A fuga.</b> Davi alugou o lote 14 um mês antes, já pensando nisso. O ferro-velho fecha às 18h, não fica ninguém, e um carro cinza some no meio dos velhos. A van do Wesley esperava lá dentro. Uma van de serviço não chama atenção, e foi nela que eles saíram.','<b>O motivo.</b> Davi quis se vingar da demissão. Wesley entrou por dinheiro.'];
const dupla=['davi','wesley'];
const confronto=[
 ['Eu estava na Zona Sul, trabalhando.',['oferta','ordem','luva','recibo'],'ordem','Liguei para o cliente deste chamado. Ele cancelou às 17h50.','wesley'],
 ['Então foi outro técnico do plantão!',['cofre','ficha','escala','oferta'],'escala','Na sexta, o plantão era só seu.','wesley'],
 ['Eu devolvi as chaves. Não tinha como entrar.',['recibo','ordem','cofre','gravador'],'recibo','Você mandou fazer uma cópia há três semanas.','davi'],
 ['Vocês têm o quê? Um homem de touca?',['escala','oferta','gravador','camera'],'camera','Um homem com uma andorinha no punho.','davi'],
 ['Eu nem conheço esse rapaz direito!',['bituca','celular','ordem','luva'],'celular','Vocês combinaram tudo por aqui, minuto a minuto.','wesley']];
const ligacoes=[
 {de:'neusa',cap:2,req:['q_wesley_senha'],marca:'t_neusa',pergunta:'viu',expr:'receio',fala:'Detetive, aqui é a Neusa, da floricultura ao lado da joalheria. Eu vi uma coisa. Mas por telefone eu não conto, não.',ir:'Ir falar com a Neusa'},
 {de:'lucia',cap:4,req:['e_recibo'],marca:'t_lucia',pergunta:'visita',expr:'receio',fala:'Detetive, é a Lúcia. Lembrei de uma pessoa que esteve na loja. Posso falar com você aí?',ir:'Receber a Lúcia'}];
const der={e_porta:'z_porta',e_gravador:'z_gravador',e_camera:'z_camera',e_celular:'z_celular'};
const nec={};
const extra=['a_aurora','a_quintela','a_wesley','a_horizonte'];
return{num:4,fuga:1,tipo:'comum',dupla,confronto,nome:'A Última Vitrine',sub:'Um assalto sem porta arrombada e sem imagem.',arteCapa:'capav',tempo:'De 25 a 35 minutos',base:'Na delegacia',crTxt:'O que se sabe, ou o que disseram, sobre a noite de sexta.',pessoas,provas,locais,fones,arquivo,caps,resumo,cenas,fim,crono,solucao,der,nec,extra,ligacoes}})();
