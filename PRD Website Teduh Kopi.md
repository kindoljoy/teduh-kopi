# PRD Website Teduh Kopi

Dec 18, 2026 · @Rizqi

## Ringkasan

Website satu halaman untuk Teduh Kopi, coffee shop fiktif dengan 3 cabang di Yogyakarta, dibuat sebagai proyek portofolio. Tujuannya membuat orang yang menemukan Teduh Kopi di Instagram atau Google Maps tahu menunya, memilih cabang terdekat, lalu datang atau memesan lewat WhatsApp.

Gaya visualnya hangat tapi modern: coklat espresso, krem, dan terakota, dengan tipografi sans-serif tebal dan hero gelap yang berpusat di tengah. Semua konten bertanda dummy.

Acuan desain: [Website Teduh Kopi](https://claude.ai/artifact/FiKbb5b92gbLbePKgXn97K).

## Tujuan dan metrik

| Tujuan | Metrik | Target (usulan) |
| --- | --- | --- |
| Mendatangkan pengunjung ke cabang | Klik “Petunjuk arah” per bulan | Naik tiap bulan |
| Menjual pesanan antar | Klik “Pesan via WhatsApp” per bulan | Naik tiap bulan |
| Menu mudah dijelajahi | % pengunjung yang memakai filter menu | ≥ 30% |
| Cepat dibuka di HP | Skor PageSpeed mobile | ≥ 85 |

## Target pengguna

| Persona | Kebutuhan | Yang dicari di website |
| --- | --- | --- |
| Mahasiswa (18–24 tahun) | Tempat nugas yang nyaman dan terjangkau | Harga menu, Wi-Fi, colokan, jam buka sampai malam |
| Pekerja muda (24–32 tahun) | Kopi enak dekat kantor, kadang pesan antar | Cabang terdekat, menu andalan, pesan via WhatsApp |
| Wisatawan di Yogyakarta | Coffee shop khas lokal untuk dikunjungi | Foto suasana, alamat, petunjuk arah |

## Ruang lingkup

**Termasuk di v1**

- Landing page satu halaman dengan 8 seksi
- Menu interaktif dengan filter kategori
- Daftar 3 cabang dengan jam buka, fasilitas, dan tautan Google Maps
- Tombol pesan via WhatsApp per cabang
- Responsif, SEO lokal dasar, Google Analytics

**Tidak termasuk (kandidat v2)**

- Pemesanan dan pembayaran online
- Program loyalitas atau poin member
- Reservasi meja
- Versi bahasa Inggris

## Kebutuhan fungsional

Halaman terdiri dari 8 seksi; tombol ajakan utama adalah “Lihat Menu” dan “Cari Cabang”. P0 wajib saat rilis, P1 sebaiknya ada.

| No | Seksi | Isi dan perilaku | Prioritas |
| --- | --- | --- | --- |
| 1 | Header | Logo, menu (Menu, Cerita, Suasana, Cabang), tombol “Pesan Sekarang”; menyatu dengan latar gelap hero; hamburger di HP | P0 |
| 2 | Hero | Latar espresso gelap, teks rata tengah: label, judul, subjudul, tombol “Lihat Menu” dan “Cari Cabang”, 3 angka singkat (3 cabang, buka s.d. 00.00, mulai Rp18rb). Di bawahnya foto lebar dengan lencana bulat berputar “Disangrai sendiri · Sejak 2019”, foto biji kopi bundar, dan kartu menu signature. Ditutup pita terakota berisi nama menu yang bergulir pelan | P0 |
| 3 | Menu andalan | 3 kartu signature dengan foto, deskripsi rasa, harga | P0 |
| 4 | Menu lengkap | Daftar menu dengan filter kategori (detail di bagian berikut) | P0 |
| 5 | Cerita | Asal biji kopi, foto barista, 3 nilai usaha | P1 |
| 6 | Suasana | Galeri 6 foto interior dan fasilitas (Wi-Fi, colokan, mushola) | P1 |
| 7 | Cabang | 3 kartu cabang: alamat, jam buka, fasilitas, tombol “Petunjuk arah” dan “Pesan via WhatsApp” | P0 |
| 8 | Footer | Logo, Instagram, email, hak cipta (jam buka tercantum per cabang) | P0 |

## Menu interaktif

Menu lengkap tampil sebagai daftar yang bisa difilter tanpa memuat ulang halaman.

1. Tab kategori: Semua, Kopi, Non-Kopi, Makanan. “Semua” terpilih secara bawaan.
2. Memilih tab langsung menyaring daftar; tab aktif berwarna terakota.
3. Setiap item menampilkan nama, deskripsi satu baris, harga, dan label opsional (Signature, Baru).
4. Di HP, tab bisa digeser ke samping dan daftar tampil satu kolom.

**Aturan**

- Data menu disimpan di satu file (JSON atau CMS), sehingga harga cukup diubah di satu tempat.
- Harga dalam Rupiah tanpa desimal, contoh Rp28.000.
- Pemilihan tab dicatat sebagai event di Analytics.

## Kebutuhan non-fungsional

| Aspek | Kebutuhan |
| --- | --- |
| Kecepatan | Terbuka < 3 detik di 4G; foto WebP dengan lazy load |
| Responsif | Rapi di lebar 360–1440 px; tombol minimal 44 px |
| SEO lokal | Data terstruktur CafeOrCoffeeShop per cabang, tertaut ke Google Business Profile |
| Aksesibilitas | Kontras teks minimal 4.5:1, teks alternatif foto, navigasi keyboard, animasi lencana dan pita berhenti jika pengguna mengaktifkan pengaturan kurangi gerakan |
| Gaya visual | Espresso #3B2A20, espresso gelap #2A1D16 (hero), krem #F4ECE1, terakota #C4643A; judul Space Grotesk, isi Inter |

## Konten website

Semua konten di bawah adalah dummy untuk usaha fiktif; alamat dan nomor kontak tidak nyata.

### Identitas

| Item | Isi |
| --- | --- |
| Nama | Teduh Kopi |
| Tagline | Tempat Berteduh, Secangkir Demi Secangkir |
| Kota | Yogyakarta, berdiri 2019 |
| Logo | Wordmark “teduh.” huruf kecil (Space Grotesk tebal) dengan titik berwarna terakota |
| Instagram | @teduhkopi.jogja |
| WhatsApp | +62 812-0000-1111 |

### Cerita

Teduh Kopi dimulai dari gerobak kopi di dekat kampus pada 2019. Kami menyeduh biji arabika dari petani Menoreh dan Kintamani yang kami kunjungi sendiri, disangrai kecil-kecilan setiap minggu. Sekarang ada tiga cabang, tetapi niatnya sama: tempat berteduh untuk nugas, ngobrol, atau sekadar diam sebentar.

### Menu

| Nama | Kategori | Deskripsi | Harga | Label |
| --- | --- | --- | --- | --- |
| Es Kopi Teduh | Kopi | Espresso, susu segar, gula aren Kulon Progo | Rp24.000 | Signature |
| Kopi Tubruk Menoreh | Kopi | Arabika Menoreh diseduh tubruk, aroma cokelat | Rp18.000 |  |
| Manual Brew V60 | Kopi | Pilihan biji single origin minggu ini | Rp30.000 |  |
| Cappuccino | Kopi | Espresso, susu, foam tebal | Rp28.000 |  |
| Es Kopi Pandan | Kopi | Espresso, susu, sirup pandan buatan sendiri | Rp27.000 | Baru |
| Matcha Latte | Non-Kopi | Matcha Jepang dan susu segar | Rp29.000 |  |
| Cokelat Rempah | Non-Kopi | Cokelat hitam, kayu manis, jahe | Rp26.000 | Signature |
| Teh Telang Lemon | Non-Kopi | Teh bunga telang, perasan lemon | Rp20.000 |  |
| Roti Bakar Srikaya | Makanan | Roti tebal, srikaya pandan, mentega | Rp22.000 |  |
| Nasi Goreng Teduh | Makanan | Nasi goreng kampung, telur, kerupuk | Rp32.000 | Signature |
| Pisang Goreng Keju | Makanan | Pisang kepok, keju, susu kental manis | Rp20.000 |  |

### Cabang

| Cabang | Alamat (dummy) | Jam buka | Fasilitas |
| --- | --- | --- | --- |
| Kaliurang | Jl. Contoh Kaliurang Km 5 No. 10 | 08.00–23.00 | Wi-Fi, colokan tiap meja, mushola, area outdoor |
| Prawirotaman | Jl. Contoh Prawirotaman No. 21 | 07.00–22.00 | Wi-Fi, taman belakang, ramah hewan |
| Kotabaru | Jl. Contoh Suroto No. 8 | 09.00–00.00 | Wi-Fi, ruang meeting 8 orang, mushola |

### Foto (stok Unsplash/Pexels)

| Posisi | Kata kunci | Jumlah |
| --- | --- | --- |
| Hero | iced coffee close up, latte art | 1 |
| Menu andalan | iced coffee palm sugar, hot chocolate, fried rice | 3 |
| Cerita | barista pouring, coffee beans roasting | 1 |
| Suasana | cozy coffee shop interior, cafe garden | 6 |

## Timeline

Perkiraan pengerjaan 5 minggu, satu minggu lebih singkat dari proyek katering karena tidak ada kalkulator.

*Diagram: Website Teduh Kopi siap rilis dalam 5 minggu (Rencana kerja · 5 fase, 2 titik persetujuan)*

Rilis dilakukan setelah halaman lolos uji di HP dan skor PageSpeed mobile mencapai target.
