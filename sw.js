// Service worker: praca offline + aktualizacje.
// Przy każdym wydaniu zmień VERSION (tak samo jak w index.html i version.json).
const VERSION = '1.5.5';
const CACHE = 'kalkugraf-' + VERSION;
const FILES = ['./', './index.html', './polyfills.js', './compat.css', './logo-amatorcode.png', './lib.js', './i18n.js', './help.js', './pyworker.js', './pyworker-src.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png',
  './lang-af.js', './lang-am.js', './lang-ar.js', './lang-as.js', './lang-az.js', './lang-be.js', './lang-bg.js', './lang-bn.js', './lang-bs.js', './lang-ca.js', './lang-cs.js', './lang-da.js', './lang-de.js', './lang-el.js', './lang-es.js', './lang-et.js', './lang-eu.js', './lang-fa.js', './lang-fi.js', './lang-fil.js', './lang-fr.js', './lang-gl.js', './lang-gu.js', './lang-he.js', './lang-hi.js', './lang-hr.js', './lang-hu.js', './lang-hy.js', './lang-id.js', './lang-is.js', './lang-it.js', './lang-ja.js', './lang-ka.js', './lang-kk.js', './lang-km.js', './lang-kn.js', './lang-ko.js', './lang-ky.js', './lang-lo.js', './lang-lt.js', './lang-lv.js', './lang-mk.js', './lang-ml.js', './lang-mn.js', './lang-mr.js', './lang-ms.js', './lang-my.js', './lang-nb.js', './lang-ne.js', './lang-nl.js', './lang-or.js', './lang-pa.js', './lang-pt-BR.js', './lang-pt-PT.js', './lang-ro.js', './lang-ru.js', './lang-si.js', './lang-sk.js', './lang-sl.js', './lang-sq.js', './lang-sr-Latn.js', './lang-sr.js', './lang-sv.js', './lang-sw.js', './lang-ta.js', './lang-te.js', './lang-th.js', './lang-tr.js', './lang-uk.js', './lang-ur.js', './lang-uz.js', './lang-vi.js', './lang-zh-CN.js', './lang-zh-TW.js', './lang-zu.js'];
const PYCACHE = 'kalkugraf-pyodide-0.29.3';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('kalkugraf-') && k !== CACHE && k !== PYCACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET') return;
  // Python (Pyodide) z CDN: zapis w pamięci podręcznej, potem działa offline
  if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.startsWith('/pyodide/')) {
    e.respondWith(caches.open(PYCACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('version.json')) {
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => new Response('{}', { headers: { 'Content-Type': 'application/json' } })));
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const tab = (e.notification.data && e.notification.data.tab) || '';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.postMessage({ tab }); return c.focus(); } }
    return clients.openWindow('./' + (tab ? '#' + tab : ''));
  }));
});
