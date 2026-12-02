const prefix = "phoenix-shell:" + self.registration.scope + ":";
const name = prefix + "8bb68d7a8f2f496b";
const fromScope = (file) => new URL(file, self.registration.scope).href;
const index = fromScope("./index.html");
const pages = [self.registration.scope, index, ...["demo.html","share.html","phoenix.html"].map(fromScope)];
const assets = ["./assets/Scanner-BtnAa17W.js","./assets/_commonjsHelpers-Cpj98o6Y.js","./assets/browser-DlzZMmFA.js","./assets/index-DL-SDulh.js","./assets/index-hu8XCyNJ.css","./demo.html","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./phoenix.html","./share.html"].map(fromScope);
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(name).then((cache) => cache.addAll(assets)));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((key) => key.startsWith(prefix) && key !== name)
    .map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const navigation = request.mode === "navigate" && pages.includes(url.origin + url.pathname);
  if (navigation) {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(name);
      return await cache.match(index) || Response.error();
    }));
  } else if (assets.includes(request.url)) {
    event.respondWith(caches.open(name).then((cache) => cache.match(request, { ignoreVary: true }))
      .then((response) => response || fetch(request)));
  }
});
