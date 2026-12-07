// DUMMY: semua data di file ini adalah contoh. Ganti dengan data asli.
// shape = siluet placeholder (tee, long, shirt, hood, jacket, pants, cap, tote). Ganti dengan foto saat aset ada.
// Urutan array = urutan rilis (paling atas = paling baru).
const PRODUCTS = [
  { id: 'jaket-teplok', name: 'Jaket Kerja Teplok', color: 'Jelaga', cat: 'outerwear', price: 689000, shape: 'jacket', tint: '#3B342A', bg: '#D9CFBB', badge: 'Baru', sizes: { S: 1, M: 1, L: 1, XL: 0 } },
  { id: 'kaos-kafan', name: 'Kaos Tebal Kafan', color: 'Putih Gading', cat: 'kaos', price: 249000, shape: 'tee', tint: '#FBF8F1', bg: '#B9AC93', badge: 'Baru', sizes: { S: 1, M: 1, L: 1, XL: 1 } },
  { id: 'kemeja-hitam', name: 'Kemeja Kerja', color: 'Hitam', cat: 'lengan', price: 389000, shape: 'shirt', tint: '#22201C', bg: '#E2D9C6', badge: 'Restock', sizes: { S: 0, M: 1, L: 1, XL: 0 } },
  { id: 'hoodie-pasar', name: 'Hoodie Pasar Malam', color: 'Arang', cat: 'outerwear', price: 549000, shape: 'hood', tint: '#2B2925', bg: '#CFC6B2', sizes: { S: 0, M: 1, L: 1, XL: 1 } },
  { id: 'lp-teplok', name: 'Lengan Panjang Teplok', color: 'Marun', cat: 'lengan', price: 329000, shape: 'long', tint: '#6B2A20', bg: '#DDD3C0', sizes: { S: 1, M: 1, L: 1, XL: 1 } },
  { id: 'celana-kayu', name: 'Celana Kerja Kayu', color: 'Cokelat Tua', cat: 'celana', price: 459000, shape: 'pants', tint: '#5A4632', bg: '#E2D9C6', sizes: { S: 1, M: 1, L: 0, XL: 1 } },
  { id: 'kaos-pasar', name: 'Kaos Grafis Pasar Malam', color: 'Hitam Pudar', cat: 'kaos', price: 269000, shape: 'tee', tint: '#34312C', bg: '#D6CCB5', sizes: { S: 1, M: 0, L: 1, XL: 1 } },
  { id: 'sweat-kabut', name: 'Sweatpants Kabut', color: 'Abu Kabut', cat: 'celana', price: 399000, shape: 'pants', tint: '#8C877D', bg: '#E4DBC8', sizes: { S: 1, M: 1, L: 1, XL: 0 } },
  { id: 'topi-lumut', name: 'Topi Enam Panel', color: 'Hijau Lumut', cat: 'aksesori', price: 189000, shape: 'cap', tint: '#3E4A33', bg: '#D6CCB5', sizes: { All: 1 } },
  { id: 'tas-arsip', name: 'Tas Kanvas Arsip', color: 'Natural', cat: 'aksesori', price: 159000, shape: 'tote', tint: '#C2AE84', bg: '#56504A', sizes: { All: 1 } },
  { id: 'kaos-rumah-abu', name: 'Kaos Grafis Rumah Abu', color: 'Abu Pudar', cat: 'kaos', price: 269000, shape: 'tee', tint: '#7E7A72', bg: '#E4DBC8', sizes: { S: 0, M: 0, L: 0, XL: 0 } },
  { id: 'jaket-stasiun', name: 'Jaket Kanvas Stasiun', color: 'Hijau Zaitun', cat: 'outerwear', price: 729000, shape: 'jacket', tint: '#4B4A33', bg: '#DDD3C0', sizes: { S: 0, M: 0, L: 0, XL: 0 } },
];

const CATEGORIES = [
  { id: 'semua', name: 'Semua' },
  { id: 'outerwear', name: 'Outerwear' },
  { id: 'kaos', name: 'Kaos' },
  { id: 'lengan', name: 'Lengan Panjang' },
  { id: 'celana', name: 'Celana' },
  { id: 'aksesori', name: 'Topi & Tas' },
];

// Teks deskripsi per kategori (placeholder sampai ada deskripsi per produk)
const DESC = {
  outerwear: 'Lapisan luar berbahan tebal dengan potongan longgar dan bahu turun. Dibuat untuk dipakai berlapis di musim hujan, dan makin lentur setelah beberapa kali cuci.',
  kaos: 'Kaos berbahan tebal dengan kerah rib rapat yang tidak melar. Potongan boxy, panjang badan sedikit di bawah pinggang.',
  lengan: 'Atasan lengan panjang dengan potongan lurus. Ujung lengan dijahit rangkap supaya tetap rapi saat digulung.',
  celana: 'Celana berpotongan lurus dan longgar di paha, dengan pinggang yang nyaman dipakai seharian.',
  aksesori: 'Pelengkap dari kanvas tebal, dijahit rangkap di titik-titik yang paling sering menahan beban.',
};

// Lookbook ala referensi: deretan foto tanpa caption. type 'photo' atau 'poster'.
// ratio = rasio foto (lebar/tinggi). g = siluet placeholder [bentuk, warna]. items = produk yang dipakai.
const LOOKS = [
  { type: 'photo', ratio: '4/5', bg: '#8E8E8E', g: [['hood', '#2B2925']], items: ['hoodie-pasar', 'celana-kayu'] },
  { type: 'photo', ratio: '3/4', bg: '#B5B5B5', g: [['long', '#6B2A20']], items: ['lp-teplok'] },
  { type: 'poster', ratio: '4/5', big: 'Arsip 07', small: ['Senjakala', 'Lampu Teplok'] },
  { type: 'photo', ratio: '2/3', bg: '#6E6E6E', g: [['tee', '#FBF8F1']], items: ['kaos-kafan'] },
  { type: 'photo', ratio: '1/1', bg: '#D3D3D3', g: [['cap', '#3E4A33'], ['tote', '#C2AE84']], items: ['topi-lumut', 'tas-arsip'] },
  { type: 'photo', ratio: '3/4', bg: '#9C9C9C', g: [['jacket', '#3B342A']], items: ['jaket-teplok'] },
  { type: 'poster', ratio: '1/1', big: 'Restock', small: ['Kemeja kerja hitam', 'M & L'] },
  { type: 'photo', ratio: '4/5', bg: '#7A7A7A', g: [['shirt', '#1E1C19']], items: ['kemeja-hitam'] },
  { type: 'photo', ratio: '3/2', bg: '#C4C4C4', g: [['jacket', '#3B342A'], ['hood', '#2B2925'], ['pants', '#5A4632']], items: ['jaket-teplok', 'hoodie-pasar', 'celana-kayu'] },
  { type: 'photo', ratio: '3/4', bg: '#5E5E5E', g: [['pants', '#8C877D']], items: ['sweat-kabut'] },
  { type: 'photo', ratio: '2/3', bg: '#A8A8A8', g: [['tee', '#34312C']], items: ['kaos-pasar'] },
  { type: 'poster', ratio: '4/5', big: 'Pasar Malam', small: ['Senjakala', 'Arsip 06'] },
  { type: 'photo', ratio: '4/5', bg: '#8A8A8A', g: [['long', '#6B2A20'], ['pants', '#5A4632']], items: ['lp-teplok', 'celana-kayu'] },
  { type: 'photo', ratio: '1/1', bg: '#BDBDBD', g: [['hood', '#2B2925']], items: ['hoodie-pasar'] },
  { type: 'photo', ratio: '3/4', bg: '#6A6A6A', g: [['shirt', '#1E1C19'], ['pants', '#8C877D']], items: ['kemeja-hitam', 'sweat-kabut'] },
  { type: 'photo', ratio: '2/3', bg: '#9A9A9A', g: [['jacket', '#2E2A24']], items: ['jaket-teplok'] },
  { type: 'poster', ratio: '2/3', big: 'Rilis', small: ['Arsip 07', '[Tanggal rilis]'] },
  { type: 'photo', ratio: '4/5', bg: '#B0B0B0', g: [['tee', '#FBF8F1'], ['cap', '#3E4A33']], items: ['kaos-kafan', 'topi-lumut'] },
];

// Format mengikuti halaman arsip referensi: foto, jenis, judul, cerita singkat.
// kind: 'koleksi' atau 'kolaborasi'. Nama mitra kolaborasi sengaja dikosongkan: isi dengan mitra asli.
const ARCHIVE = [
  { kind: 'koleksi', no: '07', title: 'Lampu Teplok', status: 'Tersedia', live: true,
    shapes: [['jacket', '#3B342A'], ['long', '#6B2A20'], ['tee', '#FBF8F1']],
    text: 'Warna jelaga, kayu tua, dan kain yang menguning. Dipotret di rumah kayu saat listrik padam. Berisi jaket kerja, kemeja, kaos tebal, dan celana kerja.',
    pieces: '[Jumlah] artikel' },
  { kind: 'kolaborasi', no: 'K2', title: 'Senjakala × [Nama Mitra]', status: 'Habis',
    shapes: [['hood', '#1E1E1E'], ['cap', '#3E4A33'], ['tee', '#2B2925']],
    text: '[Placeholder] Siapa mitranya, dari mana, dan apa yang dibuat bersama. Contoh: dua hoodie dan satu topi bordir yang dirilis untuk ulang tahun mitra.',
    pieces: '[Jumlah] artikel' },
  { kind: 'koleksi', no: '06', title: 'Pasar Malam', status: 'Sisa sedikit',
    shapes: [['tee', '#34312C'], ['hood', '#2B2925'], ['pants', '#5A4632']],
    text: 'Grafis dari papan nama warung tenda dan lampu bohlam yang tergantung di kabel. Kaos grafis dan hoodie berbahan tebal.',
    pieces: '[Jumlah] artikel' },
  { kind: 'kolaborasi', no: 'K1', title: 'Senjakala × [Nama Mitra]', status: 'Habis',
    shapes: [['long', '#22201C'], ['tote', '#C2AE84'], ['tee', '#FBF8F1']],
    text: '[Placeholder] Cerita kolaborasi kedua: latar mitra, isi koleksi, dan alasan kolaborasi ini dibuat.',
    pieces: '[Jumlah] artikel' },
  { kind: 'koleksi', no: '05', title: 'Rumah Abu', status: 'Habis',
    shapes: [['tee', '#7E7A72'], ['long', '#8C877D'], ['pants', '#8C877D']],
    text: 'Palet abu dan putih pudar. Rilisan pertama dengan kaos berbahan lebih tebal.',
    pieces: '[Jumlah] artikel' },
  { kind: 'koleksi', no: '03', title: 'Stasiun Lama', status: 'Habis',
    shapes: [['jacket', '#4B4A33'], ['shirt', '#22201C'], ['cap', '#4B4A33']],
    text: 'Jaket kanvas pertama kami, terinspirasi seragam petugas stasiun.',
    pieces: '[Jumlah] artikel' },
];
