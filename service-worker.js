// service-worker.js — gerado pelo Mini SK em 14/12/2026, 00:23:43
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-sk-juridico-react-apk-';
const CACHE = PREFIXO + 'mxmpkcq9';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./404.html",
  "./favicon.ico",
  "./hub.html",
  "./hub.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./index.html",
  "./js/lib/ferr/ai-studio.js",
  "./js/lib/ferr/banco-neon_html.js",
  "./js/lib/ferr/calculadora-sentenca_html.js",
  "./js/lib/ferr/colador_html.js",
  "./js/lib/ferr/comunicacoes_html.js",
  "./js/lib/ferr/conversor-indices_html.js",
  "./js/lib/ferr/datajud_html.js",
  "./js/lib/ferr/estudio-historias.js",
  "./js/lib/ferr/extrator_html.js",
  "./js/lib/ferr/extrator-juridico_html.js",
  "./js/lib/ferr/extrator-regras_html.js",
  "./js/lib/ferr/gerenciador-chaves_html.js",
  "./js/lib/ferr/limpador_html.js",
  "./js/lib/ferr/meu-chat.js",
  "./js/lib/ferr/montador_html.js",
  "./js/lib/ferr/montador-padroes_html.js",
  "./js/lib/ferr/navegador-sk.js",
  "./js/lib/ferr/perito_html.js",
  "./js/lib/ferr/testar-ia_html.js",
  "./js/lib/ferr/token-pdpj_html.js",
  "./js/lib/ferr/transcrever_html.js",
  "./LEIA-ME.md",
  "./manifest.json",
  "./PLANO.md",
  "./RECEITA.md",
  "./sw.js"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
