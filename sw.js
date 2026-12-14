// Service worker de Get Your Driver License: deja la app lista para usar sin internet.
// - La página (index.html): primero la red, para que las actualizaciones lleguen enseguida; sin red, la copia guardada.
// - Los demás archivos propios (js, svg, íconos): también primero la red; sin red, la copia guardada.
// - Lo de otros sitios (el servidor de correos de Google) NUNCA se guarda: pasa directo a la red.
// Al cambiar la lista de archivos, sube VERSION.
const VERSION = "gydl-2026-12-14b";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./privacidad.html",
  "./img/tamanos.js", "./contenido.js", "./lecciones.js", "./etapa0.js", "./fundamentos.js", "./senales.js",
  "./maniobras.js", "./compartir.js", "./emergencias.js", "./examen.js", "./simulacro.js", "./escuchar.js",
  "./ilustraciones.js", "./sellos.js",
  "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png",
  "./img/advisory.svg", "./img/bike.svg", "./img/crossbuck.svg", "./img/crossroad.svg", "./img/curve.svg",
  "./img/deer.svg", "./img/dip.svg", "./img/dne.svg", "./img/donotpass.svg", "./img/finesdouble.svg",
  "./img/flagger.svg", "./img/keepright.svg", "./img/laneends.svg", "./img/leftlanemustturn.svg",
  "./img/lowclearance.svg", "./img/merge.svg", "./img/noleftturn.svg", "./img/norightturn.svg",
  "./img/noturnonred.svg", "./img/nouturn.svg", "./img/oneway.svg", "./img/passwithcare.svg",
  "./img/pavementends.svg", "./img/ped.svg", "./img/roadwork.svg", "./img/rradvance.svg", "./img/school.svg",
  "./img/schoolspeed.svg", "./img/signalahead.svg", "./img/slippery.svg", "./img/slowerkeepright.svg",
  "./img/softshoulder.svg", "./img/speedlimit.svg", "./img/stop.svg", "./img/stopahead.svg", "./img/truck.svg",
  "./img/turn.svg", "./img/twoway.svg", "./img/winding.svg", "./img/wrongway.svg", "./img/yield.svg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("gydl-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // correos y otros sitios: sin tocar
  if (req.mode === "navigate") {                             // la página: red primero
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); }
      return r;
    }).catch(() => caches.match("./index.html", { ignoreSearch: true })));
    return;
  }
  // Los demás archivos también van primero a la red: así la página nueva nunca se mezcla con lecciones viejas.
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true })));
});
