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

const LOOKS = [
  { no: '01', title: 'Hoodie Jelaga, Celana Kerja Kayu', shape: 'hood', tint: '#3B342A', items: ['hoodie-pasar', 'celana-kayu'], tall: true },
  { no: '02', title: 'Lengan Panjang Marun', shape: 'long', tint: '#6B2A20', items: ['lp-teplok'] },
  { no: '03', title: 'Kaos Kafan', shape: 'tee', tint: '#D8CDB6', items: ['kaos-kafan'] },
  { no: '04', title: 'Jaket Kerja Teplok', shape: 'jacket', tint: '#2E2A24', items: ['jaket-teplok', 'sweat-kabut'], tall: true },
  { no: '05', title: 'Kemeja Kerja Hitam', shape: 'shirt', tint: '#1E1C19', items: ['kemeja-hitam', 'celana-kayu'] },
  { no: '06', title: 'Topi Lumut, Tas Arsip', shape: 'cap', tint: '#3E4A33', items: ['topi-lumut', 'tas-arsip'] },
];

const ARCHIVE = [
  { no: '07', name: 'Lampu Teplok', season: 'Musim Hujan', status: 'Tersedia', live: true, text: 'Warna jelaga, kayu tua, dan kain yang menguning. Dipotret di rumah kayu saat listrik padam.' },
  { no: '06', name: 'Pasar Malam', season: 'Musim Kemarau', status: 'Sisa sedikit', text: 'Grafis dari papan nama warung tenda dan lampu bohlam yang tergantung di kabel.' },
  { no: '05', name: 'Rumah Abu', season: 'Musim Hujan', status: 'Habis', text: 'Palet abu dan putih pudar. Rilisan pertama dengan kaos berbahan lebih tebal.' },
  { no: '04', name: 'Kabut Pagi', season: 'Musim Kemarau', status: 'Habis', text: 'Sweatpants dan atasan lengan panjang dalam warna abu kebiruan.' },
  { no: '03', name: 'Stasiun Lama', season: 'Musim Hujan', status: 'Habis', text: 'Jaket kanvas pertama kami, terinspirasi seragam petugas stasiun.' },
];
