// Gera escritorio/referencias/15_catalogo_casos.md com todos os casos, suspeitos, idades, profissões e culpados.
// Uso (com o servidor na raiz: python3 -m http.server 8765): node escritorio/scripts/catalogo.js http://localhost:8765
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const URL=process.argv[2]||'http://localhost:8765';
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto(URL+'/index.html');await p.waitForTimeout(1500);
const D=await p.evaluate(()=>{
 const age=(id,bio)=>{try{if(PDX[id]&&PDX[id].age)return PDX[id].age}catch(e){}const m=/(\d{2}) anos/.exec(bio||'');return m?+m[1]:null};
 const out={comuns:[],rapidos:[],tempo:[],dupla:[],corrida:[]};
 CASES.filter(c=>!/^e\d/.test(c.id)).forEach(c=>{const S=c.SUALL||c.SU||[];const cul=(c.sol||[])[0];
  out.comuns.push({id:c.id,n:c.n,place:c.place,premium:/^e\d/.test(c.id),culpado:cul,suspeitos:S.map(z=>({id:z.id,nome:z.n,papel:z.r,idade:age(z.id,z.bio)}))});});
 try{(ESP||[]).forEach(c=>{const S=c.SUALL||c.SU||[];out.comuns.push({id:c.id,n:c.n,place:c.place,premium:true,culpado:(c.sol||[])[0],suspeitos:S.map(z=>({id:z.id,nome:z.n,papel:z.r,idade:age(z.id,z.bio)}))});});}catch(e){}
 const gen=(L,k)=>{try{(L||[]).forEach(c=>{const S=c.suspeitos||[];out[k].push({id:c.id,n:c.titulo,place:(c.cenario||{}).local,culpado:(c.solucao||{}).culpado||(c.contradicao||{}).suspeito||'',suspeitos:S.map(z=>({id:z.id,nome:z.nome,papel:z.papel,idade:z.idade||null}))});});}catch(e){}};
 try{gen(RQC,'rapidos')}catch(e){}try{gen(TLC,'tempo')}catch(e){}try{gen(DCC,'dupla')}catch(e){}try{gen(VSC,'corrida')}catch(e){}
 return out;});
await b.close();
const norm=s=>String(s||'').toLowerCase();
let md='# Catálogo de casos do SISP (gerado por `escritorio/scripts/catalogo.js`)\n\nUse este arquivo para NÃO repetir nome, idade com o mesmo perfil, profissão do culpado e rosto de outros casos. Para atualizar: rode o script com o servidor ligado.\n\n';
const all=[];
const sec=(tit,L)=>{if(!L.length)return;md+='## '+tit+'\n\n';L.forEach(c=>{const cul=c.suspeitos.find(z=>norm(z.id)===norm(c.culpado)||norm(z.nome)===norm(c.culpado));
 md+='### '+c.n+' ('+c.id+')\n- Local: '+(c.place||'—')+'\n- Culpado: '+(cul?cul.nome+', '+(cul.papel||'')+(cul.idade?', '+cul.idade+' anos':''):(c.culpado||'—'))+'\n- Suspeitos: '+c.suspeitos.map(z=>z.nome+' ('+(z.papel||'—')+(z.idade?', '+z.idade:'')+')').join('; ')+'\n\n';
 c.suspeitos.forEach(z=>all.push([z.nome,z.idade,z.papel,c.n]));});};
sec('Casos comuns',D.comuns.filter(c=>!c.premium));sec('Arquivo Reservado (premium)',D.comuns.filter(c=>c.premium));
sec('Casos rápidos',D.rapidos);sec('Linha do tempo',D.tempo);sec('Dupla online',D.dupla);sec('Corrida',D.corrida);
md+='## Índice de nomes (ordem alfabética)\n\n';
all.sort((a,b)=>String(a[0]).localeCompare(String(b[0]),'pt'));
md+=all.map(a=>'- '+a[0]+' · '+(a[1]||'?')+' · '+(a[2]||'—')+' · '+a[3]).join('\n')+'\n';
const out=path.join(__dirname,'..','referencias','15_catalogo_casos.md');fs.writeFileSync(out,md);
console.log('ok',out,all.length,'personagens',D.comuns.length+D.rapidos.length+D.tempo.length+D.dupla.length+D.corrida.length,'casos');})();
