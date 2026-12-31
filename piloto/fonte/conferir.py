# Confere a ordem de abertura de um caso (roteiros/*.ordem.json).
# Uso: python3 piloto/fonte/conferir.py [arquivo.ordem.json]   (sem nome, confere todos)
# Para cada item: tudo o que ele CITA precisa estar garantido pelo que ele EXIGE, em qualquer ordem de jogo.
import json, sys, random, pathlib
P = pathlib.Path(__file__).resolve().parent.parent
def confere(arq):
    c = json.loads(pathlib.Path(arq).read_text()); it = {i['id']: i for i in c['itens']}; ini = set(c['inicio']); erros = []
    for i in it.values():
        for r in i['req']:
            if r not in it: erros.append(f"{i['id']} exige {r}, que não existe")
    if erros: return c, erros
    def antes(x, vis=()):
        if x in vis: erros.append('exigência em círculo: '+' > '.join([*vis, x])); return set()
        s = set()
        for r in it[x]['req']: s |= {r} | antes(r, (*vis, x))
        return s
    for i in it.values():
        ant = antes(i['id']); sabe = ini | {d for a in ant for d in it[a]['da']}
        for f in i['cita']:
            if f not in sabe: erros.append(f"{i['id']} cita “{f}” antes de o jogador poder saber")
        for a in ant:
            if it[a]['etapa'] > i['etapa']: erros.append(f"{i['id']} (etapa {i['etapa']}) exige {a} (etapa {it[a]['etapa']})")
    rnd = random.Random(1); menor = 99
    for _ in range(3000):                       # joga em ordens sorteadas: não pode travar
        feito = set()
        while len(feito) < len(it):
            ab = [k for k in it if k not in feito and set(it[k]['req']) <= feito]
            if not ab: erros.append('trava depois de: '+', '.join(sorted(feito))); break
            if it[ab[0]]['etapa'] == 1: menor = min(menor, len(ab))
            feito.add(rnd.choice(ab))
        if len(feito) < len(it): break
    usados = {f for i in it.values() for f in i['cita']}
    soltos = [d for i in it.values() for d in i['da'] if d not in usados and i['tipo'] != 'final']
    return c, erros, soltos
arqs = sys.argv[1:] or sorted((P/'roteiros').glob('*.ordem.json')); ruim = 0
for a in arqs:
    r = confere(a); e = r[1]; ruim += bool(e)
    print(('ERRO  ' if e else 'OK    ')+r[0]['caso'], f"({len(r[0]['itens'])} itens)"); [print('   -', x) for x in dict.fromkeys(e)]
    if len(r) > 2 and r[2]: print('   descobertas que nada usa depois:', ', '.join(r[2]))
sys.exit(ruim > 0)
