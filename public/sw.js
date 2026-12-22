// Täysi service worker — kaksi tehtävää:
//  1) Tekee sovelluksesta desktop/mobiili-asennettavan (vaatii fetch-käsittelijän).
//  2) Antaa aidon offline-pelin: appishell välimuistissa (peli on jo muutenkin
//     puhdas paikallistila, ei verkkopyyntöjä pelin aikana).
//
// Strategia:
//  - navigointi (HTML): network-first → offline-fallback välimuistin '/'.
//  - muut same-origin GET (assetit, ikonit): cache-first, täydennä
//    välimuistia onnistuneilla vastauksilla. Kestää hashatut tiedostonimet.
//
// CACHE-versio bumpataan kun offline-logiikka muuttuu → vanhat puhdistetaan.
const CACHE = "taysi-v1";
// Kielimanifestit mukana, jotta asennusnimi seuraa kieltä myös offline (strings.ts › manifestHref).
const APP_SHELL = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/manifest.sv.webmanifest",
  "/manifest.en.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    precache().then(() => self.skipWaiting())
  );
});

// Ensimmäinen avaus ei kulje SW:n kautta, joten sivun lataamat hashatut assetit jäisivät
// tallentamatta ja offline-avaus olisi tyhjä ruutu toiseen verkkokäyntiin asti (mitattu
// 22.12.2026). Nimet luetaan tallennetusta sivusta, koska ne vaihtuvat joka buildissa.
async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(APP_SHELL);
  const html = await (await cache.match("/index.html")).text();
  await cache.addAll([...new Set(html.match(/\/assets\/[^"']+/g) || [])]);
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigointi → network-first, offline-fallback appishelliin.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("/index.html", copy));
          return res;
        })
        .catch(() => caches.match("/index.html").then((r) => r || caches.match("/")))
    );
    return;
  }

  // Muut resurssit → cache-first.
  event.respondWith(
    caches.match(req, { ignoreVary: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
