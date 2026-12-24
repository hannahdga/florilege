// Guarda o app inteiro no aparelho. A CADA PUBLICAÇÃO, aumente VERSAO: é isso que leva a mudança ao celular.
const VERSAO = "florilege-1";
const n = Array.from({ length: 33 }, (_, i) => String(i + 1).padStart(2, "0"));
const ARQUIVOS = ["./", "manifest.webmanifest", "css/tema.css", "css/app.css",
  "js/app.js", "js/revisao.js", "js/dados.js", "js/audio.js", "js/flor.js", "conteudo/ru.js", "conteudo/creditos-ru.js",
  "fontes/italiana.woff2", "fontes/cormorant-garamond.woff2", "fontes/montserrat.woff2",
  "arte/beija-flor.webp", "arte/passaro.webp", "arte/lotus.webp", "arte/peonia.webp", "arte/borboleta.webp",
  "icones/icone-180.png", "icones/icone-192.png", "icones/icone-512.png",
  ...n.map((x) => `audio/ru/letras/${x}.mp3`), ...n.map((x) => `audio/ru/palavras/${x}.mp3`)];
self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("florilege-") && x !== VERSAO).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const trecho = e.request.headers.get("range");
  e.respondWith(caches.open(VERSAO).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => (r ? (trecho ? cortar(r, trecho) : r) : fetch(e.request))));
});
// O Safari pede áudio em trechos e recusa a resposta inteira (200): devolve 206.
async function cortar(r, trecho) {
  const b = await r.arrayBuffer(), [, i, f] = /bytes=(\d*)-(\d*)/.exec(trecho) ?? [], t = b.byteLength;
  const ini = i ? +i : Math.max(0, t - +f), fim = i && f ? Math.min(+f, t - 1) : t - 1;
  if (ini >= t || fim < ini) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${t}` } });
  return new Response(b.slice(ini, fim + 1), { status: 206, headers: { "Content-Type": r.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${ini}-${fim}/${t}`, "Content-Length": fim - ini + 1, "Accept-Ranges": "bytes" } });
}
