const prefix = "phoenix-shell:" + self.registration.scope + ":";
const name = prefix + "22805cdd7e725cc6";
const fromScope = (file) => new URL(file, self.registration.scope).href;
const index = fromScope("./index.html");
const assets = ["./assets/Scanner-Cp5g9PQC.js","./assets/index-B5rRfxR_.css","./assets/index-m-tZl41m.js","./demo.html","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"].map(fromScope);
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
  const scope = new URL(self.registration.scope);
  const navigation = request.mode === "navigate" && url.origin === scope.origin
    && (url.pathname === scope.pathname || url.pathname === new URL(index).pathname
      || url.pathname === new URL("demo.html", scope).pathname);
  if (navigation || assets.includes(request.url)) {
    event.respondWith(caches.open(name).then((cache) => cache.match(navigation ? index : request))
      .then((response) => response || fetch(request)));
  }
});
