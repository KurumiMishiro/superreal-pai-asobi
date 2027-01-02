const CACHE = 'superreal-site-v24-b0cf79424d57-r1';
const ASSETS = [
  "./",
  "./index.html",
  "./.nojekyll",
  "./CREDITS.txt",
  "./LICENSE",
  "./LICENSE.txt",
  "./README.md",
  "./assets/index-BbgwjBr3.css",
  "./assets/index-dFtRuaR3.js",
  "./assets/ios-CMForHf2.js",
  "./assets/match-B8rJ-MY8.css",
  "./assets/match-BWdPBafZ.js",
  "./assets/meshopt_decoder.module-CkuQsJa_.js",
  "./assets/modulepreload-polyfill-B5Qt9EMX.js",
  "./assets/play-Brd_Y_G2.css",
  "./assets/play-CjcwpwBz.js",
  "./assets/sandbox-z2a8o4PG.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./manifest.json",
  "./match.html",
  "./models/HANDS_LICENSE.txt",
  "./models/hand_l.glb",
  "./models/hand_r.glb",
  "./play.html",
  "./tiles/yukito/01_m1.png",
  "./tiles/yukito/02_m2.png",
  "./tiles/yukito/03_m3.png",
  "./tiles/yukito/04_m4.png",
  "./tiles/yukito/05_m5.png",
  "./tiles/yukito/06_m6.png",
  "./tiles/yukito/07_m7.png",
  "./tiles/yukito/08_m8.png",
  "./tiles/yukito/09_m9.png",
  "./tiles/yukito/10_p1.png",
  "./tiles/yukito/11_p2.png",
  "./tiles/yukito/12_p3.png",
  "./tiles/yukito/13_p4.png",
  "./tiles/yukito/14_p5.png",
  "./tiles/yukito/15_p6.png",
  "./tiles/yukito/16_p7.png",
  "./tiles/yukito/17_p8.png",
  "./tiles/yukito/18_p9.png",
  "./tiles/yukito/19_s1.png",
  "./tiles/yukito/20_s2.png",
  "./tiles/yukito/21_s3.png",
  "./tiles/yukito/22_s4.png",
  "./tiles/yukito/23_s5.png",
  "./tiles/yukito/24_s6.png",
  "./tiles/yukito/25_s7.png",
  "./tiles/yukito/26_s8.png",
  "./tiles/yukito/27_s9.png",
  "./tiles/yukito/28_east.png",
  "./tiles/yukito/29_south.png",
  "./tiles/yukito/30_west.png",
  "./tiles/yukito/31_north.png",
  "./tiles/yukito/32_haku.png",
  "./tiles/yukito/33_hatsu.png",
  "./tiles/yukito/34_chun.png",
  "./tiles/yukito/CREDITS.txt",
  "./tiles/yukito/LICENSE.txt",
  "./はじめに.txt"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(hit => {
    if (hit) return hit;
    return fetch(event.request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match('./index.html'));
  }));
});
