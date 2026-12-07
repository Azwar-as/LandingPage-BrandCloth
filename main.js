// DUMMY: semua nama, warna, harga dan stok di bawah adalah contoh. Ganti dengan data asli.
// shape = siluet placeholder (tee, long, hood, jacket, pants, cap, tote). Ganti dengan foto saat aset ada.
const PRODUCTS = [
  { id: 'p1', name: 'Jaket Kerja Teplok', color: 'Jelaga', cat: 'outerwear', price: 689000, shape: 'jacket', tint: '#3B342A', bg: '#D9CFBB', badge: 'Baru', sizes: { S: 1, M: 1, L: 1, XL: 0 } },
  { id: 'p2', name: 'Kaos Tebal Kafan', color: 'Putih Gading', cat: 'kaos', price: 249000, shape: 'tee', tint: '#F3EDE0', bg: '#B9AC93', badge: 'Baru', sizes: { S: 1, M: 1, L: 1, XL: 1 } },
  { id: 'p3', name: 'Hoodie Pasar Malam', color: 'Arang', cat: 'outerwear', price: 549000, shape: 'hood', tint: '#2B2925', bg: '#CFC6B2', sizes: { S: 0, M: 1, L: 1, XL: 1 } },
  { id: 'p4', name: 'Lengan Panjang Teplok', color: 'Marun', cat: 'lengan', price: 329000, shape: 'long', tint: '#6B2A20', bg: '#DDD3C0', badge: 'Restock', sizes: { S: 1, M: 1, L: 1, XL: 1 } },
  { id: 'p5', name: 'Celana Kerja Kayu', color: 'Cokelat Tua', cat: 'celana', price: 459000, shape: 'pants', tint: '#5A4632', bg: '#E2D9C6', sizes: { S: 1, M: 1, L: 0, XL: 1 } },
  { id: 'p6', name: 'Kaos Grafis Rumah Abu', color: 'Abu Pudar', cat: 'kaos', price: 269000, shape: 'tee', tint: '#7E7A72', bg: '#E4DBC8', sizes: { S: 0, M: 0, L: 0, XL: 0 } },
  { id: 'p7', name: 'Topi Enam Panel', color: 'Hijau Lumut', cat: 'aksesori', price: 189000, shape: 'cap', tint: '#3E4A33', bg: '#D6CCB5', sizes: { 'All': 1 } },
  { id: 'p8', name: 'Tas Kanvas Arsip', color: 'Natural', cat: 'aksesori', price: 159000, shape: 'tote', tint: '#CDBE9C', bg: '#56504A', sizes: { 'All': 1 } },
];

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- grid produk ---------- */
const grid = $('[data-grid]');

function garment(p, cls = '') {
  return `<svg class="ph__garment ${cls}" style="color:${p.tint}" aria-hidden="true"><use href="#g-${p.shape}"/></svg>`;
}

function card(p) {
  const soldOut = Object.values(p.sizes).every((v) => !v);
  const badge = soldOut
    ? '<span class="badge badge--soldout">Habis</span>'
    : p.badge ? `<span class="badge">${p.badge}</span>` : '';
  const sizes = Object.entries(p.sizes).map(([s, ok]) =>
    `<button type="button" class="size" data-add="${p.id}" data-size="${s}" ${ok ? '' : 'disabled'}
       aria-label="Tambah ${p.name} ukuran ${s === 'All' ? 'satu ukuran' : s} ke keranjang${ok ? '' : ', habis'}">${s === 'All' ? 'Satu ukuran' : s}</button>`
  ).join('');
  return `
    <li class="card${soldOut ? ' is-soldout' : ''}" data-cat="${p.cat}">
      <div class="card__media ph" style="background-color:${p.bg}">
        ${garment(p)}${badge}
      </div>
      <div class="card__info">
        <h3 class="card__name">${p.name}<span class="card__color">${p.color}</span></h3>
        <span class="card__price">${rupiah(p.price)}</span>
      </div>
      <div class="sizes" role="group" aria-label="Pilih ukuran ${p.name}">
        ${soldOut ? '<span class="sizes__hint">Habis. Tidak dicetak ulang.</span>' : sizes}
      </div>
    </li>`;
}

function renderGrid(filter = 'semua') {
  const list = filter === 'semua' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);
  grid.innerHTML = list.length
    ? list.map(card).join('')
    : '<li class="sizes__hint">Belum ada produk di kategori ini.</li>';
}

function setFilter(filter) {
  $$('[data-filter]').forEach((b) => {
    const on = b.dataset.filter === filter;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on);
  });
  renderGrid(filter);
}

$$('[data-filter]').forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter)));
$$('[data-jump]').forEach((a) => a.addEventListener('click', () => setFilter(a.dataset.jump)));
renderGrid();

/* ---------- keranjang ---------- */
const CART_KEY = 'senjakala-cart';
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { cart = []; }

const cartList = $('[data-cart-list]');
const cartEmpty = $('[data-cart-empty]');
const cartFoot = $('[data-cart-foot]');

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
}

function renderCart() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const total = cart.reduce((n, i) => n + i.qty * (PRODUCTS.find((p) => p.id === i.id)?.price || 0), 0);
  $$('[data-cart-count]').forEach((el) => (el.textContent = count));
  $('.cart-btn').setAttribute('aria-label', `Keranjang, ${count} barang`);
  $('[data-cart-total]').textContent = rupiah(total);

  cartEmpty.hidden = cart.length > 0;
  cartFoot.hidden = cart.length === 0;
  cartList.innerHTML = cart.map((item, idx) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    if (!p) return '';
    const size = item.size === 'All' ? 'Satu ukuran' : `Ukuran ${item.size}`;
    return `
      <li class="cart-item">
        <div class="cart-item__media ph" style="background-color:${p.bg}">${garment(p)}</div>
        <div>
          <p class="cart-item__name">${p.name}</p>
          <p class="cart-item__meta">${p.color} · ${size}</p>
          <div class="qty">
            <button type="button" data-qty="${idx}" data-d="-1" aria-label="Kurangi jumlah ${p.name}">−</button>
            <span aria-live="polite">${item.qty}</span>
            <button type="button" data-qty="${idx}" data-d="1" aria-label="Tambah jumlah ${p.name}">+</button>
          </div>
        </div>
        <div class="cart-item__side">
          <span>${rupiah(p.price * item.qty)}</span>
          <button type="button" class="link-btn" data-remove="${idx}">Hapus</button>
        </div>
      </li>`;
  }).join('');
}

function addToCart(id, size) {
  const found = cart.find((i) => i.id === id && i.size === size);
  if (found) found.qty += 1;
  else cart.push({ id, size, qty: 1 });
  saveCart();
  renderCart();
  const p = PRODUCTS.find((x) => x.id === id);
  toast(`${p.name} (${size === 'All' ? 'satu ukuran' : size}) masuk keranjang`);
}

grid.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (b && !b.disabled) addToCart(b.dataset.add, b.dataset.size);
});

cartList.addEventListener('click', (e) => {
  const q = e.target.closest('[data-qty]');
  const r = e.target.closest('[data-remove]');
  if (q) {
    const i = cart[+q.dataset.qty];
    i.qty += +q.dataset.d;
    if (i.qty < 1) cart.splice(+q.dataset.qty, 1);
  } else if (r) {
    cart.splice(+r.dataset.remove, 1);
  } else return;
  saveCart();
  renderCart();
  // jaga fokus tetap di dalam drawer setelah render ulang
  (cartList.querySelector('button') || $('#cart [data-close]')).focus();
});

$('[data-checkout]').addEventListener('click', () => {
  $('.cart-note').textContent = 'Prototipe: checkout belum terhubung ke pembayaran.';
});
renderCart();

/* ---------- drawer (dialog) ---------- */
$$('[data-open]').forEach((b) =>
  b.addEventListener('click', () => $('#' + b.dataset.open).showModal())
);
$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-close]')) d.close();
  });
});

/* ---------- newsletter ---------- */
const form = $('.nl-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = form.email;
  const msg = $('#nl-msg');
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  input.setAttribute('aria-invalid', !ok);
  msg.className = 'nl-form__msg ' + (ok ? 'is-ok' : 'is-error');
  msg.textContent = ok
    ? 'Terdaftar. Email pertama datang sehari sebelum rilisan berikutnya.'
    : 'Alamat email belum lengkap. Contoh: nama@email.com';
  if (ok) form.reset();
  else input.focus();
});

/* ---------- toast ---------- */
let toastTimer;
function toast(text) {
  const t = $('[data-toast]');
  t.textContent = text;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2600);
}
