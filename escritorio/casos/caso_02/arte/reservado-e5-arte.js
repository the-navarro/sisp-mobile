/* A Noite do Farol Branco (e5, Arquivo Reservado, Santos): cenários, provas desenhadas (AR), mapa EVA,
   detalhes escondidos (SEC), livros para folhear, digitais (IXM), vídeos (IXV) e o áudio do rádio.
   Carrega depois de js/13-arte-provas-cenas.js (usa AR, EVA, SCN, shd) e de casos/reservado-interativo.js (SEC, IXM).
   Tudo desenhado por código: sem gerador de imagem, sem moldura de celular, sem texto fotográfico, sem ano real.
   Provas: as da ficha (escritorio/casos/caso_02/ficha.md). Nenhum texto mostra uma informação revelada depois. */
(function(){
const F='font-family="Arial,Helvetica,sans-serif"';
const T=(x,y,s,t,f,o)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f||'#2b2418'}" ${F} ${o||''}>${t}</text>`;
const RC=(x,y,w,h,f,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o||''} />`;
const PA=(d,f,o)=>`<path d="${d}" fill="${f||'none'}" ${o||''} />`;
const LZ=(x,y,r,c,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#ffe9b0'}" opacity="${o||.12}" />`;
const PISO=(c1,c2,y)=>RC(0,y,360,230-y,c1)+Array.from({length:9},(_,i)=>`<path d="M${i*45} ${y}L${i*45-40} 230" stroke="${c2}" />`).join('');
const lp=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u));
const sg=(u,a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)));
const p2=n=>String(n).padStart(2,'0');
const HUD=(lab,ts,t)=>`<rect width="240" height="180" fill="#4be08a" opacity=".06" />${Array.from({length:22},(_,i)=>`<rect y="${i*8}" width="240" height=".6" fill="#000" opacity=".28" />`).join('')}${T(8,14,7,lab,'#7dffb0')}${T(232,172,7,ts,'#7dffb0','text-anchor="end"')}${Math.floor(t*22)%2?'<circle cx="226" cy="10" r="3" fill="#e84a4a" />':''}`;
const PE=(x,y,s,c,sent)=>sent?`<circle cx="${x}" cy="${y-13*s}" r="${4*s}" fill="${c}" /><path d="M${x-6*s} ${y} q0-${7*s} ${6*s}-${7*s} t${6*s} ${7*s}z" fill="${c}" />`:`<circle cx="${x}" cy="${y-18*s}" r="${4.4*s}" fill="${c}" /><rect x="${x-5*s}" y="${y-13*s}" width="${10*s}" height="${13*s}" rx="${4*s}" fill="${c}" />`;

/* ---------- provas desenhadas (240 x 180) ---------- */
AR.e5radio=()=>`${shd(120,166,46,7)}<g transform="rotate(-8 120 90)">${RC(146,12,4,40,'#1b1e24','rx="2"')}${RC(86,44,68,112,'#2a2f38','rx="10" stroke="#59616e" stroke-width="2"')}${RC(96,54,48,26,'#0e1a14','rx="3"')}${PA('M100 70 q5 -8 10 0 t10 0 t10 0 t10 0 t10 0','none','stroke="#7dffb0" stroke-width="1.4"')}${T(120,68,5.2,'CAP 16','#7dffb0','text-anchor="middle"')}${RC(100,94,40,1.6,'#0b0d10')}${RC(100,100,40,1.6,'#0b0d10')}${RC(100,106,40,1.6,'#0b0d10')}${RC(100,112,40,1.6,'#0b0d10')}${RC(112,128,16,12,'#c0392b','rx="3"')}${T(120,148,6,'PTT','#2b2418','text-anchor="middle"')}${T(120,156,5,'FAROL BRANCO','#8a929c','text-anchor="middle"')}</g>`;

AR.e5lama=()=>`${shd(120,168,84,7)}${RC(8,118,224,22,'#6a6e78','rx="2"')}${RC(8,140,224,12,'#3a3e46')}${RC(8,152,224,8,'#2a2c30')}${PA('M8 118 L232 118','none','stroke="#8a8e98" stroke-width="1"')}<ellipse cx="60" cy="128" rx="11" ry="6" fill="#b8a57a" /><ellipse cx="58" cy="122" rx="4" ry="2.2" fill="#b8a57a" /><ellipse cx="100" cy="129" rx="11" ry="6" fill="#b8a57a" /><ellipse cx="98" cy="123" rx="4" ry="2.2" fill="#b8a57a" /><ellipse cx="140" cy="131" rx="11" ry="6" fill="#b8a57a" /><ellipse cx="138" cy="125" rx="4" ry="2.2" fill="#b8a57a" />${RC(70,124,2,2,'#fff')}${RC(112,134,2,2,'#fff')}${RC(152,122,2,2,'#fff')}${RC(88,126,2,2,'#fff')}${PA('M30 128 q8 -4 14 0 t14 0 t14 0','none','stroke="#4a8a5a" stroke-width="1.6"')}${PA('M120 118 L178 150','none','stroke="#0a0a0a" stroke-width="3" opacity=".8"')}${PA('M160 122 q6 10 4 22','none','stroke="#2c5a9a" stroke-width="2"')}${T(150,112,6,'sal','#e8e4da')}`;

AR.e5guincho=()=>`${shd(120,168,58,7)}${RC(120,8,3,44,'#59616e')}${RC(108,46,24,8,'#3a4048','rx="3"')}${RC(70,58,100,96,'#3a4048','stroke="#8a929c" stroke-width="3"')}${Array.from({length:5},(_,i)=>RC(80+i*20,62,2,88,'#59616e')).join('')}${Array.from({length:4},(_,i)=>RC(74,72+i*20,92,2,'#59616e')).join('')}<ellipse cx="108" cy="96" rx="14" ry="10" fill="#7a3030" opacity=".65" /><ellipse cx="140" cy="122" rx="10" ry="7" fill="#7a3030" opacity=".55" />${PA('M86 80 q22 12 50 4','none','stroke="#0a0a0a" stroke-width="4" opacity=".85"')}${PA('M124 60 q10 22 -2 46','none','stroke="#2c5a9a" stroke-width="2.4"')}${PA('M96 138 q18 6 36 0','none','stroke="#2c5a9a" stroke-width="2"')}${T(120,170,6,'cesto de serviço','#8a929c','text-anchor="middle"')}`;

AR.e5base=()=>`${shd(120,168,70,7)}${RC(46,112,148,48,'#3a3f47','rx="4"')}${RC(40,96,160,18,'#59616e','rx="4"')}${RC(92,110,56,30,'#1b1e24','rx="3" stroke="#8a929c" stroke-width="2"')}${PA('M92 110 L62 96 L62 124 L92 140Z','#2a2f38','stroke="#59616e" stroke-width="1.5"')}${RC(106,118,22,16,'#efe6c8','transform="rotate(-6 117 126)"')}${T(110,129,4.4,'pág.','#8a7a5a','transform="rotate(-6 117 126)"')}${PA('M132 126 h22','none','stroke="#9aa4b3" stroke-width="3"')}<circle cx="132" cy="126" r="4" fill="none" stroke="#9aa4b3" stroke-width="2" />${T(120,176,6,'base da lanterna','#8a929c','text-anchor="middle"')}`;

AR.e5caixa=()=>`${shd(120,166,80,7)}${RC(44,44,152,104,'#5a6270','rx="8" stroke="#2a2f38" stroke-width="3"')}${RC(52,52,136,88,'#3a4048','rx="5"')}${RC(60,62,120,16,'#1b1e24','rx="3"')}${T(66,74,7,'FEIXE','#e8dcb4')}${LZ(92,110,20,'#2e8a4a',.25)}<circle cx="92" cy="110" r="16" fill="#2e8a4a" stroke="#0b0d10" stroke-width="2" />${T(92,140,8,'LIGA','#e8dcb4','text-anchor="middle"')}<circle cx="150" cy="110" r="16" fill="#a8322a" stroke="#0b0d10" stroke-width="2" /><ellipse cx="150" cy="112" rx="19" ry="13" fill="#e87a1a" opacity=".35" />${RC(142,118,8,3,'#0b0d10','opacity=".5"')}${T(150,140,8,'DESLIGA','#e8dcb4','text-anchor="middle"')}`;

AR.e5chave=()=>`${shd(120,166,84,7)}${RC(18,26,204,128,'#2a2f38','rx="6"')}${PA('M52 58 h96 a10 10 0 0 1 0 20 h-96 z','none','stroke="#8a929c" stroke-width="1.6" stroke-dasharray="4 3"')}${PA('M52 110 h130','none','stroke="#8a929c" stroke-width="1.6" stroke-dasharray="4 3"')}${RC(34,80,20,20,'#9aa4b3','rx="4"')}${RC(30,70,30,8,'#9aa4b3','rx="2"')}${RC(54,84,130,12,'#9aa4b3','rx="6"')}${RC(44,76,28,28,'#9aa4b3','rx="6" transform="rotate(-18 58 90)"')}${RC(44,80,14,16,'#2a2f38','rx="3"')}${RC(176,80,10,12,'#7a7f8a','rx="3"')}<ellipse cx="184" cy="86" rx="7" ry="5" fill="#4a1212" opacity=".7" />${T(120,162,7,'painel de ferramentas','#8a929c','text-anchor="middle"')}`;

AR.e5luvas=()=>`${shd(120,168,56,7)}<path d="M84 118 L156 118 L146 164 L94 164 Z" fill="#3a4a5a" stroke="#1b2430" stroke-width="2" />${PA('M86 118 Q120 110 154 118','none','stroke="#5a6a7a" stroke-width="2"')}${RC(74,70,20,46,'#e8741a','rx="8"')}${RC(70,58,28,14,'#c9601a','rx="5"')}${PA('M104 96 q-4 14 2 22','none','stroke="#e8741a" stroke-width="0"')}${RC(128,70,20,46,'#e8741a','rx="8"')}${RC(124,58,28,14,'#c9601a','rx="5"')}${PA('M96 106 q8 10 0 18','none','stroke="#0a0a0a" stroke-width="3" opacity=".7"')}${PA('M136 100 q8 10 0 18','none','stroke="#c8c2b4" stroke-width="1.4" opacity=".7"')}${PA('M140 92 h4','none','stroke="#2c5a9a" stroke-width="2"')}${T(120,176,6,'balde de água','#8a929c','text-anchor="middle"')}`;

AR.e5caixas=()=>`${shd(120,168,82,7)}${RC(40,112,66,40,'#b8864a','rx="2"')}${RC(112,112,66,40,'#a8763a','rx="2"')}${RC(40,78,66,32,'#a8763a','rx="2"')}${RC(54,122,38,16,'#f4efe6','rx="2"')}${T(57,130,5,'BEBIDA P/ FESTA','#2b2418')}${RC(118,122,30,14,'#f4efe6','rx="2"')}${RC(74,86,38,10,'#f4efe6','rx="2"')}${RC(124,46,70,58,'#f3ecd8','transform="rotate(4 159 75)" stroke="#b6a374"')}${T(132,60,7,'GUIA','#2b2418','transform="rotate(4 159 75)"')}${T(132,72,6,'rubr. G.M.','#2b2418','transform="rotate(4 159 75)"')}${T(132,84,6,'lancha cód. TR-07','#2b2418','transform="rotate(4 159 75)"')}${T(132,96,6,'10 caixas','#2b2418','transform="rotate(4 159 75)"')}`;

AR.e5porta=()=>`${shd(120,168,96,7)}${RC(0,156,240,24,'#2a2a2e')}${RC(48,22,144,134,'#3a4048','rx="3" stroke="#59616e" stroke-width="3"')}${Array.from({length:8},(_,i)=>RC(58+i*16,28,5,122,'#2a2f38')).join('')}${PA('M48 64 H192','none','stroke="#2c6a8a" stroke-width="2" stroke-dasharray="5 3"')}${T(150,60,6,"0,90 m",'#8ac8e0')}${PA('M156 118 v-8 a6 6 0 0 1 12 0 v4','none','stroke="#c0c4cc" stroke-width="3"')}${RC(150,118,18,14,'#c0c4cc','rx="2"')}${PA('M112 158 L192 178','none','stroke="#0b0d10" stroke-width="3" opacity=".7"')}${PA('M118 164 L198 184','none','stroke="#0b0d10" stroke-width="3" opacity=".7"')}${T(120,30,6,'porta do túnel','#8a929c','text-anchor="middle"')}`;

AR.e5nicho=()=>`${shd(120,168,60,6)}${PA('M60 160 V76 Q120 14 180 76 V160 Z','#1b1a18','stroke="#3a3530" stroke-width="5"')}${PA('M72 150 V78 Q120 28 168 78 V150 Z','#0c0b0a')}${RC(96,100,48,36,'#2a1f1a','rx="2"')}${RC(96,100,48,6,'#4a2a1a')}${RC(94,98,52,40,'#ffffff','opacity=".08" rx="3"')}${T(104,124,6,'CONTAS','#e8dcb4')}${T(120,150,6,'nicho do túnel','#8a929c','text-anchor="middle"')}`;

AR.e5cam=()=>`<rect width="240" height="180" fill="#0b110e" /><rect y="112" width="240" height="68" fill="#132a3a" />${Array.from({length:6},(_,i)=>PA(`M0 ${124+i*9} q15 -4 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0`,'none','stroke="#2c4e62" stroke-width="1"')).join('')}<rect x="130" y="96" width="110" height="10" fill="#3a2e22" />${Array.from({length:5},(_,i)=>`<rect x="${136+i*22}" y="106" width="3" height="18" fill="#2a2016" />`).join('')}<rect x="176" y="40" width="4" height="60" fill="#2a323a" /><circle cx="178" cy="38" r="8" fill="#ffe0a0" opacity=".6" /><g transform="translate(88 118)"><path d="M-26 0 L26 0 L20 8 L-20 8Z" fill="#e8e4da" /><rect x="-10" y="-10" width="18" height="10" fill="#d8d4ca" /><circle cx="-2" cy="-14" r="3" fill="#06080a" /></g>${PE(204,94,2.2,'#06080a',true)}${T(8,14,7,'CÂMERA DA MARINA · PÍER','#7dffb0')}${T(232,172,8,'22:04','#7dffb0','text-anchor="end"')}<circle cx="226" cy="10" r="3" fill="#e84a4a" />`;

AR.e5brinde=()=>`<rect width="240" height="180" fill="#120f0b" /><rect x="60" y="30" width="120" height="62" fill="#ffe0a0" opacity=".55" /><rect x="60" y="30" width="120" height="62" fill="none" stroke="#3a2e22" stroke-width="3" /><path d="M120 30 V92 M60 61 H180" stroke="#3a2e22" stroke-width="2" />${RC(0,102,240,78,'#1c1610')}${Array.from({length:8},(_,i)=>`<g transform="translate(${18+i*28} 150)">${PE(0,0,1.1,'#06060a',false)}<rect x="-14" y="-40" width="2" height="0" fill="none" /></g>`).join('')}${RC(88,108,64,10,'#4a3a22')}${T(8,14,7,'CÂMERA DO BRINDE · SALÃO','#7dffb0')}${T(232,172,8,'23:58','#7dffb0','text-anchor="end"')}<circle cx="226" cy="10" r="3" fill="#e84a4a" />`;

AR.e5laudo=()=>AR.paper({h:'LAUDO · CORPO',t:['Corpo: Capitão Otacílio Vasques','Causa: golpe na nuca, com objeto','metálico, pesado e cilíndrico.','Morte: entre 22h00 e 23h30.','Não à meia-noite.','Rigidez e temperatura confirmam.','Barra da calça e botas: lama de','baixa-mar, com sal, já seca.']});

AR.e5planta=()=>`<rect width="360" height="230" fill="#0c1218" />${T(12,18,9,'FAROL BRANCO · PLANTA SIMPLIFICADA','#e8dcb4')}${RC(20,30,140,70,'#1d2636','stroke="#5a6a80" stroke-width="1.5"')}${T(30,52,9,'SALÃO','#e8dcb4')}${RC(170,30,50,70,'#1d2636','stroke="#5a6a80" stroke-width="1.5"')}${T(176,52,8,'ESCADA','#e8dcb4')}<circle cx="262" cy="66" r="30" fill="#1d2636" stroke="#5a6a80" stroke-width="1.5" />${T(236,70,8,'LANTERNA','#e8dcb4')}${RC(20,120,110,50,'#1d2636','stroke="#5a6a80" stroke-width="1.5"')}${T(28,146,8,'CASA DE MÁQUINAS','#e8dcb4')}${RC(140,120,80,50,'#1d2636','stroke="#5a6a80" stroke-width="1.5"')}${T(152,146,9,'ADEGA','#e8dcb4')}${PA('M220 145 L300 175 L340 190','none','stroke="#eaa73c" stroke-width="2.5" stroke-dasharray="6 4"')}${T(246,198,7,'TÚNEL · boca no cais velho','#eaa73c')}${T(12,214,7,'Túnel passa só com a maré em 0,30 m ou menos.','#8a929c')}`;

/* ---------- livros redesenhados: cada um com silhueta, cor, tamanho e material próprios (o conteúdo é o IXM pg) ---------- */
AR.e5diario=()=>`${shd(120,166,62,7)}<g transform="rotate(-2 120 90)">${RC(62,10,116,156,'#4a2a18','rx="5"')}${RC(62,10,18,156,'#2a1408','rx="4"')}${RC(70,20,92,3,'#6a4a2a')}${RC(70,146,92,3,'#6a4a2a')}${RC(146,44,9,92,'#b8c0c8','rx="2"')}${RC(142,78,17,20,'#c9ced6','rx="3" stroke="#6a7078" stroke-width="1"')}${RC(144,84,13,3,'#59616e')}<circle cx="110" cy="76" r="6" fill="none" stroke="#c9a44a" stroke-width="2.2" />${PA('M110 82 V132','none','stroke="#c9a44a" stroke-width="3"')}${PA('M96 96 H124','none','stroke="#c9a44a" stroke-width="3"')}${PA('M96 120 Q110 140 124 120','none','stroke="#c9a44a" stroke-width="3"')}${PA('M96 120 V116','none','stroke="#c9a44a" stroke-width="3"')}${PA('M124 120 V116','none','stroke="#c9a44a" stroke-width="3"')}${RC(70,52,70,1.4,'#8a5a30','opacity=".6"')}</g>`;

AR.e5tabua=()=>`${shd(120,166,92,7)}<g transform="rotate(-6 120 90)">${RC(18,40,206,114,'#8a5f3a','rx="4"')}${RC(18,40,206,6,'#6a4a2a')}${RC(106,33,28,11,'#9aa4b3','rx="3"')}${RC(28,52,170,92,'#1f3a5a','rx="2"')}${PA('M28 96 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0','none','stroke="#7fb8e0" stroke-width="3"')}${PA('M28 112 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0','none','stroke="#4f8ab8" stroke-width="2"')}${RC(28,60,170,2,'#e8e4da')}${RC(204,46,13,104,'#e8c22a','rx="1"')}${Array.from({length:12},(_,i)=>RC(204,50+i*8,6,1.2,'#2b2418')).join('')}</g>`;

AR.e5chapelaria=()=>`${shd(120,164,80,6)}<g transform="rotate(-3 120 90)">${[0,1,2,3].map(i=>RC(60+i*2,38+i*3,112,104,'#f2b6c4','rx="1"')).join('')}${RC(60,38,112,104,'#f5c4d0','rx="1"')}${PA('M152 40 V140','none','stroke="#c8788a" stroke-width="1.6" stroke-dasharray="4 3"')}${RC(154,40,18,100,'#e8a2b4','opacity=".7"')}${Array.from({length:10},(_,j)=>`<circle cx="64" cy="${46+j*10}" r="1.6" fill="#ffffff" />`).join('')}${Array.from({length:8},(_,j)=>`<circle cx="170" cy="${48+j*12}" r="1.3" fill="#ffffff" />`).join('')}${Array.from({length:6},(_,j)=>RC(78,60+j*12,58,1.2,'#c8788a','opacity=".7"')).join('')}</g>`;

AR.e5chaveiro=()=>`${shd(120,166,96,7)}${RC(14,20,150,130,'#4a321c','rx="4"')}${RC(20,26,138,118,'#8f6b40','rx="3"')}${Array.from({length:6},(_,i)=>{const x=36+(i%3)*46,y=50+Math.floor(i/3)*58;return `${T(x-3,y-10,8,String(i+1),'#f2e6c8','font-weight="700"')}<circle cx="${x}" cy="${y}" r="3.8" fill="#c9ced6" stroke="#59616e" stroke-width="1" />${RC(x-1,y+4,2,24,'#c9a44a')}<circle cx="${x}" cy="${y+31}" r="5" fill="none" stroke="#c9a44a" stroke-width="2.2" />`;}).join('')}${RC(172,46,58,100,'#f4f1ea','rx="3" stroke="#b6a374"')}${Array.from({length:7},(_,k)=>`<circle cx="174" cy="${52+k*13}" r="3" fill="none" stroke="#59616e" stroke-width="2" />`).join('')}${Array.from({length:6},(_,k)=>RC(182,70+k*12,40,1,'#b6a374')).join('')}</g>`;

AR.e5gerador=()=>`${shd(120,166,64,7)}<g transform="rotate(4 120 90)">${RC(70,12,100,150,'#e8c22a','rx="6" stroke="#b8961a" stroke-width="2"')}${Array.from({length:9},(_,k)=>`<circle cx="72" cy="${24+k*15}" r="2.8" fill="#f4f1ea" stroke="#5a4a1a" stroke-width="1.2" />`).join('')}${RC(96,40,56,24,'#f4f1ea','rx="2"')}${RC(102,48,44,2,'#8a7a4a')}${RC(102,54,30,2,'#8a7a4a')}<ellipse cx="112" cy="104" rx="16" ry="10" fill="#2a2414" opacity=".55" /><ellipse cx="146" cy="128" rx="11" ry="8" fill="#2a2414" opacity=".5" /><ellipse cx="100" cy="134" rx="7" ry="4" fill="#1a1608" opacity=".6" />${PA('M30 24 L80 66','none','stroke="#f0c020" stroke-width="7"')}${PA('M80 66 L90 80 L83 84 L74 70 Z','#e8d6a0')}${RC(28,18,8,10,'#c0392b','rx="2"')}</g>`;

AR.e5diarioi=()=>`${shd(120,166,42,6)}<g transform="rotate(-6 120 92)">${RC(88,36,66,100,'#6a1e2e','rx="3"')}${PA('M154 136 L154 122 L140 136 Z','#a06a72')}${RC(132,36,6,100,'#2a2a30')}<circle cx="135" cy="80" r="3" fill="#c9ced6" />${RC(96,54,24,28,'#e8e4da','rx="1"')}${RC(99,57,18,18,'#8aa0b0')}${RC(96,98,24,24,'#e8e4da','rx="1"')}${RC(99,101,18,16,'#b0a080')}${RC(92,40,4,90,'#4a1420','opacity=".5"')}</g>`;

/* ---------- mapa EVA ---------- */
Object.assign(EVA,{
 tabua:['e5tabua'],
 chapelaria:['e5chapelaria'],
 lama:['e5lama'],
 chaveiro:['e5chaveiro'],
 guincho:['e5guincho'],
 corpo:['e5laudo'],
 diario:['e5diario'],
 base:['e5base'],
 radio:['e5radio'],
 caixa:['e5caixa'],
 gerador:['e5gerador'],
 chave:['e5chave'],
 luvas:['e5luvas'],
 caixas:['e5caixas'],
 porta:['e5porta'],
 nicho:['e5nicho'],
 camera:['e5cam'],
 videobrinde:['e5brinde'],
 portao:['paper',{h:'PORTÃO DO PORTO',tbl:[['HORA','EVENTO','VISTO'],['22h12','saída','vigia 2'],['22h25','a bordo','assinou'],['22h45','a bordo','assinou'],['23h20','a bordo','assinou']]}],
 cofre:['paper',{h:'COFRE · ADMINISTRAÇÃO',tbl:[['HORA','AÇÃO','CÓDIGO'],['22h12','abertura','G.M.'],['22h58','fechamento','G.M.']]}],
 diarioi:['e5diarioi'],
 extrato:['paper',{h:'EXTRATO DE CHAMADAS',tbl:[['HORA','CONTATO','DURAÇÃO'],['22h14','Lúcia (filha)','41 min']]}]
});

/* ---------- detalhes escondidos (ampliação; coordenadas no quadro 240 x 180) ---------- */
const SE5={
 lama:{x:100,y:129,t:'Lama de areia clara, com cristais de sal e um fio de alga nos degraus. Só aparece na escada de serviço, subindo. Entre as marcas, um risco de graxa preta e um fio de lona azul. Veio do túnel.'},
 base:{x:118,y:122,t:'Bilhete a lápis, dobrado: "Quarta, achei a porta do túnel aberta até o cais. No fim, um caderno de contas de gente grande. Não mexi, é prova. Sexta falei com a Superintendência. Sábado, na baixa-mar, desço para lacrar a porta. Se eu não voltar, procurem o caderno." Junto, uma chave de ferro.'},
 porta:{x:118,y:158,t:'Marca d\'água a 0,90 m na parede: a maré alta enche o túnel. O cadeado é novo e está aberto. No chão de pedra, dois sulcos paralelos de calcanhares arrastados da porta até o pé do poço do guincho.'},
 chave:{x:182,y:90,t:'A chave foi lavada com solvente, mas na rosca do cabo sobra uma mancha escura. Vai para a perícia.'},
 nicho:{x:120,y:118,t:'Um caderno de capa preta, embrulhado em plástico. Dentro, contas de gente grande: em todas as linhas, o mesmo nome de pagamento: R.V.'}
};

/* ---------- livros para folhear (IXM pg) ---------- */
const IXM5={
 tabua:{pg:[
  {h:'TÁBUA DE MARÉS · PORTO DE SANTOS',t:['Sábado','Preamar 16h15 · 1,30 m','Baixa-mar 22h30 · 0,20 m','Preamar dom. 04h40 · 1,40 m','Baixa-mar dom. 10h55 · 0,25 m']},
  {h:'ALTURA HORA A HORA · SÁBADO',t:['18h00 · 1,10','19h00 · 0,85','20h00 · 0,58','21h00 · 0,35','21h15 · 0,30 · passa','21h30 · 0,27 · passa','22h00 · 0,22 · passa','22h30 · 0,20 · passa','23h00 · 0,22 · passa','23h30 · 0,27 · passa','23h45 · 0,30 · passa','00h00 · 0,35','00h30 · 0,46','01h00 · 0,58','02h00 · 0,85'],hl:1},
  {h:'REGRA DO TÚNEL',t:['(anotação a lápis do faroleiro anterior)','O piso fica a 0,30 m.','Acima disso a água cobre e sobe até o joelho.','Só se passa abaixo de 0,30.']},
  {h:'A SEMANA',t:['Baixas-mares desta semana:','Qua 07h35 · Qui 08h25','Sex 09h15 · Sáb 10h05 e 22h30','Dom 10h55','Janela de domingo: 09h40 às 12h10']}
 ]},
 chapelaria:{pg:[
  {h:'CHAPELARIA · LIVRO DE RETIRADAS',t:['Anote nome, hora e o que foi entregue.','Na devolução, anote a hora.']},
  {h:'SEXTA · 21h A 22h',t:['21h47 · Irene M. · casaco · retirou','21h52 · Dr. Gastão A. · casaco · retirou','22h02 · D. Falcão · 1 trouxa · retirou','22h03 · Nelson C. · jaqueta · retirou']},
  {h:'SEXTA · 23h',t:['23h27 · Nelson C. · jaqueta · devolveu','23h31 · D. Falcão · 1 trouxa · devolveu','23h35 · Irene M. · casaco · devolveu','(Dr. Gastão A.: sem devolução)'],hl:1}
 ]},
 chaveiro:{pg:[
  {h:'QUADRO DE CHAVES · ADMINISTRAÇÃO',t:['Cada chave tem número e cópias.','Retirada e devolução anotadas.']},
  {h:'ESCADA DE SERVIÇO',t:['Chave da escada de serviço.','Só duas cópias:','Cópia 1: Capitão Otacílio','Cópia 2: D. Falcão (técnica)'],hl:1},
  {h:'ADEGA (CHAVE NO COFRE)',t:['Retirada: 21h20 · rubrica G.M.','Devolvida: 22h07']}
 ]},
 diario:{pg:[
  {h:'DIÁRIO DE BORDO · LANTERNA',t:['Uma linha por hora.','Coluna VOLTAS: 180 por hora.']},
  {h:'SÁBADO · NOITE',t:['20h00 · lanterna acesa · voltas 41 700','21h00 · giro ok, gerador ok · voltas 41 880','(letra do Capitão, até aqui)','22h00 · giro ok, D.F. · voltas 42 060','23h00 · giro ok, D.F. · voltas 42 240','(outra letra, caneta azul)']},
  {h:'00h00 A 01h00',t:['00h00 · luz parou · voltas 42 420','01h00 · D.F. · voltas 42 525','faltam 75 voltas = 25 minutos parado'],hl:1},
  {h:'MARGEM · QUARTA',t:['(letra do Capitão)','Porta da adega cedeu 7h30.','Maré 7h35.','Voltar sábado na baixa-mar.']}
 ]},
 gerador:{pg:[
  {h:'REVISÃO DO GERADOR · DE HORA EM HORA',t:['22h00 · D.F. · ok','22h30 · D.F. · ok','23h00 · D.F. · ok','23h30 · D.F. · ok','(mesma caneta, mesma pressão)']},
  {h:'REGISTRO DO CONTATOR',t:['Contator aberto: 00h00:03 (manual)','Contator fechado: 00h25:10 (manual)','Falhas: nenhuma','Tensão: estável'],hl:1}
 ]},
 diarioi:{pg:[
  {h:'DIÁRIO · JUVENAL MACIEL',t:['Faroleiro. Anoto o que o farol pede.']},
  {h:'A LANTERNA',t:['A lanterna só para por mãos de gente.','Pelo freio na sala, ou pela chave geral na casa de máquinas.','Nunca sozinha.'],hl:1},
  {h:'O TÚNEL',t:['A porta da adega dá no túnel até o cais.','Só passa com a maré baixa.']},
  {h:'ESCADA DE SERVIÇO',t:['Só eu e o técnico temos chave.','Ninguém sobe por ela sem avisar.']}
 ]}
};

/* ---------- digitais (IXM col:'dust') e áudio ---------- */
IXM5.caixa={col:'dust',lab:'Levantar digitais do botão LIGA',pz:'dust',seed:11,ok:0,cand:['Dora','Graça','Nelson','Gastão'],ttl:'Levantar digitais da caixa de comando'};
IXM5.radio={aud:1,dur:14,src:'assets/voz/e5_radio.mp3',nome:'Gravação do rádio do farol',rec:'Rádio do farol, sábado, 22h14. Arquivo da Capitania.',transc:'[som: chiado de rádio]\nCAPITÃO: Farol Branco, vinte e duas e quatorze, desço à adega na baixa-mar, volto em meia hora.\n[som: microfone preso por 9 segundos · passos de bota · estalo seco de trava · uma pancada surda]'};

/* ---------- vídeos (IXM v:1, IXV) ---------- */
IXM5.camera={v:1,dur:10,t:'CÂMERA DA MARINA · PÍER',cap:[[0,'Sábado, 22h00. O píer, vazio.'],[.044,'22h04. Uma lancha sai da marina. Um homem sozinho ao leme.'],[.067,'22h06. Um rapaz senta na ponta do píer.'],[.683,'23h01. O rapaz se levanta e sai do quadro, rumo ao farol.'],[.8,'23h12. A lancha volta à marina.'],[.967,'23h27. O rapaz reaparece no píer, pálido.']],key:.683};
IXM5.videobrinde={v:1,dur:10,t:'CÂMERA DO BRINDE · SALÃO',cap:[[0,'Sábado, 23h58. Brinde, salão de frente para o palco.'],[.286,'00h00. A luz da janela do farol se apaga.'],[.571,'00h02. Uma mulher entra ofegante pela porta da casa de máquinas.'],[.9,'00h04. O salão segue no brinde.']],key:.286};

const IXV5={};
IXV5.camera=t=>{const m=Math.round(t*90),hh=p2((22+Math.floor(m/60))%24),mm=p2(m%60),ss=p2(Math.floor(t*600)%60);
 const bx=t<.044?96:t<.2?lp(96,-90,sg(t,.044,.2)):t<.8?null:lp(-60,96,sg(t,.8,.86));
 const bo=bx!==null&&bx>-70?`<g transform="translate(${bx} 118)"><path d="M-26 0 L26 0 L20 8 L-20 8Z" fill="#e8e4da" /><rect x="-10" y="-10" width="18" height="10" fill="#d8d4ca" /><circle cx="-2" cy="-14" r="3" fill="#06080a" /></g>`:'';
 const rp=t>=.067&&t<.683?PE(205,96,2.2,'#06080a',true):(t>=.683&&t<.75?PE(lp(205,250,sg(t,.683,.75)),86,2.2,'#06080a',false):(t>=.967?PE(200,86,2.2,'#06080a',false):''));
 return `<rect width="240" height="180" fill="#0b110e" /><rect y="112" width="240" height="68" fill="#132a3a" />${Array.from({length:6},(_,i)=>PA(`M0 ${124+i*9} q15 -4 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0`,'none',`stroke="#2c4e62" stroke-width="1" transform="translate(${Math.round(Math.sin(t*6.28+i)*4)} 0)"`)).join('')}<rect x="130" y="96" width="110" height="10" fill="#3a2e22" />${Array.from({length:5},(_,i)=>`<rect x="${136+i*22}" y="106" width="3" height="18" fill="#2a2016" />`).join('')}<rect x="176" y="40" width="4" height="60" fill="#2a323a" /><circle cx="178" cy="38" r="8" fill="#ffe0a0" opacity=".6" />${bo}${rp}${HUD('CÂMERA DA MARINA · PÍER',hh+':'+mm+':'+ss,t)}`;};
IXV5.videobrinde=t=>{const tot=23*60+58+t*7,hh=p2(Math.floor(tot/60)%24),mm=p2(Math.floor(tot)%60),ss=p2(Math.floor(t*420)%60);
 const luz=t<.286?.55:.05,dx=t<.571?null:lp(250,150,sg(t,.571,.66));
 return `<rect width="240" height="180" fill="#120f0b" /><rect x="60" y="30" width="120" height="62" fill="#ffe0a0" opacity="${luz}" /><rect x="60" y="30" width="120" height="62" fill="none" stroke="#3a2e22" stroke-width="3" /><path d="M120 30 V92 M60 61 H180" stroke="#3a2e22" stroke-width="2" /><rect y="102" width="240" height="78" fill="#1c1610" /><rect x="112" y="108" width="72" height="8" fill="#4a3a22" />${Array.from({length:8},(_,i)=>PE(18+i*28,150,1.1,'#06060a',false)).join('')}${dx===null?'':PE(dx,150,1.1,'#06060a',false)}${HUD('CÂMERA DO BRINDE · SALÃO',hh+':'+mm+':'+ss,t)}`;};

/* ---------- cenários (360 x 230; h = [x, y, escala] de cada prova) ---------- */
SCN['e5:salao']={b:RC(0,0,360,150,'#1d2636')+LZ(180,20,130,'#ffe0a0',.07)+RC(16,20,128,96,'#3a2c1c','stroke="#5a4026" stroke-width="4"')+RC(22,26,116,84,'#8a6a40')+RC(28,34,34,26,'#efe6c8','transform="rotate(-4 45 47)"')+RC(96,36,34,24,'#e8dcb4')+RC(28,72,30,30,'#d8c9a0')+RC(180,0,8,150,'#2a2f3a')+RC(214,28,132,3,'#8a8f98')+RC(232,30,22,30,'#2a2430')+RC(290,30,22,30,'#2c3a46')+RC(214,116,132,6,'#6a4a2a')+RC(214,122,132,30,'#3a2a1c')+PISO('#3a3328','#2f2a20',150),h:{tabua:[84,94,.26],chapelaria:[282,104,.24]}};
SCN['e5:escada']={b:RC(0,0,360,150,'#1a1f2a')+RC(150,30,36,120,'#2a2e36')+Array.from({length:6},(_,i)=>`<ellipse cx="168" cy="${40+i*20}" rx="58" ry="7" fill="#4a505a" stroke="#2a2e36" />`).join('')+LZ(168,50,80,'#ffe0a0',.08)+RC(268,22,80,40,'#3a2a1c','stroke="#5a4026" stroke-width="3"')+Array.from({length:3},(_,i)=>`<circle cx="${282+i*18}" cy="34" r="2.6" fill="#8a929c" /><rect x="${281+i*18}" y="40" width="2" height="14" fill="#c9a44a" />`).join('')+RC(246,128,100,14,'#5a4026')+RC(252,142,5,30,'#3a2818')+RC(336,142,5,30,'#3a2818')+RC(16,130,70,20,'#2a2e36')+`<circle cx="40" cy="162" r="16" fill="#2a2e36" stroke="#59616e" stroke-width="2" />`+PISO('#2b2a28','#1e1d1b',150),h:{lama:[120,186,.2],chaveiro:[296,114,.22],guincho:[226,192,.22]}};
SCN['e5:lanterna']={b:RC(0,0,360,150,'#0e1622')+LZ(180,70,56,'#9cc4e0',.16)+`<circle cx="180" cy="70" r="46" fill="none" stroke="#5a6a80" stroke-width="3" />`+RC(150,118,60,30,'#3a3f47')+RC(140,110,80,10,'#59616e')+RC(246,112,100,12,'#5a4026')+RC(252,124,5,26,'#3a2818')+RC(336,124,5,26,'#3a2818')+RC(16,118,116,12,'#5a4026')+RC(22,130,5,26,'#3a2818')+RC(128,130,5,26,'#3a2818')+RC(70,150,44,8,'#59616e')+RC(58,164,72,12,'#c8c2b4','rx="6" opacity=".55"')+PISO('#1c2430','#161d28',150),h:{corpo:[290,100,.22],diario:[70,102,.24],base:[180,194,.2],radio:[324,100,.18]}};
SCN['e5:maquinas']={b:RC(0,0,360,150,'#1a2228')+RC(14,58,116,92,'#2e3a3c','rx="4"')+RC(22,66,100,20,'#3a4a4c')+`<circle cx="64" cy="112" r="20" fill="#1b2226" stroke="#59616e" stroke-width="3" />`+RC(96,104,30,20,'#8a6a2a')+RC(146,30,56,84,'#2a2f38','stroke="#4a5058" stroke-width="2"')+Array.from({length:4},(_,i)=>`<circle cx="${156+i*12}" cy="44" r="2" fill="#59616e" />`).join('')+RC(262,22,84,70,'#2a3038')+RC(206,128,140,12,'#5a4026')+RC(214,140,5,32,'#3a2818')+RC(336,140,5,32,'#3a2818')+`<path d="M270 178 L280 208 L308 208 L318 178 Z" fill="#3a4a5a" />`+PISO('#2a2c2c','#202222',150),h:{caixa:[300,58,.24],chave:[176,84,.2],gerador:[262,116,.22],luvas:[236,200,.2]}};
SCN['e5:adega']={b:RC(0,0,360,150,'#1e1a16')+PA('M170 150 V60 Q200 20 230 60 V150','#2a241c','stroke="#3a3026" stroke-width="3"')+RC(14,30,110,4,'#5a4026')+RC(14,60,110,4,'#5a4026')+RC(14,90,110,4,'#5a4026')+Array.from({length:6},(_,i)=>RC(18+i*18,18,10,12,'#3a4a3a','rx="3"')).join('')+RC(14,30,110,2,'#0a0a0a','opacity=".4"')+PISO('#2a241c','#211c16',150),h:{caixas:[150,190,.26],porta:[284,100,.3]}};
SCN['e5:tunel']={b:RC(0,0,360,230,'#070b10')+PA('M0 0 L130 70 L130 170 L0 230Z','#1a2430')+PA('M360 0 L230 70 L230 170 L360 230Z','#141c26')+PA('M0 0 L360 0 L230 70 L130 70Z','#0c1218')+PA('M0 230 L130 170 L230 170 L360 230Z','#1a2a34')+RC(130,70,100,100,'#101820')+PA('M0 230 L130 170 L230 170 L360 230Z','#1a3a4a','opacity=".5"')+PA('M150 196 h40 M170 206 h60 M120 214 h90','none','stroke="#2c5a6a" stroke-width="1"')+PA('M165 150 V112 Q180 96 195 112 V150Z','#05080c','stroke="#2a3540" stroke-width="2"')+LZ(180,40,60,'#9cc4e0',.06)+`<g transform="rotate(12 290 90)">${RC(262,70,56,34,'#e8dcb4','rx="2"')}${T(266,82,5.4,'TÚNEL · DOMINGO','#1b2a4a','font-weight="700"')}${T(266,92,5,'abre 09h40','#2b2418')}${T(266,100,5,'fecha 12h10','#2b2418')}</g>`,h:{nicho:[180,128,.2]}};

window.E5={locais:['salao','escada','lanterna','maquinas','adega','tunel'],provas:Object.keys(EVA).filter(k=>/^(tabua|chapelaria|lama|chaveiro|guincho|corpo|diario|base|radio|caixa|gerador|chave|luvas|caixas|porta|nicho|camera|videobrinde|portao|cofre|diarioi|extrato)$/.test(k)),planta:AR.e5planta};

/* ---------- ligação dos ids à coleção de cada tipo (mesmo formato de reservado-interativo.js) ---------- */
const def5=(O,T5)=>Object.keys(T5).forEach(id=>{const old=Object.getOwnPropertyDescriptor(O,id);Object.defineProperty(O,id,{configurable:true,enumerable:true,get(){if(typeof C!=='undefined'&&C&&C.id==='e5')return T5[id];return old&&old.get?old.get.call(O):(old?old.value:undefined)}})});
def5(SEC,SE5);def5(IXM,IXM5);def5(IXV,IXV5);
})();
