{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const sizeLabel = (s) => (s === 'All' ? 'Satu ukuran' : s);
const isSoldOut = (p) => Object.values(p.sizes).every((v) => !v);
const page = document.body.dataset.page;

/* =========================================================
   Bagian yang sama di semua halaman: ikon, pengumuman,
   header, footer, menu ponsel, keranjang, toast.
   ========================================================= */
const SPRITE = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="g-tee" viewBox="0 0 200 220"><path d="M62 32 86 20q14 16 28 0l24 12 36 30-20 22-14-10v124H62V74l-14 10-20-22z"/><path d="M86 20q14 16 28 0" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/></symbol>
  <symbol id="g-long" viewBox="0 0 200 220"><path d="M62 32 86 20q14 16 28 0l24 12 22 20 22 120-20 5-22-90v111H62V87l-22 90-20-5 22-120z"/><path d="M86 20q14 16 28 0" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/></symbol>
  <symbol id="g-shirt" viewBox="0 0 200 220"><path d="M62 30 84 20l16 12 16-12 22 10 22 22 22 120-20 5-22-90v113H62V87l-22 90-20-5 22-120z"/><path d="M84 20l4 22 12-10 12 10 4-22M100 32v166M70 60h18v16H70z" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2"/></symbol>
  <symbol id="g-hood" viewBox="0 0 200 220"><path d="M62 44q6-36 38-36t38 36l22 10 22 120-20 5-22-90v111H60V89l-22 90-20-5 22-120z"/><path d="M80 44q20 22 40 0M74 150h52v30H74z" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/></symbol>
  <symbol id="g-jacket" viewBox="0 0 200 220"><path d="M60 30 84 18l16 18 16-18 24 12 22 22 22 120-20 5-22-90v111H60V87l-22 90-20-5 22-120z"/><path d="M100 36v162M84 18l6 34 10-16 10 16 6-34" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2"/><g fill="rgba(0,0,0,.35)"><circle cx="108" cy="80" r="3"/><circle cx="108" cy="115" r="3"/><circle cx="108" cy="150" r="3"/></g></symbol>
  <symbol id="g-pants" viewBox="0 0 200 220"><path d="M62 14h76l10 192h-38l-10-124-10 124H52z"/><path d="M62 30h76" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/></symbol>
  <symbol id="g-cap" viewBox="0 0 200 220"><path d="M40 132q0-70 60-70t60 70z"/><path d="M40 132q70-12 146 6 4 12-10 12-66-10-136-8z"/><path d="M100 62v70" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/></symbol>
  <symbol id="g-tote" viewBox="0 0 200 220"><path d="M76 84q0-54 24-54t24 54" fill="none" stroke="currentColor" stroke-width="8"/><path d="M52 82h96l8 122H44z"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
</svg>`;

const NAV = [
  { href: 'toko.html', label: 'Toko', page: 'toko' },
  { href: 'lookbook.html', label: 'Lookbook', page: 'lookbook' },
  { href: 'arsip.html', label: 'Arsip', page: 'arsip' },
  { href: 'tentang.html', label: 'Tentang', page: 'tentang' },
];
const navLinks = NAV.map((n) =>
  `<a href="${n.href}"${n.page === page || (n.page === 'toko' && page === 'produk') ? ' aria-current="page"' : ''}>${n.label}</a>`
).join('');

// DUMMY: isi pengumuman
const ANNOUNCE = ['Rilisan baru: Arsip 07 “Lampu Teplok” — Jumat, 19.00 WIB', 'Restock kemeja kerja hitam ukuran M & L', 'Pengiriman ke seluruh Indonesia'];
const announceItems = (hidden) => ANNOUNCE.map((t) => `<span${hidden ? ' aria-hidden="true"' : ''}>${t}</span><span aria-hidden="true">✦</span>`).join('');

const HEADER = `
<a class="skip" href="#main">Lewati ke konten</a>
<div class="announce" aria-label="Pengumuman"><div class="announce__track">${announceItems(false)}${announceItems(true)}</div></div>
<header class="header">
  <div class="header__inner">
    <button class="icon-btn header__menu" type="button" data-open="menu" aria-label="Buka menu"><svg><use href="#i-menu"/></svg></button>
    <nav class="nav" aria-label="Utama">${navLinks}</nav>
    <a class="wordmark" href="index.html" aria-label="Senjakala, beranda">
      <span class="wordmark__name">Senjakala</span><span class="wordmark__sub">Pakaian &amp; Arsip</span>
    </a>
    <div class="utils">
      <span class="currency" title="Mata uang">IDR</span>
      <a class="icon-btn hide-sm" href="toko.html" aria-label="Cari produk"><svg><use href="#i-search"/></svg></a>
      <button class="icon-btn hide-sm" type="button" aria-label="Akun"><svg><use href="#i-user"/></svg></button>
      <button class="icon-btn cart-btn" type="button" data-open="cart" aria-label="Keranjang, 0 barang">
        <svg><use href="#i-bag"/></svg><span class="cart-count" data-cart-count>0</span>
      </button>
    </div>
  </div>
</header>`;

const FOOTER = `
<section class="newsletter" aria-labelledby="nl-title">
  <div>
    <h2 id="nl-title" class="h2">Kabar sebelum rilis.</h2>
    <p>Satu email per rilisan, sehari sebelum toko dibuka. Tidak lebih.</p>
  </div>
  <form class="nl-form" novalidate>
    <label for="nl-email" class="label">Alamat email</label>
    <div class="nl-form__row">
      <input id="nl-email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" required aria-describedby="nl-msg">
      <button class="btn btn--primary" type="submit">Daftar</button>
    </div>
    <p id="nl-msg" class="nl-form__msg" role="status"></p>
  </form>
</section>
<footer class="footer">
  <div class="footer__top">
    <div class="footer__brand">
      <span class="wordmark__name">Senjakala</span>
      <p>Pakaian &amp; Arsip. [Kota], Indonesia.</p>
    </div>
    <nav aria-label="Belanja"><h3>Belanja</h3>
      <a href="toko.html">Semua produk</a><a href="toko.html#outerwear">Outerwear</a><a href="toko.html#kaos">Kaos</a><a href="arsip.html">Arsip</a>
    </nav>
    <nav aria-label="Bantuan"><h3>Bantuan</h3>
      <a href="tentang.html#kontak">Panduan ukuran</a><a href="tentang.html#kontak">Pengiriman</a><a href="tentang.html#kontak">Penukaran &amp; retur</a><a href="tentang.html#kontak">Kontak</a>
    </nav>
    <nav aria-label="Ikuti"><h3>Ikuti</h3>
      <a href="#">Instagram</a><a href="#">TikTok</a><a href="#">[WhatsApp]</a>
    </nav>
  </div>
  <div class="footer__bottom">
    <span>© 2026 Senjakala. Brand dummy untuk prototipe.</span>
    <span>Harga dalam Rupiah (IDR)</span>
  </div>
</footer>
<dialog class="drawer drawer--left" id="menu" aria-label="Menu">
  <div class="drawer__head">
    <span class="label">Menu</span>
    <button class="icon-btn" type="button" data-close aria-label="Tutup menu"><svg><use href="#i-close"/></svg></button>
  </div>
  <nav class="drawer__nav" aria-label="Menu ponsel"><a href="index.html"${page === 'beranda' ? ' aria-current="page"' : ''}>Beranda</a>${navLinks}</nav>
  <div class="drawer__foot"><a href="#">Akun</a><a href="toko.html">Cari</a></div>
</dialog>
<dialog class="drawer drawer--right" id="cart" aria-labelledby="cart-title">
  <div class="drawer__head">
    <h2 id="cart-title" class="label">Keranjang (<span data-cart-count>0</span>)</h2>
    <button class="icon-btn" type="button" data-close aria-label="Tutup keranjang"><svg><use href="#i-close"/></svg></button>
  </div>
  <ul class="cart-list" data-cart-list></ul>
  <div class="cart-empty" data-cart-empty>
    <p>Keranjang masih kosong.</p>
    <a class="btn btn--secondary" href="toko.html">Lihat semua produk</a>
  </div>
  <div class="drawer__foot" data-cart-foot>
    <div class="cart-total"><span>Subtotal</span><strong data-cart-total>Rp 0</strong></div>
    <p class="cart-note">Ongkir dihitung saat checkout.</p>
    <button class="btn btn--primary btn--block" type="button" data-checkout>Checkout</button>
  </div>
</dialog>
<div class="toast" role="status" aria-live="polite" data-toast></div>`;

document.body.insertAdjacentHTML('afterbegin', SPRITE + HEADER);
document.body.insertAdjacentHTML('beforeend', FOOTER);

/* ---------- kartu produk (dipakai beranda, toko, produk) ---------- */
function garment(p, cls = '') {
  return `<svg class="ph__garment ${cls}" style="color:${p.tint}" aria-hidden="true"><use href="#g-${p.shape}"/></svg>`;
}

function card(p) {
  const soldOut = isSoldOut(p);
  const badge = soldOut ? '<span class="badge badge--soldout">Habis</span>' : p.badge ? `<span class="badge">${p.badge}</span>` : '';
  const sizes = Object.entries(p.sizes).map(([s, ok]) =>
    `<button type="button" class="size" data-add="${p.id}" data-size="${s}" ${ok ? '' : 'disabled'}
      aria-label="Tambah ${p.name} ukuran ${sizeLabel(s)} ke keranjang${ok ? '' : ', habis'}">${sizeLabel(s)}</button>`
  ).join('');
  return `
    <li class="card${soldOut ? ' is-soldout' : ''}">
      <a class="card__link" href="produk.html#${p.id}">
        <div class="card__media ph" style="background-color:${p.bg}">${garment(p)}${badge}</div>
        <div class="card__info">
          <h3 class="card__name">${p.name}<span class="card__color">${p.color}</span></h3>
          <span class="card__price">${rupiah(p.price)}</span>
        </div>
      </a>
      <div class="sizes" role="group" aria-label="Tambah cepat, pilih ukuran ${p.name}">
        ${soldOut ? '<span class="sizes__hint">Habis. Tidak dicetak ulang.</span>' : sizes}
      </div>
    </li>`;
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (b && !b.disabled) addToCart(b.dataset.add, b.dataset.size);
});

/* ---------- keranjang ---------- */
const CART_KEY = 'senjakala-cart';
let cart = [];
try { cart = (JSON.parse(localStorage.getItem(CART_KEY)) || []).filter((i) => byId(i.id)); } catch { cart = []; }
const cartList = $('[data-cart-list]');

function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} }

function renderCart() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const total = cart.reduce((n, i) => n + i.qty * byId(i.id).price, 0);
  $$('[data-cart-count]').forEach((el) => (el.textContent = count));
  $('.cart-btn').setAttribute('aria-label', `Keranjang, ${count} barang`);
  $('[data-cart-total]').textContent = rupiah(total);
  $('[data-cart-empty]').hidden = cart.length > 0;
  $('[data-cart-foot]').hidden = cart.length === 0;
  cartList.innerHTML = cart.map((item, idx) => {
    const p = byId(item.id);
    return `
      <li class="cart-item">
        <a class="cart-item__media ph" href="produk.html#${p.id}" style="background-color:${p.bg}" aria-label="${p.name}">${garment(p)}</a>
        <div>
          <p class="cart-item__name">${p.name}</p>
          <p class="cart-item__meta">${p.color} · ${item.size === 'All' ? 'Satu ukuran' : 'Ukuran ' + item.size}</p>
          <div class="qty">
            <button type="button" data-qty="${idx}" data-d="-1" aria-label="Kurangi jumlah ${p.name}">−</button>
            <span>${item.qty}</span>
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

function addToCart(id, size, qty = 1) {
  const found = cart.find((i) => i.id === id && i.size === size);
  if (found) found.qty += qty; else cart.push({ id, size, qty });
  saveCart();
  renderCart();
  toast(`${byId(id).name} (${sizeLabel(size).toLowerCase()}) masuk keranjang`);
}

cartList.addEventListener('click', (e) => {
  const q = e.target.closest('[data-qty]');
  const r = e.target.closest('[data-remove]');
  if (q) {
    const i = cart[+q.dataset.qty];
    i.qty += +q.dataset.d;
    if (i.qty < 1) cart.splice(+q.dataset.qty, 1);
  } else if (r) cart.splice(+r.dataset.remove, 1);
  else return;
  saveCart();
  renderCart();
  (cartList.querySelector('button') || $('#cart [data-close]')).focus();
});
$('[data-checkout]').addEventListener('click', () => {
  $('.cart-note').textContent = 'Prototipe: checkout belum terhubung ke pembayaran.';
});
renderCart();

/* ---------- drawer ---------- */
$$('[data-open]').forEach((b) => b.addEventListener('click', () => $('#' + b.dataset.open).showModal()));
$$('dialog').forEach((d) => d.addEventListener('click', (e) => {
  if (e.target === d || e.target.closest('[data-close]')) d.close();
}));

/* ---------- newsletter ---------- */
const form = $('.nl-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = form.email;
  const msg = $('#nl-msg');
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  input.setAttribute('aria-invalid', !ok);
  msg.className = 'nl-form__msg ' + (ok ? 'is-ok' : 'is-error');
  msg.textContent = ok ? 'Terdaftar. Email pertama datang sehari sebelum rilisan berikutnya.' : 'Alamat email belum lengkap. Contoh: nama@email.com';
  if (ok) form.reset(); else input.focus();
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

/* =========================================================
   Isi khusus per halaman
   ========================================================= */

/* ---------- beranda ---------- */
if (page === 'beranda') {
  $('[data-grid]').innerHTML = PRODUCTS.filter((p) => !isSoldOut(p)).slice(0, 4).map(card).join('');
}

/* ---------- toko ---------- */
if (page === 'toko') {
  const grid = $('[data-grid]');
  const sortSel = $('#sort');
  const countEl = $('[data-count]');
  const filters = $('[data-filters]');
  const valid = CATEGORIES.map((c) => c.id);
  let cat = valid.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'semua';

  filters.innerHTML = CATEGORIES.map((c) =>
    `<button type="button" class="chip" data-filter="${c.id}">${c.name}</button>`).join('');

  const SORTS = {
    baru: (a, b) => PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b),
    murah: (a, b) => a.price - b.price,
    mahal: (a, b) => b.price - a.price,
    nama: (a, b) => a.name.localeCompare(b.name, 'id'),
  };

  function render() {
    $$('[data-filter]').forEach((b) => {
      const on = b.dataset.filter === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
    let list = cat === 'semua' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.cat === cat);
    if ($('#instock').checked) list = list.filter((p) => !isSoldOut(p));
    list.sort(SORTS[sortSel.value]);
    // barang habis selalu di akhir
    list.sort((a, b) => isSoldOut(a) - isSoldOut(b));
    countEl.textContent = `${list.length} produk`;
    grid.innerHTML = list.length ? list.map(card).join('') : '<li class="empty">Tidak ada produk yang cocok. Coba kategori lain.</li>';
    $('[data-page-title]').textContent = CATEGORIES.find((c) => c.id === cat).name === 'Semua' ? 'Semua Produk' : CATEGORIES.find((c) => c.id === cat).name;
  }

  filters.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    cat = b.dataset.filter;
    history.replaceState(null, '', cat === 'semua' ? location.pathname : '#' + cat);
    render();
  });
  sortSel.addEventListener('change', render);
  $('#instock').addEventListener('change', render);
  addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    cat = valid.includes(h) ? h : 'semua';
    render();
  });
  render();
}

/* ---------- detail produk ---------- */
if (page === 'produk') {
  const root = $('[data-product]');

  function renderProduct() {
    const p = byId(location.hash.slice(1));
    if (!p) {
      root.innerHTML = `<div class="notfound"><h1 class="h2">Produk tidak ditemukan.</h1><a class="btn btn--primary" href="toko.html">Kembali ke toko</a></div>`;
      document.title = 'Produk tidak ditemukan — Senjakala';
      return;
    }
    document.title = `${p.name} — Senjakala`;
    const soldOut = isSoldOut(p);
    const entries = Object.entries(p.sizes);
    const firstOk = entries.find(([, ok]) => ok)?.[0];
    const catName = CATEGORIES.find((c) => c.id === p.cat).name;
    root.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb">
        <a href="toko.html">Toko</a><span aria-hidden="true">/</span><a href="toko.html#${p.cat}">${catName}</a><span aria-hidden="true">/</span><span aria-current="page">${p.name}</span>
      </nav>
      <div class="pdp">
        <div class="pdp__gallery">
          <figure class="ph pdp__main" style="background-color:${p.bg}">${garment(p)}<figcaption class="ph__tag">Foto depan · ganti dengan aset</figcaption>${soldOut ? '<span class="badge badge--soldout">Habis</span>' : p.badge ? `<span class="badge">${p.badge}</span>` : ''}</figure>
          <figure class="ph pdp__alt">${garment(p, 'is-back')}<figcaption class="ph__tag">Foto belakang</figcaption></figure>
          <figure class="ph pdp__alt pdp__alt--detail" style="background-color:${p.bg}">${garment(p, 'is-detail')}<figcaption class="ph__tag">Detail bahan</figcaption></figure>
        </div>
        <div class="pdp__info">
          <p class="label">Arsip 07 · ${catName}</p>
          <h1 class="pdp__title">${p.name}</h1>
          <p class="pdp__color">${p.color}</p>
          <p class="pdp__price">${rupiah(p.price)}</p>
          <form class="pdp__form" data-pdp-form>
            <fieldset class="pdp__sizes" ${soldOut ? 'disabled' : ''}>
              <legend class="label">Ukuran</legend>
              <div class="sizes">
                ${entries.map(([s, ok]) => `
                  <label class="size-opt${ok ? '' : ' is-out'}">
                    <input type="radio" name="size" value="${s}" ${ok ? '' : 'disabled'} ${s === firstOk ? 'checked' : ''}>
                    <span>${sizeLabel(s)}</span>
                  </label>`).join('')}
              </div>
            </fieldset>
            <p class="pdp__stock">${soldOut ? 'Habis. Rilisan ini tidak dicetak ulang.' : 'Ukuran yang dicoret sudah habis.'}</p>
            <button class="btn btn--primary btn--block" type="submit" ${soldOut ? 'disabled' : ''}>${soldOut ? 'Habis' : 'Tambah ke keranjang'}</button>
          </form>
          <div class="acc">
            <details open><summary>Deskripsi</summary><p>${DESC[p.cat]}</p></details>
            <details><summary>Bahan &amp; perawatan</summary><p>[Jenis kain, gramasi, komposisi]. Cuci dingin dengan warna senada, jemur terbalik, setrika suhu sedang.</p></details>
            <details><summary>Panduan ukuran</summary>
              <div class="scroll"><table class="size-table">
                <thead><tr><th>Ukuran</th><th>Lebar dada</th><th>Panjang badan</th></tr></thead>
                <tbody><tr><td>S</td><td>[cm]</td><td>[cm]</td></tr><tr><td>M</td><td>[cm]</td><td>[cm]</td></tr><tr><td>L</td><td>[cm]</td><td>[cm]</td></tr><tr><td>XL</td><td>[cm]</td><td>[cm]</td></tr></tbody>
              </table></div>
            </details>
            <details><summary>Pengiriman &amp; retur</summary><p>Dikirim dari [Kota] dalam [jumlah] hari kerja. Penukaran ukuran dalam [jumlah] hari setelah barang diterima.</p></details>
          </div>
        </div>
      </div>`;

    $('[data-pdp-form]').addEventListener('submit', (e) => {
      e.preventDefault();
      const size = new FormData(e.target).get('size');
      if (size) addToCart(p.id, size);
    });

    const related = PRODUCTS.filter((x) => x.id !== p.id && !isSoldOut(x))
      .sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
    $('[data-grid]').innerHTML = related.map(card).join('');
  }

  addEventListener('hashchange', () => { renderProduct(); scrollTo(0, 0); });
  renderProduct();
}

/* ---------- lookbook ---------- */
if (page === 'lookbook') {
  $('[data-looks]').innerHTML = LOOKS.map((l) => `
    <figure class="look${l.tall ? ' look--tall' : ''}">
      <div class="ph ph--sepia look__media">
        <svg class="ph__garment" style="color:${l.tint}" aria-hidden="true"><use href="#g-${l.shape}"/></svg>
        <span class="ph__tag">Foto look · ganti dengan aset</span>
      </div>
      <figcaption>
        <span class="look__no">Look ${l.no}</span>
        <span class="look__title">${l.title}</span>
        <span class="look__items">${l.items.map((id) => `<a href="produk.html#${id}">${byId(id).name}</a>`).join('')}</span>
      </figcaption>
    </figure>`).join('');
}

/* ---------- arsip ---------- */
if (page === 'arsip') {
  $('[data-archive]').innerHTML = ARCHIVE.map((a) => `
    <li>
      <details class="arc">
        <summary>
          <span class="archive__no">${a.no}</span>
          <span class="archive__name">${a.name}</span>
          <span class="archive__season">${a.season}</span>
          <span class="archive__status${a.live ? ' is-live' : ''}">${a.status}</span>
          <span class="arc__toggle" aria-hidden="true"></span>
        </summary>
        <div class="arc__body">
          <div class="arc__thumbs" aria-hidden="true">
            ${['tee', 'long', 'pants'].map((s, i) => `<div class="ph" style="background-color:${['#D9CFBB', '#CFC6B2', '#E2D9C6'][i]}"><svg class="ph__garment" style="color:#4A4239"><use href="#g-${s}"/></svg></div>`).join('')}
          </div>
          <div>
            <p>${a.text}</p>
            ${a.live ? '<a class="btn btn--primary" href="toko.html">Belanja koleksi ini</a>' : '<p class="arc__note">Koleksi ini sudah habis dan tidak dicetak ulang.</p>'}
          </div>
        </div>
      </details>
    </li>`).join('');
}
}
