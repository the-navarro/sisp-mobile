Object.assign(EVA,{
celvo:['phone',{m:['vó é o Kaique','faz o pix','te amo vó']}],
ligacao:['recorder'],
comprov:['receipt',{h:'COMPROVANTE',s:'Pagamento de boleto',l:[['Data','31/11'],['Valor','R$ 2.300'],['Status','PAGO']],r:2}],
agenda:['book',{c:'#7a3a4a',t1:'AGENDA',t2:'telefones da família',band:1}],
jogo:['monitor',{l:['AO VIVO · DOMINGO 9:00','PIRACICABANO x CAMPINAS','CAMISA 10: KAIQUE SOUZA','2º TEMPO · 10:41']}],
tigela:['mug'],
ordem:['receipt',{h:'CELL FIX',s:'Ordem de conserto',l:[['Cliente','Cris Belém'],['Entrada','sex 17h'],['Retirada','seg 10h']],r:2}],
caderno:['book',{c:'#c0527a',t1:'CLIENTES',t2:'Unhas da Cris',band:1}],
esmalte:['vial'],
chips:['paper',{h:'GAVETA DE CHIPS',tbl:[['SÉRIE','SITUAÇÃO'],['…4476','lacrado'],['…4477','ATIVADO'],['…4478','lacrado']],hl:2}],
notebook:['monitor',{l:['SÁB 22:10 RESTAURAR BACKUP','WHATSAPP · CRIS B.','ÁUDIO 7:42 · ROSÂNGELA','SÁB 22:31 CÓPIA OK']}],
campainha:['sensor'],
telas:['phone',{m:['tela','trincada','descarte']}],
celm:['phone',{m:['te pago 300','caiu','passei']}],
pix:['receipt',{h:'TRANSFERÊNCIA',s:'Pix enviado',l:[['Data','dom 10h50'],['Valor','R$ 4.500'],['Para','D. Assis ME']],r:2}],
mochila:['rag']});
/* cenários */
SCN['c7:casa']={b:SW('#3a2e2a')+SP.win(250,24,86,58,'day')+SP.frame(40,30,44,34,'#6a4a2a')+SP.frame(96,36,34,28,'#6a4a2a')+SFL('zfw')+SP.bench(24,128,150)+rc(28,112,142,18,'#7a4a5a')+rc(28,112,142,4,'#9a6a7a')+SP.table(200,150,92,'#5a3a22')+SP.plantb(310,160)+glw(180,110,80)+dust,h:{celvo:[236,140,.24],ligacao:[262,146,.22],comprov:[210,152,.2],agenda:[92,124,.22],jogo:[146,116,.24],tigela:[150,200,.22]}};
SCN['c7:salao']={b:SW('#3a2433')+SP.mirror(40,22,70,72)+SP.mirror(150,22,70,72)+SP.shelf(250,20,96,90,3,['#e0679a','#c0283a','#f2c14e','#9a6ad0','#3fc1b0'])+SFL('zft')+SP.chair(58,140)+SP.chair(168,140)+SP.table(100,160,70,'#e8e0d4')+glw(130,90,70)+dust,h:{ordem:[76,60,.22],caderno:[120,160,.22],esmalte:[290,70,.2]}};
SCN['c7:cellfix']={b:SW('#1d2630')+SP.shelf(18,20,120,80,3,['#2a2f38','#3a4250','#1f6a8a'])+SP.door(300,34,50,116,'#2a2f36')+SFL('zft')+SP.case(30,118,140,40)+SP.desk(190,124,110)+SP.lamp(270,90)+glw(240,110,70)+dust,h:{chips:[92,132,.24],notebook:[236,118,.26],campainha:[318,40,.2],telas:[60,98,.2]}};
SCN['c7:marcio']={b:SW('#2a2a30')+SP.win(220,26,80,56,'moon')+SFL('zfw')+rc(30,176,150,20,'#3a3a46')+rc(30,170,150,8,'#4a4a58')+rc(250,150,60,58,'#c0283a')+rc(256,156,48,6,'#e2645f')+glw(140,120,80)+dust,h:{celm:[96,170,.22],pix:[150,172,.2],mochila:[280,170,.24]}};
/* retratos */
PDX.lurdes={e:'down',n:'button',b:'arch',bt:.8,lp:1,mw:.95,sp:7.8,sk:'#e0bd9c',sh:'#bd9a7c',hc:'#dcdce0',hs:'bun',bg:['#3a2a34','#120c10'],deco:'shelf',out:'shawl',oc:'#7a5a6a',oc2:'#4a3a4a',ic:'#4a3626',age:78,g:'round',ex:['pearl','smile','bags'],ms:.4};
PDX.kaique={e:'round',n:'button',b:'straight',bt:1.1,lp:1,mw:1,sp:8,sk:'#a8754f',sh:'#8a5a3a',hc:'#1a1412',hs:'short',bg:['#1f3a2a','#0a140e'],deco:'posters',out:'tee',oc:'#2f8a4a',oc2:'#f2efe8',ic:'#2a1c12',age:20,g:'',ex:['smile'],ms:.2};
PDX.ro={e:'almond',n:'wide',b:'arch',bt:.9,lp:1.1,mw:1,sp:7.9,sk:'#d4a07c',sh:'#b2805e',hc:'#3a2216',hs:'wavy',bg:['#3a2a1f','#140e0a'],deco:'kitchen',out:'dress',oc:'#c0527a',oc2:'#f2efe8',ic:'#3a2a1c',age:52,g:'',ex:['earrg','lipstick:#b0304a','smile'],ms:.8};
PDX.cris={e:'almond',n:'pointed',b:'arch',bt:.85,lp:1.1,mw:.95,sp:7.8,sk:'#c99a76',sh:'#a87a56',hc:'#2a1a12',hs:'long',bg:['#3a2433','#140c12'],deco:'mirror',out:'apron',oc:'#e8789a',oc2:'#f2efe8',ic:'#3a2a1c',age:31,g:'',ex:['earr','lipstick:#c0283a','lash'],ms:.3};
PDX.danilo={e:'narrow',n:'pointed',b:'sharp',bt:1.3,lp:.8,mw:1,sp:8,sk:'#d4aa88',sh:'#ab8466',hc:'#2a1d14',hs:'short',bg:['#1d2630','#080c10'],deco:'lights',out:'tee',oc:'#23262e',oc2:'#1f6a8a',ic:'#2a1c12',age:34,g:'',ex:['stubble','lanyard'],ms:-.3};
PDX.marcio={e:'round',n:'wide',b:'straight',bt:1.1,lp:.9,mw:1,sp:8,sk:'#8a5a3a',sh:'#6a4228',hc:'#1a1412',hs:'cap',bg:['#2a2a30','#0c0c10'],deco:'',out:'tee',oc:'#c0283a',oc2:'#f2efe8',ic:'#2a1c12',age:19,g:'',ex:['capc:#23262e'],ms:-.4};
['lurdes','ro','cris'].forEach(i=>VFEM.add(i));
VICN.c7=['lurdes','Lurdes Souza','78 anos · Vítima do golpe'];
RECON.c7=[['c7:cellfix',['notebook'],'Sábado, 22h10','Com o celular da Cris na bancada para trocar a tela, Danilo copia o WhatsApp dela para o notebook. Ali está o áudio de sete minutos da Tia Rô, com a vida da família Souza.'],['c7:cellfix',['chips'],'Sábado à noite','Ele ativa um chip da gaveta, o de final 4477. Na quinta, já tinha alugado a conta do Márcio por trezentos reais.'],['c7:casa',['celvo','ligacao'],'Domingo, 9h12','Com o Kaique em campo, ao vivo, o "número novo" entra no grupo. Cita o Paçoca e a viagem. Liga da loja, com a campainha tocando ao fundo. A Dona Lurdes faz três Pix.'],['c7:marcio',['pix'],'Domingo, 10h50','O dinheiro cai na conta do Márcio e é repassado para a empresa de Danilo. Os outros treze chips esperavam as próximas famílias.']];
WP.c7='<svg class=pwl viewBox="0 0 390 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="a7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2a22"/><stop offset="1" stop-color="#070b09"/></linearGradient><radialGradient id="b7" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3ee08f" stop-opacity=".35"/><stop offset="1" stop-color="#3ee08f" stop-opacity="0"/></radialGradient></defs><rect width="390" height="780" fill="url(#a7)"/><circle cx="195" cy="260" r="170" fill="url(#b7)"/><rect x="140" y="160" width="110" height="200" rx="18" fill="#0b120f" stroke="#3ee08f" stroke-width="3" opacity=".9"/><rect x="152" y="180" width="86" height="40" rx="10" fill="#1f7a52"/><rect x="152" y="232" width="70" height="30" rx="10" fill="#22302b"/><rect x="152" y="274" width="86" height="30" rx="10" fill="#1f7a52"/><text x="195" y="205" text-anchor="middle" font-size="16" font-family="Arial" fill="#eaffef">R$ ???</text></svg>';
TH.c7=TH.c5;
Object.assign(AMBM,{'c7:casa':'hum','c7:salao':'hum','c7:cellfix':'hum','c7:marcio':'wind'});
