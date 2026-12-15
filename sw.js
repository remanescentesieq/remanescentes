/* App Remanescentes: guarda o site no celular para abrir rápido e sem internet.
   Ao mudar o site, não precisa mexer aqui: páginas e scripts são sempre buscados
   na internet primeiro; a cópia guardada só é usada quando estiver sem sinal. */
const CACHE = "remanescentes-v3";
const BASICO = ["./", "index.html", "trabalhos.html", "cronograma.html", "contribuir.html",
  "assets/style.css", "assets/site.js", "assets/config.js", "assets/cronograma-2027.js",
  "assets/img/logo.png", "assets/img/brasao-gmh.png", "assets/img/favicon.png", "assets/img/ceu.jpg", "assets/img/qr-pix.png",
  "assets/fonts/BebasNeue-Regular.ttf", "assets/fonts/Montserrat_wght.ttf", "assets/fonts/PlayfairDisplay-Italic_wght.ttf",
  "manifest.webmanifest", "assets/app/icon-192.png", "assets/app/logo-abertura.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(BASICO.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (/\.(mp4|webm)$/i.test(url.pathname) || req.headers.has("range")) return; // vídeos: direto da internet
  const ehImagem = /\.(jpe?g|png|webp|gif|svg|ttf|woff2?)$/i.test(url.pathname);
  if (ehImagem) {
    // fotos e fontes: usa a cópia guardada; se não tiver, baixa e guarda
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); }
      return res;
    })));
    return;
  }
  // páginas, CSS e JS: internet primeiro (sempre atualizado), cópia guardada se estiver offline
  e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("index.html"))));
});
