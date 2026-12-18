# Website Teduh Kopi

Landing page satu halaman untuk Teduh Kopi (usaha fiktif, proyek portofolio). Dibangun dari `PRD Website Teduh Kopi.md` dengan HTML, CSS, dan JavaScript biasa, tanpa build step.

## Struktur

```
index.html        8 seksi: header, hero, menu andalan, menu lengkap, cerita, suasana, cabang, footer
css/style.css     gaya, responsif 360–1440 px, reduced motion
js/main.js        hamburger, filter menu, harga dari JSON, event Analytics
data/menu.json    satu-satunya sumber data menu dan harga
```

## Menjalankan

Menu dimuat dengan `fetch`, jadi halaman harus dibuka lewat server (bukan klik dua kali file):

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Lalu buka http://127.0.0.1:8080.

## Mengubah konten

- **Harga/menu**: edit `data/menu.json`. Daftar menu, harga di hero, kartu menu andalan, dan "mulai RpX" ikut berubah.
- **Google Analytics**: isi `GA_MEASUREMENT_ID` di `js/main.js`. Event yang dikirim: `filter_menu` (kategori), `petunjuk_arah` dan `pesan_whatsapp` (cabang). Selama kosong, event hanya ditulis ke console.
- **SEO lokal**: data terstruktur `CafeOrCoffeeShop` per cabang ada di `<head>` `index.html`; ganti URL `sameAs` `g.page/GANTI-DENGAN-...` dengan profil Google Business tiap cabang.
- **Foto**: dimuat dari Unsplash dalam format WebP dengan lazy load. Untuk rilis, sebaiknya unduh dan simpan sendiri di folder `img/`.
