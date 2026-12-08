/* Service worker: deixa o Chrome instalar o jogo como aplicativo e permite jogar sem internet.
   - Página (publicada): abre na hora a última versão guardada e baixa a nova em segundo plano, junto
     com os pacotes novos de script e estilo. A atualização aparece na abertura seguinte. Isso evita
     esperar a internet antes de mostrar a primeira tela (o ícone do sistema fica menos tempo).
   - Scripts e estilos soltos (desenvolvimento): busca sempre a versão nova na internet; sem internet, usa a última guardada.
   - Imagens, áudios, vídeos e fontes: depois de usados uma vez, ficam guardados no aparelho
     (os arquivos trocados ganham ?v=N no endereço, então a versão nova é baixada de novo).
   - Vídeos pedidos em pedaços (Range) são servidos do arquivo guardado, quando houver. */
const APP = 'sisp-app-v1', MIDIA = 'sisp-midia-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (![APP, MIDIA].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));

const ehMidia = u => /\.(png|jpe?g|webp|gif|svg|mp3|m4a|mp4|woff2?)$/i.test(u.pathname);

async function daRede(req) {
  const c = await caches.open(APP);
  try {
    const r = await fetch(req);
    if (r.ok && r.type === 'basic') {
      const u = new URL(req.url);
      // guarda só o pacote mais novo de scripts e estilos
      if (/\/(js|css)\/app\.[0-9a-f]+\.(js|css)$/.test(u.pathname)) {
        const ext = u.pathname.split('.').pop(), outros = [];
        for (const k of await c.keys()) {
          const p = new URL(k.url).pathname;
          if (p !== u.pathname && /\/(js|css)\/app\.[0-9a-f]+\.(js|css)$/.test(p) && p.split('.').pop() === ext) outros.push(k);
        }
        // mantém o pacote da geração anterior (uma página aberta pode ainda estar pedindo esse arquivo)
        for (const k of outros.slice(0, Math.max(0, outros.length - 1))) await c.delete(k);
      }
      await c.put(req, r.clone());
    }
    return r;
  } catch (e) {
    const g = await c.match(req, {ignoreSearch: req.mode === 'navigate'});
    if (g) return g;
    if (req.mode === 'navigate') { const i = await c.match('index.html') || await c.match('./'); if (i) return i; }
    throw e;
  }
}

async function midia(req) {
  const c = await caches.open(MIDIA);
  const sem = new Request(req.url);
  const g = await c.match(sem);
  const faixa = req.headers.get('range');
  if (g) {
    if (!faixa) return g;
    // responde o pedaço pedido a partir do arquivo inteiro guardado
    const b = await g.blob(), m = /bytes=(\d+)-(\d*)/.exec(faixa);
    const ini = m ? +m[1] : 0, fim = m && m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
    return new Response(b.slice(ini, fim + 1), {status: 206, headers: {
      'Content-Type': g.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${ini}-${fim}/${b.size}`, 'Content-Length': String(fim - ini + 1), 'Accept-Ranges': 'bytes'}});
  }
  const r = await fetch(req);
  // pedidos em pedaços não são guardados; o arquivo inteiro é guardado quando pedido inteiro
  if (r.ok && r.status === 200 && r.type === 'basic' && !faixa) { try { await c.put(sem, r.clone()); } catch (e) {} }
  return r;
}

// ---- página aberta na hora (só no site publicado, onde index.html aponta para pacotes js/app.<hash>.js) ----
const PACOTE = /(?:js|css)\/app\.[0-9a-f]+\.(?:js|css)/g;
const ehPagina = req => req.mode === 'navigate';
const nomes = t => new Set(t.match(PACOTE) || []);

async function revalidar(req) {
  try {
    const c = await caches.open(APP);
    const r = await fetch(req, {cache: 'no-cache'});
    if (!r.ok || r.type !== 'basic') return;
    const usados = nomes(await r.clone().text());
    const base = new URL('./', location.href);
    // guarda os pacotes novos antes da página, para a página guardada nunca apontar para arquivo ausente
    for (const n of usados) {
      const u = new URL(n, base).href;
      if (!(await c.match(u))) { const p = await fetch(u); if (!p.ok) return; await c.put(u, p); }
    }
    // outras páginas guardadas (outros endereços) saem, para não apontarem para pacotes que vão sumir
    for (const k of await c.keys()) {
      const f = new URL(k.url).pathname.split('/').pop();
      if (k.url !== req.url && !/\.[a-z0-9]+$/i.test(f)) await c.delete(k);
    }
    // a página que está aberta agora (a guardada até este momento) ainda pode estar pedindo os pacotes dela:
    // eles ficam guardados mais uma geração, senão a primeira abertura depois de uma atualização trava no carregamento
    const antiga = await c.match(req, {ignoreSearch: true});
    const manter = new Set(usados);
    if (antiga) for (const n of nomes(await antiga.clone().text())) manter.add(n);
    await c.put(req, r);
    // apaga pacotes mais antigos que nenhuma das duas páginas usa
    for (const k of await c.keys()) {
      const m = new URL(k.url).pathname.match(/(?:js|css)\/app\.[0-9a-f]+\.(?:js|css)$/);
      if (m && !manter.has(m[0])) await c.delete(k);
    }
  } catch (e) {}
}

async function pagina(e) {
  const req = e.request, c = await caches.open(APP);
  const g = await c.match(req, {ignoreSearch: true});
  if (g && nomes(await g.clone().text()).size) { e.waitUntil(revalidar(req)); return g; }
  return daRede(req);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  e.respondWith(ehMidia(u) ? midia(req) : ehPagina(req) ? pagina(e) : daRede(req));
});
