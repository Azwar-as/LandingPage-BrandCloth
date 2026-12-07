# DESIGN.md — Senjakala (brand dummy)

Arah: katalog cetak lama yang dipakai di layar modern. Kertas krem, tinta hitam,
satu aksen merah marun. Huruf serif bergaya letterpress untuk judul, grotesk rapi
untuk semua teks fungsional. Tanpa gradien, tanpa bayangan lembut, sudut tajam.

## Warna (variabel di `styles.css :root`)

| Token        | Nilai     | Peran                                               |
|--------------|-----------|-----------------------------------------------------|
| `--paper`    | `#EFE8DA` | Latar utama halaman                                 |
| `--paper-2`  | `#E4DBC8` | Latar kartu produk, blok sekunder                   |
| `--line`     | `#C9BDA5` | Garis, border, pemisah                              |
| `--ink`      | `#1B1A17` | Teks utama, tombol utama, latar section gelap       |
| `--ink-2`    | `#57524A` | Teks sekunder, keterangan (kontras 6.3:1 di paper)  |
| `--accent`   | `#7A2E21` | Aksen tunggal: label Baru/Restock, hover link       |
| `--success`  | `#3E5A3A` | Pesan berhasil (newsletter, keranjang)              |
| `--error`    | `#A3261B` | Pesan error form                                    |

Tidak ada dark mode. Section gelap (lookbook, footer) memakai `--ink` sebagai
latar dan `--paper` sebagai teks.

## Tipografi

- Display: **IM Fell English** (400, italic). Hanya untuk judul besar dan wordmark.
- Teks & UI: **Archivo** (400, 500, 600).
- Label: Archivo 500, huruf kapital, letter-spacing .14em, 12px.

Skala: 12 / 14 / 16 (body) / 20 / 28 / 40 / 64 / clamp(56px, 9vw, 128px) untuk hero.
Line-height body 1.6, judul 1.0–1.1. Lebar teks maks 64ch.

## Spasi & layout

Skala 8: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Jarak antar section 96px
(64px di ponsel). Lebar konten maks 1440px, padding samping 24px / 40px.

## Bentuk

Radius 0 di semua elemen kecuali chip ukuran (radius 999px). Tanpa bayangan.
Kedalaman lewat garis 1px `--line` dan tekstur grain tipis di seluruh halaman.

## Komponen

- Tombol utama: latar `--ink`, teks `--paper`, kapital. Hover: latar `--accent`.
- Tombol sekunder: garis 1px `--ink`, transparan. Hover: latar `--ink`.
- Tombol quiet: teks bergaris bawah.
- Fokus: outline 2px `--accent`, offset 3px, di semua elemen interaktif.
- Kartu produk: gambar 4:5 di `--paper-2`, nama, harga, chip ukuran.
- Navigasi: wordmark di tengah, menu kiri, utilitas kanan; di ponsel menu jadi drawer.

## Gambar

Belum ada aset. Semua foto diganti placeholder: siluet SVG pakaian di atas latar
berwarna dengan pola halftone, diberi label "Ganti dengan foto". Saat aset ada,
foto produk: latar polos terang, rasio 4:5. Foto kampanye: hitam-putih atau warna
pudar, berbutir.

Ikon: garis 1.5px, digambar inline (SVG), tanpa emoji.
