/* Menyimpan tampilan aplikasi supaya bisa dibuka tanpa internet. Data keuangan tidak lewat sini. */
const NAMA = 'catatan-uang-v13';
const BERKAS = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'qr.js'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(NAMA).then(c => c.addAll(BERKAS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('catatan-uang-') && k !== NAMA).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const font = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (u.origin !== location.origin && !font) return;
  const simpan = res => { if (res.ok || res.type === 'opaque') { const k = res.clone(); e.waitUntil(caches.open(NAMA).then(c => c.put(r.mode === 'navigate' ? './' : r, k))); } return res; };
  if (font) { e.respondWith(caches.match(r).then(c => c || fetch(r).then(simpan))); return; }
  /* berkas sendiri: ambil yang terbaru dulu, pakai simpanan kalau lambat atau offline */
  e.respondWith(new Promise((ok, no) => {
    const lama = () => caches.match(r.mode === 'navigate' ? './' : r);
    let selesai = false; const beri = x => { if (!selesai && x) { selesai = true; ok(x); } };
    const t = setTimeout(() => lama().then(beri), 3000);
    fetch(r).then(simpan).then(x => { clearTimeout(t); beri(x); }, err => { clearTimeout(t); lama().then(x => x ? beri(x) : no(err)); });
  }));
});
