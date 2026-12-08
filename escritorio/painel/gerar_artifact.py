#!/usr/bin/env python3
"""Gera artifact.html (versão do painel que lê o banco do Artifact) a partir de index.html.
Uso: python3 escritorio/painel/gerar_artifact.py"""
import re,os
d=os.path.dirname(os.path.abspath(__file__))
src=open(d+"/index.html",encoding="utf-8").read()
style=re.search(r"<style>(.*?)</style>",src,re.S).group(1)
body=re.search(r"<body>(.*?)<script>",src,re.S).group(1)
script=re.search(r"<script>(.*?)</script>",src,re.S).group(1)
style=re.sub(r"\.wrap\{max-width:\d+px;margin:0 auto;padding:12px\}",lambda m:".wrap{max-width:980px;margin:0 auto;padding-block:12px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}",style)
assert "env(safe-area-inset-left" in style
i=script.index("function poll(caso)")
novo='''function usaBanco(db){var first=true,tem=false;
var fim=setTimeout(function(){if(!tem){document.getElementById('sub').textContent='Aguardando o primeiro andamento…';}},4000);
db.doc('andamento/atual').onSnapshot(function(snap){if(!snap.exists){if(first){first=false;runDemo();}return;}
tem=true;clearTimeout(fim);var d=snap.data();S.caso=d.caso||S.caso;apply(d,first);first=false;},function(){runDemo();});}
(function boot(){var q=new URLSearchParams(location.search);render();
if(q.get('demo')){runDemo();return;}
if(window.claude&&claude.use){claude.use('db').then(function(db){if(db)usaBanco(db);else runDemo();}).catch(runDemo);}else runDemo();})();
'''
resto=script[i:]
fim=resto.rindex("})();")
script=script[:i]+novo+resto[fim:]
html='<title>Escritório do SISP</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n<style>'+style+'</style>\n'+body+'<script>'+script+'</script>\n'
open(d+"/artifact.html","w",encoding="utf-8").write(html)
print("artifact.html gerado",len(html))
