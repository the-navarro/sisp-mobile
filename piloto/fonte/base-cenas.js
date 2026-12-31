/* peças das cenas narradas, comuns a todos os casos */
const noite=()=>R(0,0,W0,H0,'url(#ceu)');
const gente=(id,x,y,k,f='brightness(.8)',expr)=>sil({...CASO4.pessoas[id].fig,expr},x,y,k,f);
const sombraGente=(x,y,k,id=Object.keys(CASO4.pessoas)[0])=>gente(id,x,y,k,'brightness(0)');
const escuro=(c='#0e1116')=>R(0,0,W0,H0,c);
const relogio=(x,y,k,h,m)=>G(x,y,k,C(0,0,62,'url(#ouro)',K3(3))+C(0,0,52,'#e3d5b4',K3(2))+[...Array(12)].map((_,i)=>L('M0 -46V-40','#2a2119',2.5,`transform="rotate(${i*30})"`)).join('')+L('M0 0V-28','#1b1512',6,`transform="rotate(${h*30+m/2})"`)+L('M0 0V-44','#1b1512',3.5,`transform="rotate(${m*6})"`)+C(0,0,4,'#8f1f2b'));
const taca=(x,y,k=1)=>G(x,y,k,P('M-13 -36H13C13 -18 7 -12 0 -11C-7 -12 -13 -18 -13 -36Z','#cfe6ea',K3(2)+' opacity=".75"')+P('M-10 -26C-7 -18 7 -18 10 -26Z','#7a2c33')+L('M0 -11V6',INK,3)+P('M-10 8H10L6 4H-6Z','#cfe6ea',K3(1.5)));
const vela=(x,y)=>R(x-4,y-30,8,30,'#e3d5b4',K3(1.5))+P(`M${x} ${y-44}c7 8 4 13 0 13s-7 -5 0 -13Z`,'#ffcf6a')+C(x,y-38,46,'url(#amb)');
const porta=(x,y,w,h,aberta)=>R(x-9,y-9,w+18,h+9,'url(#mad)',K3(3))+R(x,y,w,h,aberta?'#c9a45a':'#2b1a10',K3(2.5))+(aberta?P(`M${x} ${y}L${x+w*.32} ${y+18}V${y+h-8}L${x} ${y+h}Z`,'url(#mad)',K3(2.5)):R(x+10,y+12,w-20,h*.38,'none','stroke="#1f1009" stroke-width="3"')+C(x+w-14,y+h*.56,5,'url(#ouro)',K3(1.5)));
const salaNoite=()=>papelParede('#1e2633','#263142',540)+rodape(540)+ladrilho(553);
const foco=(x=195,y=560)=>L(`M${x} 0V66`,'#0b0d10',5)+P(`M${x-36} 96L${x-20} 66H${x+20}L${x+36} 96Z`,'#171b21',K3())+`<ellipse cx="${x}" cy="97" rx="34" ry="6" fill="#f3e2b2"/>`+P(`M${x-32} 99L20 ${y}H370L${x+32} 99Z`,'url(#cone)','opacity=".45"');
const fachada=(nome,c,toldo,luz='#6f8f97')=>R(52,190,286,400,c,K3(4))+R(40,176,310,20,'#2c2420',K3(3))+[0,1,2].map(i=>R(76+i*88,214,62,74,'#26323a',K3(3))+L(`M${107+i*88} 214v74`,INK,3)).join('')+R(70,318,250,40,'#1b1512',K3(3))+TX(195,345,nome.length>14?20:23,nome,'lime','#e6b659','middle')
 +R(76,404,116,110,luz,K3(4))+L('M134 404V514',INK,3)+R(222,404,86,186,'#2b1a10',K3(4))+R(234,418,62,80,luz,K3(3))+C(296,520,5,'url(#ouro)',K3(1.5))+[...Array(8)].map((_,i)=>P(`M${62+i*33} 366H${95+i*33}L${98+i*34-(4-i)*2} 400Q${80+i*34-(4-i)*2} 412 ${62+i*34-(4-i)*2} 400Z`,i%2?'#e3d5b4':toldo,K3(2))).join('');
const tarde=()=>`<linearGradient id="tardeg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f93a8"/><stop offset=".55" stop-color="#a9c4b8"/><stop offset="1" stop-color="#ecd29a"/></linearGradient>`+R(0,0,390,760,'url(#tardeg)')+C(322,84,150,'url(#amb)')+C(322,84,26,'#ffe08a')+[[70,96,1],[214,140,.7]].map(([x,y,k])=>G(x,y,k,P('M-52 12C-60 -4 -40 -12 -30 -8C-26 -26 4 -28 10 -12C26 -20 46 -8 40 4C54 4 54 14 46 14H-44Z','#f3ead2','opacity=".85"'))).join('');
const calcada=()=>R(0,590,390,170,'#6b6259')+R(0,590,390,12,'#a3988a',K3(2))+[0,1,2,3].map(i=>R(i*120-20,690,70,8,'#b9ab90','opacity=".6"')).join('');
Object.assign(CEN,{
devolvidoc:()=>madeira(W0,H0)+C(195,320,270,'url(#amb)')+papel(195,330,240,310,-4,TX(0,-112,22,'ACUSAÇÃO','elite','#2a2119','middle')+[...Array(8)].map((_,i)=>R(-90,-80+i*22,[180,164,176,150,180,120,170,90][i],3,'#8b7f68')).join('')+G(0,20,1,R(-98,-24,196,44,'none','stroke="#a3222f" stroke-width="5" rx="5"')+TX(0,10,28,'DEVOLVIDO','elite','#a3222f','middle',700),-12))+VIN});
/* cartão de abertura de capítulo, em âmbar */
const cartaoCap=(n,...l)=>R(0,0,W0,H0,'#14100a')+C(195,340,330,'url(#amb)')+[...Array(9)].map((_,i)=>L(`M-20 ${90+i*74}L410 ${50+i*74}`,'#e6a93a',1.5,'opacity=".07"')).join('')
 +TX(195,250,21,'CAPÍTULO','Arial','#e6a93a','middle',700).replace('<text','<text letter-spacing="9"')+TX(195,392,150,n,'lime','#f0bf5c','middle',700).replace('<text','<text style="font-variant-numeric:lining-nums"')+R(95,424,200,4,'#e6a93a')+l.map((t,i)=>TX(195,476+i*42,38,t,'lime','#f7ead0','middle',700)).join('')+VIN;
