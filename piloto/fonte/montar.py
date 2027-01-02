# Monta um caso (jogo.js e estilo.css) a partir do motor comum e da pasta do caso.
# Uso: python3 piloto/fonte/montar.py [caso]     (sem nome, monta todos os casos de fonte/casos/)
# Comum a todos: base-jogo.js, base-arte.js, base-cenas.js, base-ligacao.js, base-delegacia.js (telefone e arquivo),
# base-mexer.js (provas para examinar), base-gestos.js (objetos com gesto próprio), base-papel.js e base-papel.css (documentos e recorte do telefone), base-tipos.js, base-estilo.css.
# De cada caso, em fonte/casos/<caso>/: caso.json (textos de tela), caso.js, enigmas.js, arte.js, cenas.js.
import re, json, sys, pathlib, subprocess
F = pathlib.Path(__file__).resolve().parent
if len(sys.argv) < 2:
    for d in sorted((F/'casos').iterdir()):
        subprocess.run([sys.executable, __file__, d.name], check=True)
    sys.exit()
D = F/'casos'/sys.argv[1]; C = json.loads((D/'caso.json').read_text()); P = (F/C['saida']).resolve()
js = lambda x: json.dumps(x, ensure_ascii=False)
s = (F/'base-jogo.js').read_text(); le = lambda n: (D/n).read_text(); base = lambda n: (F/n).read_text()

def entre(ini, fim, novo):
    global s
    a = s.index(ini); b = s.index(fim, a)
    s = s[:a] + novo + s[b:]

def troca(a, b, n=1):
    global s
    assert s.count(a) >= 1, a
    s = s.replace(a, b) if n == 0 else s.replace(a, b, n)

# vozes: arquivos do SISP em vez do arquivo único
entre('const SONS=', 'const SOM_ARQ=', "const FEM=()=>{try{return JSON.parse(localStorage.getItem('sispp_fig')||'{}').g==='f'}catch{return false}};\n")
entre('const SOM_ARQ=', '/* banco de mentirinha', '')
entre(' fala(k,fim){', ' volta(){', """ fala(k,fim){this.cala();const arq=arqVoz(k);if(!cfg.vozes||!arq)return null;const u=this.el||(this.el=new Audio()),v=this.voz={k};if(this.m)this.m.gain.setTargetAtTime(cfg.musica?.16:0,this.ac.currentTime,.3);
  const f=()=>{if(this.voz!==v)return;this.voz=null;this.volta();fim&&fim()};u.onended=f;
  const toca=s=>{let foi=0;const ruim=()=>{if(foi++||this.voz!==v)return;s===RAIZ+arq?f():toca(RAIZ+arq)};u.onerror=ruim;u.src=s;u.play().catch(ruim)};toca(PRONTAS[arq]||RAIZ+arq);return v},
""")
entre('const FEM=', 'const SOM_ARQ=' if 'const SOM_ARQ=' in s else '/* banco de mentirinha', """const FEM=()=>{try{return JSON.parse(localStorage.getItem('sispp_fig')||'{}').g==='f'}catch{return false}};
/* de qual arquivo sai cada fala; a lista vem da pasta voz/ */
const RAIZ=document.currentScript?new URL('.',document.currentScript.src).href:'';
const VOZES='VOZES_AQUI'.split(' ');
const APELIDO=APELIDOS_AQUI;
/* as falas são baixadas logo que o jogo abre, com as cenas na frente, para começarem na hora certa */
const PRONTAS={};setTimeout(async()=>{const l=VOZES.filter(Boolean).sort((a,b)=>(b.startsWith('cena_intro')-a.startsWith('cena_intro'))||(b.startsWith('cena')-a.startsWith('cena')));
 const um=async()=>{for(let n;n=l.shift();){try{const r=await fetch(RAIZ+'voz/'+n+'.mp3');if(r.ok)PRONTAS['voz/'+n+'.mp3']=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'audio/mpeg'}))}catch{}}};um();um();um();um()},0);
const arqVoz=k=>{const n=APELIDO[k]||(/^conf\\/\\d$/.test(k)?'conf_'+(+k.slice(5)+1):k.replace(/\\//g,'_'));return VOZES.includes(n)?'voz/'+n+'.mp3':null};
""")
s = s.replace('mvs_', 'sispp_')

# o caso, a arte e os enigmas
entre('const CASO4=(()=>{', 'const CASO1=CASO4', le('caso.js'))
entre('Object.assign(PZ,{', '/* ---------- confronto final', le('enigmas.js'))
troca('const CASOS={4:CASO4};', base('base-arte.js') + base('base-corre.js') + le('arte.js') + '\n' + base('base-cenas.js') + base('base-fachada.js') + le('cenas.js') + '\nconst CASOS={4:CASO4};')

# número de capítulos, perguntas e confrontos deixa de ser fixo
troca('if(f.length||S.cap>5)', 'if(f.length||S.cap>=K.caps.length)')
troca('S.cap===5?', 'S.cap===K.caps.length-1?')
troca('S.cap>5', 'S.cap>=K.caps.length', 0)
troca('S.cap===6', 'S.cap===K.caps.length', 0)
troca('S.cap<5?', 'S.cap<K.caps.length-1?')
troca('n===5?', 'n===K.fim.length?')
troca('ac:5,certo:true', 'ac:n,certo:true')
troca('Das cinco respostas', 'Das ${K.fim.length} respostas')
troca('Responda às cinco perguntas', 'Responda às ${K.fim.length} perguntas')
troca("Math.min(p('fug/n',0),5)", "Math.min(p('fug/n',0),K.confronto.length-1)")
troca('width:${n/6*100}%', 'width:${n/K.confronto.length*100}%')
troca('if(n>=5)', 'if(n>=K.confronto.length-1)')
s = s.replace("'p/fug/n':6", "'p/fug/n':K.confronto.length")

# confronto no salão, não na escada
troca('${esc4()}${C(195,130,150,\'url(#amb)\')}${sil(K.pessoas.alice.fig', ""+C['fundo_confronto']+"${C(195,200,170,'url(#amb)')}${sil({...K.pessoas."+C['culpado']+".fig,expr:r?(n>=K.confronto.length-1?`panico`:`nervoso`):e?`aliviado`:n?`tenso`:`calmo`}")
troca('<b>Ela está subindo a escada</b><span>A polícia está a caminho. Ganhe tempo.</span>', '<b>O confronto</b><span>Derrube cada desculpa com uma prova.</span>')
troca('Isso não prova que é mentira. Ela sobe mais um degrau.', C['erro_prova'], 0)
s = re.sub(r"modal\('<h2>Quase!</h2><p>.*?</p>'\)", lambda _: "modal('<h2>Quase!</h2><p>"+C['quase']+"</p>')", s, count=1)


# Telefone e Arquivo ficam na barra, no lugar do quadro, nos casos que têm números e fichas
s, n1 = re.subn(r'<h2 style="margin-top:20px">\$\{K\.base\}</h2><button class="card" data-v="fone">.*?</button><button class="card" data-v="arquivo">.*?</button>', '', s, count=1); assert n1 == 1
troca("['quadro','Quadro'],", "...(Object.keys(K.fones).length?[['fone','Telefone'],['arquivo','Arquivo']]:[['quadro','Quadro']]),")
troca("const IC={", "const IC={arquivo:'M4 7h16v13H4zM4 7l2-3h12l2 3M9 12h6',")
a = s.index('V.fone={'); b = s.index('/* ---------- quadro', a)
s = s[:a] + base('base-delegacia.js') + s[b:]
# conversa em que ainda não há o que perguntar
troca("${q.q}</button>`).join('')}\n  return h+'</div>'}", "${q.q}</button>`).join('')+(pergs(this.a).length||Object.keys(x.c).length?'':'<div class=\"aviso\">Você ainda não tem o que perguntar. Investigue os locais e volte.</div>')}\n  return h+'</div>'}")
# provas para examinar
troca('function modalProva(k){', base('base-papel.js')+base('base-gestos.js')+base('base-mexer.js')+'function modalProva(k){')
troca("function modalProva(k){const v=K.provas[k];if(!v)return;", "function modalProva(k){const v=K.provas[k];if(!v)return;cxT.textContent='';")
troca("else if(!meuL)h+=`<p class=\"aviso ouro\">${v.outro}</p>`;", "else if(!meuL)h+=`<p class=\"aviso ouro\">${v.outro}</p>`;\n else if(v.mexe)h+=examinar(k)?mexeH(k):consultaH(k);")
troca("q()}});if(vista.n==='provas')desenha();", "q()}},{sai:()=>{if(agora)poe('ex/'+k+'/t',1)}});if(vista.n==='provas')desenha();")
troca("if(z){const o=$('#ouv',e),", "if(z){if(this.pz.ev&&K.provas[this.pz.ev].mexe)recorta(this.pz.ev,e);const o=$('#ouv',e),")
# o enigma resolvido já mostra a prova inteira: ela não volta como novidade
troca("const vistas=()=>new Set(guarda.get('vistas_'+cod,[]));", "const vistas=()=>new Set([...guarda.get('vistas_'+cod,[]),...Object.keys(K.provas).filter(k=>K.provas[k].nota||veioDeEnigma(k))]);")
troca("</div>`:q.ev?(K.provas[q.ev].arte?", "</div>`:q.ev&&K.provas[q.ev].mexe?consultaH(q.ev):q.ev?(K.provas[q.ev].arte?")
troca('<div class="corpo" style="display:flex;flex-direction:column;justify-content:center"><div style="background:#0b1215f2;', '<div class="corpo" style="display:flex;flex-direction:column"><div style="margin:auto 0;background:#0b1215f2;')
troca("modal(h,d=>{const o=$('#ouvir',d);", "const agora=v.mexe&&examinar(k);modal(h,d=>{if(agora)mexeOn(k,d);else if(v.mexe)recorta(k,d);const o=$('#ouvir',d);")
troca("<b>${K.provas[k].t}</b></button>`).join('')}</div></div>`+barra('provas')", "<b>${K.provas[k].t}</b></button>`).join('')}</div></div>`+barra('provas')")
troca("i++;mostra()}},1100)", "i++;mostra()}},600)")

# fundo da sala com a cor do retrato do SISP; "delegada" quando a jogadora é mulher
troca("R(0,0,390,480,'#0c171c')", "R(0,0,390,480,f.fundo||'#0c171c')")
troca("const x=K.pessoas[this.a],i=p('int/'+this.a,{k:'oi'}),r=resp(this.a,i.k),", "const x=K.pessoas[this.a],i=p('int/'+this.a,{k:'oi'}),r={...resp(this.a,i.k)},")

# confronto com dois ao mesmo tempo
s, n1 = re.subn(r"\$\{sil\(\{\.\.\.K\.pessoas\.\w+\.fig,expr:r\?.*?'brightness\(\.55\)'\)\}", lambda m: "${K.dupla?duplaF(n,r,e):"+m[0][2:-1]+"}", s, count=1); assert n1 == 1
troca('aria-live="polite">“${c[0]}”</div>', 'aria-live="polite">${falaDe(c)}“${c[0]}”</div>')
troca("${e?['','Ela subiu", "${e?['','Ela subiu")
# opção de acusação sem retrato (quem só apareceu pelo telefone)
troca("q.id==='quem'?rosto(K.pessoas[k].fig,44,44):''", "q.id==='quem'?(K.pessoas[k]?rosto(K.pessoas[k].fig,44,44):`<svg width=\"44\" height=\"44\" viewBox=\"0 0 24 24\" style=\"flex:none;border-radius:12px;background:#22282c\"><path d=\"M6 5c0 7 6 13 13 13l1-4-4-1-2 1c-2-1-3-2-4-4l1-2-1-4z\" fill=\"none\" stroke=\"#a9b3b5\" stroke-width=\"1.6\"/></svg>`):''")

# capa e tela inicial
troca('limpaFig(K.pessoas.alice.fig)', 'K.pessoas.'+C['culpado']+'.fig')
troca('O Quarto<br><span>Nove</span>', C['capa'][0]+'<br><span>'+C['capa'][1]+'</span>')
troca('Um caso do Meia Verdade para jogar só', C['subtitulo'])

# textos e enquadramento do confronto
troca('Entrar no hotel', C['entrar'])
troca("'Ela responde...'", js(C['reage']))
troca("['','Ela subiu um degrau.','Ela está cada vez mais perto.','Mais um erro e ela passa por você.']", js(['']+C['avisos']))
troca("n===5?'A polícia chegou'", "n===K.confronto.length-1?'Ouvir a confissão'")
troca('k=[.5,.58,.67,.78][Math.min(e,3)]', 'k=[1.05,1.12,1.2,1.3][Math.min(e,3)]')
troca("195,88+520*k,k,'brightness(.55)')", "195,112+520*k,k,'brightness(.92)')")

# no confronto, só aparecem provas que o jogador já pegou
troca("${c[1].map(x=>`<button class=\"prova\" data-k5", "${c[1].filter(x=>has('e_'+x)).map(x=>`<button class=\"prova\" data-k5")
s=s.replace("/* ---------- partida ---------- */", base('base-ligacao.js')+"\n/* ---------- partida ---------- */")


# nota: perfeito vale 100
troca('84+x-d*2-erradas()*12', '100-d*2-erradas()*12-(K.extra.length-x)*2')
troca('<button class="bt p" id="rv"', '<p style="color:#a9b3b5;font-size:14.5px;margin:12px 0 0">A nota começa em 100. Cada dica tira 2, cada acusação errada tira 12 e cada descoberta extra que ficou para trás tira 2. O tempo não conta.</p>\\n <button class="bt p" id="rv"')
s=s.replace('APELIDOS_AQUI',js(C['vozes'])).replace('VOZES_AQUI',' '.join(sorted(f.stem for f in (P/'voz').glob('*.mp3'))))

# cada caso guarda a própria partida; o avatar e as configurações são os mesmos em todos
s = s.replace('sispp_partida', 'sispp_partida'+C['guardar'])
s, n = re.subn(r"(guarda\.(?:get|set|del)\('sala)'", lambda x: x[1]+C['guardar']+"'", s); assert n

# o que muda em cada tipo de caso
troca('Capítulo ${S.cap}:', "${K.parte||'Capítulo'} ${S.cap}:")
troca('Você já tem o essencial deste capítulo.', "Você já tem o essencial ${K.parte==='Etapa'?'desta etapa':'deste capítulo'}.")
troca("const pergs=(id,", base('base-tipos.js')+"const pergs=(id,")
troca("V.pessoas={sig:()=>JSON.stringify([S.f,S.cap,S.jog,vivo.on,vivo.sala]),html(){", "V.pessoas={sig:()=>JSON.stringify([S.f,S.cap,S.jog,vivo.on,vivo.sala]),html(){if(K.tipo==='rapido'||K.tipo==='linha')return pessoasRapido();")
troca('<div class="topo"><div class="tt"><b>O confronto</b>', '${r&&K.tipo===`rapido`?`<div class="carimbo">MENTIRA</div>`:``}<div class="topo"><div class="tt"><b>O confronto</b>')
troca("<h2>Para onde vamos?</h2>${Object", "${K.tipo==='linha'?cartaoFilme():''}<h2>Para onde vamos?</h2>${Object")
# quem não reage a provas não mostra o botão de mostrar
troca('if(perg){h+=`<button class="op r', 'if(perg){h+=(Object.keys(x.c).length?`<button class="op r')
troca("Você tem algo que interessa a esta pessoa</small>':''}</button>`+pergs", "Você tem algo que interessa a esta pessoa</small>':''}</button>`:'')+pergs")
if 'capa_arte' in C:                       # capa própria, quando mostrar o rosto do culpado entregaria o caso
    troca('return capaSVG()+`', 'return `<svg class="cenario" viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice">${CEN.'+C['capa_arte']+'()}</svg>${K.tipo===`linha`?roloCapa():``}<svg style="position:absolute;left:0;top:0;width:390px;height:60px" viewBox="0 0 390 60">${SELO[K.tipo]||``}</svg><div style="position:absolute;inset:auto 0 0 0;height:56%;background:linear-gradient(#0000,#05070aee 60%)"></div>`+`')
troca('O promotor devolveu o caso.', 'O juiz devolveu o caso.')
troca("t+' minutos'", "t+(t===1?' minuto':' minutos')")

# todos os casos na mesma página (piloto/index.html): o detetive é criado uma vez e vale para todos
troca("set(k,v){try{", "set(k,v){if(k==='fig')setTimeout(()=>{try{localStorage.setItem('sispp_rosto',rosto(limpaFig(guarda.get('fig',DUO[0])),56,56))}catch{}});try{")
troca("const semBanco=", """const HUB=(()=>{try{return window.SISP_HUB||parent.SISP_HUB||null}catch{return null}})();
const temDetetive=()=>guarda.get('nome')&&guarda.get('fig'),novoCaso=()=>temDetetive()?criaSala(perfil(),4):abre('detetive',{vai:'criar'});
const paraCasos=()=>{Som.cala();HUB.volta()};
const semBanco=""")
troca("const vai=()=>abre('detetive',{vai:'criar'});", "const vai=novoCaso,cs=$('#casos',e);if(cs)cs.onclick=paraCasos;")
troca('<button class="link" id="aj">Ajustes</button></div></div>`}', '<button class="link" id="aj">Ajustes</button>${HUB?`<button class="link" id="casos">Todos os casos</button>`:``}</div></div>`}')
troca('id="sair">Sair para a tela inicial</button>`:', 'id="sair">Sair para a tela inicial</button>${HUB?`<button class="bt s" id="outro">Escolher outro caso</button>`:``}`:')
troca("const s=$('#sair',d);if(s)", "const o=$('#outro',d);if(o)o.onclick=paraCasos;const s=$('#sair',d);if(s)")
troca("guarda.set('feitos',", "guarda.set('feito"+C['guardar']+"',n);guarda.set('feitos',")
troca('id="sa">Voltar ao início</button></div>`}', 'id="sa">${HUB?`Escolher outro caso`:`Voltar ao início`}</button></div>`}')
troca("$('#sa',e).onclick=()=>{sai();abre('inicio')}", "$('#sa',e).onclick=()=>{sai();HUB?paraCasos():abre('inicio')}")
# aberto pelo botão "Meu detetive" da página de casos: guarda e volta para lá
troca("$('#ok',e).onclick=async()=>{salva();", "const vt=$('[data-v=\"inicio\"]',e);if(HUB&&HUB.abre==='detetive'&&vt)vt.onclick=paraCasos;\n  $('#ok',e).onclick=async()=>{salva();")
troca("abre('inicio')}}}};", "HUB&&HUB.abre==='detetive'?paraCasos():abre('inicio')}}}};")
troca("abre('inicio');\n\nif(window.MV_TESTE)", "HUB&&HUB.abre==='detetive'?abre('detetive'):abre('inicio');if(HUB){HUB.pronto();if(temDetetive())guarda.set('fig',limpaFig(guarda.get('fig')))}\n\nif(window.MV_TESTE)")
s=s.replace('K.guardar||\'\'','0') if 0 else s
assert 'alice.fig' not in s.split('const CASOS=')[1]
P.mkdir(exist_ok=True); (P/'jogo.js').write_text(s)

css = (F/'base-estilo.css').read_text()
css = re.sub(r'@font-face\{[^}]*\}', '', css)
css += """
/* identidade do SISP */
@font-face{font-family:lime;src:url(cormorant.woff2);font-display:swap}@font-face{font-family:pf;src:url(cormorant.woff2);font-display:swap}
.bt.p{background:#d04a35}
h3{color:#8b95a5}
.barra button{font-size:12px;padding:0;min-width:0}
/* provas para examinar */
.exa{display:block;margin:-6px 10px 10px;color:#3fd0c0;font-size:13px}
.lup{position:relative;overflow:hidden;border-radius:14px;touch-action:none;cursor:none;user-select:none}.lup>svg{display:block;width:100%}
.lente{position:absolute;width:116px;height:116px;border-radius:50%;overflow:hidden;border:4px solid #c79a4b;box-shadow:0 0 0 2px #17100c,0 8px 20px #000c;pointer-events:none;background:#23160e}.lente svg{position:absolute;max-width:none;border-radius:0}
.falta{color:#a9b3b5;margin:12px 0 8px;font-size:15px}.falta b{color:#3fd0c0}
.achado{border-left:3px solid #3fd0c0;background:#10191d;border-radius:0 10px 10px 0;padding:10px 12px;margin:8px 0;line-height:1.4}.achado.vazio{border-left-color:#26343a;background:#0d1417;color:transparent;user-select:none}.achado.novo{animation:chega .35s ease-out}@keyframes chega{from{opacity:0;transform:translateY(8px)}}
.folha{display:grid;perspective:900px}
.ficha h4{margin:0 0 6px;font:700 18px elite,monospace}
/* linha do tempo: rolo de filme na capa, quadros para pôr em ordem e o filme rodando */
.rolof{position:absolute;left:0;top:0;bottom:0;width:38px;overflow:hidden;background:#0b0a12;border-right:3px solid #a78bfa}.rolof svg{display:block;animation:rola 9s linear infinite}@keyframes rola{to{transform:translateY(-152px)}}
.filmec{border-color:#a78bfa!important}.qf{position:relative;height:92px;margin:0 0 8px;border:2.5px solid #a78bfa;border-radius:10px;overflow:hidden;background:repeating-linear-gradient(#0000 0 4px,#a78bfab0 4px 14px,#0000 14px 18px) 5px 0/9px 100% no-repeat,#0b0a12}.qf>svg{position:absolute;left:20px;top:0;width:calc(100% - 76px);height:100%}.qf>b{position:absolute;left:20px;right:56px;bottom:0;padding:22px 10px 6px;background:linear-gradient(#0000,#05070af2 52%);font-size:16px;line-height:1.2}.qa{position:absolute;right:0;top:0;bottom:0;width:56px;padding:0;margin:0;display:grid;place-items:center;background:#171426;border:0;touch-action:none;cursor:grab}.qa svg{display:block}.qf.pega{z-index:5;box-shadow:0 10px 24px #000;border-color:#e9e0ff}
.cenario#fs{bottom:calc(282px + env(safe-area-inset-bottom));height:auto;border-bottom:3px solid #a78bfa}.fmx{position:absolute;inset:0;pointer-events:none}.fmh{position:absolute;top:calc(74px + env(safe-area-inset-top));left:0;right:0;text-align:center;font:700 46px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:3px;color:#efe9ff;text-shadow:0 0 14px #a78bfa,0 2px 4px #000}.fmd{position:absolute;left:14px;right:14px;bottom:calc(84px + env(safe-area-inset-bottom));pointer-events:auto}.fmd .fala{min-height:86px;background:#0a0e12f2;border:1.5px solid #6f5fb0;margin:0 0 10px}.fmd .fala b{display:block;color:#e6b659;font-size:14.5px;margin-bottom:3px}.fmt{display:flex;gap:4px}.fmt i{flex:1;height:38px;border:2px solid #3b3558;border-radius:5px;overflow:hidden;opacity:.6}.fmt i.on{border-color:#efe9ff;opacity:1}.fmt svg{display:block;width:100%;height:100%}.fmb{height:5px;border-radius:5px;background:#2a2540;margin:8px 0 10px}.fmb i{display:block;height:100%;width:0;background:#a78bfa;border-radius:5px}.fmd .bt{margin:0}
.bls{display:flex;gap:8px;margin-top:10px}.bls button{flex:1;min-height:56px;padding:5px 0;text-align:center;border:2px solid #33454b;border-radius:12px;background:#10191d;color:#f3e6ca;font:inherit}.bls b{display:block;font:700 22px/1.1 lime,Georgia,serif;font-variant-numeric:lining-nums}.bls small{font-size:13px;color:#a9b3b5}.bls .on{border-color:#e6b659;background:#2a210f}.blr{min-height:26px;margin:12px 0 8px}.blr b{color:#e6b659}
.solto.louca,.solto.colher{box-shadow:none;background:none;filter:drop-shadow(0 7px 7px #0008)}.solto.louca svg,.solto.colher svg{display:block;pointer-events:none}
@media(prefers-reduced-motion:reduce){.rolof svg{animation:none}}
/* enigmas de A Última Vitrine */
.acs{display:flex;gap:14px;width:100%;text-align:left;color:#9fe0c4;padding:10px;border:1.5px solid transparent;border-radius:8px;font:inherit;min-height:48px;align-items:center}.acs b{min-width:58px;font-size:18px}.acs small{display:block;color:#6fa58f;font-size:14px}.acs.on{border-color:#ffcf6a;color:#ffe3a0;background:#2a210c}
.ajuste{display:grid;grid-template-columns:58px 1fr;align-items:center;position:relative;color:#d9d2bf;font-size:15px}.ajuste input{width:100%;height:42px;grid-column:2;grid-row:1;accent-color:#3fd0c0;margin:0;position:relative;z-index:1}.ajuste .trilho{grid-column:2;grid-row:1;position:relative;height:16px;margin:0 8px}.ajuste .trilho u{position:absolute;top:0;bottom:0;background:#3fd0c0;opacity:.28;border-radius:8px}
.msg{display:flex;gap:8px;align-items:center;margin:0 0 10px}.msg>button{flex:1;display:flex;gap:10px;align-items:center;text-align:left;background:#24343b;color:#f3e6ca;border-radius:14px;padding:10px 12px;min-height:52px;font:inherit;font-size:16px;line-height:1.3;border:2px solid transparent}.msg>button.on{border-color:#e6b659}.msg i{flex:none;font-style:normal;width:26px;height:26px;border-radius:50%;background:#0d1417;display:grid;place-items:center;font-size:14px}.msg span{display:flex;gap:4px}.msg span button{width:44px;height:44px;padding:0;display:grid;place-items:center;flex:none;border-radius:12px;background:#171e22;color:#a9b3b5;font:700 17px elite,monospace}.msg span button.on{background:#e6b659;color:#14201c}
.visor.liga{animation:tocando .5s ease-in-out infinite alternate}@keyframes tocando{from{opacity:.45}}
#app,html,body{background:#0e1116}
"""
css += (F/'base-papel.css').read_text()
(P/'estilo.css').write_text(css)
