"use strict";

// Mude a versão (v1, v2, ...) sempre que alterar algum ficheiro da aplicação
const VERSAO = "v1";
// O prefixo inclui a subpasta: outros projectos no mesmo domínio não são afectados
const PREFIXO = "tarefas:" + self.registration.scope + ":";
const CACHE = PREFIXO + VERSAO;

const FICHEIROS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];
const ENDERECOS = FICHEIROS.map(f => new URL(f, self.location).href);

// Instalação: copia a aplicação para a cache
self.addEventListener("install", evento => {
  evento.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll(FICHEIROS.map(f => new Request(f, { cache: "reload" })))
    )
  );
});

// Activação: apaga apenas as versões antigas desta aplicação
self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(
        nomes.filter(n => n.startsWith(PREFIXO) && n !== CACHE).map(n => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

// Pedidos: responde só aos ficheiros desta aplicação, primeiro pela cache
self.addEventListener("fetch", evento => {
  if (evento.request.method !== "GET") return;
  const url = new URL(evento.request.url);
  url.search = "";
  url.hash = "";
  if (!ENDERECOS.includes(url.href)) return;   // outros sites e páginas: não interfere

  evento.respondWith(
    caches.open(CACHE)
      .then(cache => cache.match(url.href))
      .then(guardado => guardado || fetch(evento.request))
  );
});
