const prefix = "phoenix-shell:" + self.registration.scope + ":";
const name = prefix + "47db87b98fd15c7b";
const fromScope = (file) => new URL(file, self.registration.scope).href;
const index = fromScope("./index.html");
const pages = [self.registration.scope, index, ...["demo.html","share.html","phoenix.html","1x.html","app.html"].map(fromScope)];
const assets = ["./1x-icon-192.png","./1x-icon-512.png","./1x.html","./app.html","./assets/Scanner-kHT_PTxT.js","./assets/index-D9wxYUac.css","./assets/index-nsNT3M4Z.js","./demo.html","./index.html","./manifest.webmanifest","./phoenix.html","./share.html"].map(fromScope);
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
