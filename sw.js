/* Service worker: deixa o Chrome instalar o jogo como aplicativo e permite jogar sem internet.
   - Página, scripts e estilos: busca sempre a versão nova na internet; sem internet, usa a última guardada.
     Assim cada atualização do site continua aparecendo na hora.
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
        for (const k of await c.keys()) {
          const p = new URL(k.url).pathname;
          if (p !== u.pathname && /\/(js|css)\/app\.[0-9a-f]+\.(js|css)$/.test(p) && p.split('.').pop() === u.pathname.split('.').pop()) await c.delete(k);
        }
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

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  e.respondWith(ehMidia(u) ? midia(req) : daRede(req));
});
