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
