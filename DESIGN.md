# DESIGN.md — Senjakala (brand dummy)

Arah: toko streetwear lokal. Latar putih bersih, header dan footer hitam pekat,
huruf condensed tebal kapital, foto produk tanpa kotak di latar putih, dan satu
aksen cyan menyala yang hanya muncul di atas hitam. Susunan mengikuti pola situs
referensi (menu kiri, logo tengah, IDR + keranjang + akun kanan; carousel produk;
arsip berupa entri foto + judul + cerita).

## Warna (variabel di `styles.css :root`)

| Token            | Nilai     | Peran                                                        |
|------------------|-----------|--------------------------------------------------------------|
| `--paper`        | `#FFFFFF` | Latar halaman, latar foto produk                             |
| `--paper-2`      | `#F2F2F2` | Latar placeholder foto, tombol carousel kiri, hover          |
| `--line`         | `#E2E2E2` | Garis dan border                                             |
| `--ink`          | `#000000` | Teks, tombol utama, header, footer, label Habis/Stok sedikit |
| `--ink-2`        | `#5C5C5C` | Teks sekunder (6.7:1 di putih)                               |
| `--accent`       | `#0A6E7C` | Aksen di latar terang: label Baru/Restock/Kolaborasi, hover  |
| `--accent-light` | `#00E5FF` | Aksen di latar hitam: judul footer, kata sorotan, badge keranjang |
| `--muted-dark`   | `#A6A6A6` | Teks sekunder di latar hitam                                 |

Cyan tidak pernah dipakai di atas putih (kontrasnya terlalu rendah).

## Tipografi

- Judul: **Bebas Neue**, kapital. Kata sorotan (`<em>`) di latar terang jadi huruf
  bergaris (outline), di latar hitam jadi cyan.
- Teks & UI: **Roboto Condensed** 400 / 500 / 700. Menu, tombol, label: 700 kapital.
- Logo dummy: **Permanent Marker** sedikit miring. Ganti dengan logo asli.

## Komponen

- Header: bar hitam. Desktop: menu kiri, logo tengah, bendera + IDR, keranjang, akun kanan.
  Ponsel: hamburger + logo kiri, keranjang + akun kanan.
- Kartu produk: gambar 1:1 di putih, nama "Produk - Warna" dan harga rata tengah,
  label kiri-bawah, ikon tas+ kanan-bawah untuk tambah cepat (pilih ukuran).
- Carousel: tombol bulat, kiri abu muda, kanan hitam.
- Toko: filter dropdown + "Muat lebih banyak".
- Arsip: entri bergantian foto kiri/kanan, label jenis (Koleksi hitam, Kolaborasi teal),
  judul Bebas besar, satu paragraf, info isi dan status.
- Lookbook: seperti referensi, deretan foto tanpa caption di latar putih (masonry 2/3/4 kolom),
  diselingi poster rilis hitam dengan teks cyan. Klik foto membuka tampilan penuh dengan
  tombol sebelumnya/berikutnya, panah keyboard, dan link ke produk yang dipakai.
- Tentang: seperti referensi (satu gambar company profile), dibuat sebagai satu lembar
  HTML bergaris hitam, lebar maks 960px: sampul hitam dengan logo besar, Siapa kami,
  Cara kami bekerja, kutipan hitam-cyan, Sekilas, Kontak & bantuan (#kontak) + FAQ.
- Footer: hitam, "Temukan kami di Instagram" cyan di tengah, kolom link + newsletter.
- Fokus keyboard: outline 2px teal di latar terang, cyan di latar hitam.

## Bentuk & spasi

Sudut tajam di semua elemen kecuali chip ukuran dan tombol bulat. Tanpa bayangan.
Skala spasi 4/8: 4, 8, 12, 16, 24, 32, 48, 64, 96. Lebar konten maks 1440px.

## Gambar

Belum ada aset: semua foto adalah siluet SVG berlabel "ganti dengan aset".
Saat aset ada: foto produk potongan (cut-out) di latar putih, rasio 1:1.
Foto arsip dan lookbook: foto suasana, rasio 4:3 (arsip) dan 3:4 (lookbook).
