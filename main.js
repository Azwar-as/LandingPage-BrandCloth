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
  <symbol id="i-bagplus" viewBox="0 0 24 24"><path d="M5 8h14l-.6 6M9 8V6a3 3 0 0 1 6 0v2M12.5 21H6L5 8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M18 15v6M15 18h6" stroke="currentColor" stroke-width="1.5"/></symbol>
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

const CURRENCY = '<span class="currency"><span class="flag" aria-hidden="true"></span>IDR</span>';

const HEADER = `
<a class="skip" href="#main">Lewati ke konten</a>
<header class="header">
  <div class="header__inner">
    <button class="icon-btn header__menu" type="button" data-open="menu" aria-label="Buka menu"><svg><use href="#i-menu"/></svg></button>
    <nav class="nav" aria-label="Utama">${navLinks}</nav>
    <a class="wordmark" href="index.html" aria-label="Senjakala, beranda">
      <span class="wordmark__name">Senjakala</span><span class="wordmark__sub">Pakaian &amp; Arsip</span>
    </a>
    <div class="utils">
      ${CURRENCY}
      <button class="icon-btn cart-btn" type="button" data-open="cart" aria-label="Keranjang, 0 barang">
        <svg><use href="#i-bag"/></svg><span class="cart-count" data-cart-count>0</span>
      </button>
      <button class="icon-btn" type="button" aria-label="Akun"><svg><use href="#i-user"/></svg></button>
    </div>
  </div>
</header>`;

const FOOTER = `
<footer class="footer">
  <div class="footer__ig">
    <p class="footer__ig-label">Temukan kami di Instagram</p>
    <a href="#">[@akun_instagram]</a>
  </div>
  <div class="footer__cols">
    <nav aria-label="Belanja"><h3>Belanja</h3>
      <a href="toko.html">Semua produk</a><a href="toko.html#outerwear">Outerwear</a><a href="toko.html#kaos">Kaos</a><a href="arsip.html">Arsip</a>
    </nav>
    <nav aria-label="Bantuan"><h3>Bantuan</h3>
      <a href="tentang.html#kontak">Panduan ukuran</a><a href="tentang.html#kontak">Pengiriman</a><a href="tentang.html#kontak">Penukaran &amp; retur</a><a href="tentang.html#kontak">Kontak</a>
    </nav>
    <nav aria-label="Ikuti"><h3>Ikuti</h3>
      <a href="#">Instagram</a><a href="#">TikTok</a><a href="#">[WhatsApp]</a>
    </nav>
    <section class="footer__nl" aria-labelledby="nl-title">
      <h3 id="nl-title">Kabar sebelum rilis</h3>
      <p>Satu email per rilisan, sehari sebelum toko dibuka.</p>
      <form class="nl-form" novalidate>
        <label for="nl-email" class="visually-hidden">Alamat email</label>
        <div class="nl-form__row">
          <input id="nl-email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" required aria-describedby="nl-msg">
          <button class="btn" type="submit">Daftar</button>
        </div>
        <p id="nl-msg" class="nl-form__msg" role="status"></p>
      </form>
    </section>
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
  <div class="drawer__foot"><a href="#">Akun</a>${CURRENCY}</div>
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

function badgeOf(p) {
  const v = Object.values(p.sizes);
  const avail = v.filter(Boolean).length;
  if (!avail) return '<span class="badge">Habis</span>';
  if (v.length > 1 && avail <= 2) return '<span class="badge">Stok sedikit</span>';
  return p.badge ? `<span class="badge badge--accent">${p.badge}</span>` : '';
}

let cardSeq = 0;
function card(p) {
  const soldOut = isSoldOut(p);
  const qid = `q-${p.id}-${++cardSeq}`;
  const sizes = Object.entries(p.sizes).map(([s, ok]) =>
    `<button type="button" class="size" data-add="${p.id}" data-size="${s}" ${ok ? '' : 'disabled'}
      aria-label="Tambah ${p.name} ukuran ${sizeLabel(s)} ke keranjang${ok ? '' : ', habis'}">${sizeLabel(s)}</button>`
  ).join('');
  return `
    <li class="card${soldOut ? ' is-soldout' : ''}">
      <div class="card__media">
        <a class="card__img ph ph--plain" href="produk.html#${p.id}" tabindex="-1" aria-hidden="true">${garment(p)}</a>
        ${badgeOf(p)}
        ${soldOut ? '' : `
        <button type="button" class="icon-btn card__quick" aria-expanded="false" aria-controls="${qid}" aria-label="Tambah cepat ${p.name}"><svg><use href="#i-bagplus"/></svg></button>
        <div class="card__sizes" id="${qid}" role="group" aria-label="Pilih ukuran ${p.name}" hidden>${sizes}</div>`}
      </div>
      <a class="card__name" href="produk.html#${p.id}">${p.name} - ${p.color}</a>
      <p class="card__price">${rupiah(p.price)}</p>
    </li>`;
}

// buka/tutup pilihan ukuran di kartu
document.addEventListener('click', (e) => {
  const q = e.target.closest('.card__quick');
  $$('.card__quick[aria-expanded="true"]').forEach((b) => {
    if (b !== q) { b.setAttribute('aria-expanded', 'false'); $('#' + b.getAttribute('aria-controls')).hidden = true; }
  });
  if (!q) return;
  const open = q.getAttribute('aria-expanded') !== 'true';
  q.setAttribute('aria-expanded', open);
  const panel = $('#' + q.getAttribute('aria-controls'));
  panel.hidden = !open;
  if (open) panel.querySelector('.size:not(:disabled)')?.focus();
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = $('.card__quick[aria-expanded="true"]');
  if (open) { open.click(); open.focus(); }
});

/* ---------- carousel ---------- */
function initRail(rail) {
  const track = $('.rail__track', rail);
  const prev = $('.rail__btn--prev', rail);
  const next = $('.rail__btn--next', rail);
  const step = () => track.clientWidth * 0.8;
  const update = () => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const img = $('.card__img', track);
    if (img) rail.style.setProperty('--rail-mid', img.offsetHeight / 2 + 'px');
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('keydown', (e) => {
    if (e.target !== track) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  track.addEventListener('scroll', update, { passive: true });
  const railObserver = new ResizeObserver(update);
  railObserver.observe(track);
  update();
}

function renderRail(el, list, label) {
  el.innerHTML = `
    <div class="rail">
      <button type="button" class="rail__btn rail__btn--prev" aria-label="Produk sebelumnya"><svg><use href="#i-arrow"/></svg></button>
      <ul class="rail__track" tabindex="0" aria-label="${label}, geser untuk melihat lebih banyak">${list.map(card).join('')}</ul>
      <button type="button" class="rail__btn rail__btn--next" aria-label="Produk berikutnya"><svg><use href="#i-arrow"/></svg></button>
    </div>`;
  initRail($('.rail', el));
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
        <a class="cart-item__media ph ph--plain" href="produk.html#${p.id}" aria-label="${p.name}">${garment(p)}</a>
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
  renderRail($('[data-rail="baru"]'), PRODUCTS.filter((p) => !isSoldOut(p)).slice(0, 10), 'Rilisan terbaru');
  renderRail($('[data-rail="atasan"]'), PRODUCTS.filter((p) => ['kaos', 'lengan'].includes(p.cat)), 'Kaos dan atasan');
  renderRail($('[data-rail="lainnya"]'), PRODUCTS.filter((p) => ['celana', 'aksesori', 'outerwear'].includes(p.cat)), 'Celana, outerwear dan aksesori');
}

/* ---------- toko ---------- */
if (page === 'toko') {
  const grid = $('[data-grid]');
  const f = { cat: $('#f-cat'), size: $('#f-size'), price: $('#f-price'), stock: $('#f-stock'), sort: $('#f-sort') };
  const PAGE = 10;
  let shown = PAGE;

  f.cat.innerHTML = CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  const valid = CATEGORIES.map((c) => c.id);
  if (valid.includes(location.hash.slice(1))) f.cat.value = location.hash.slice(1);

  const PRICES = { semua: () => true, a: (n) => n < 250000, b: (n) => n >= 250000 && n <= 400000, c: (n) => n > 400000 };
  const SORTS = {
    baru: (a, b) => PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b),
    murah: (a, b) => a.price - b.price,
    mahal: (a, b) => b.price - a.price,
    nama: (a, b) => a.name.localeCompare(b.name, 'id'),
  };

  function render() {
    let list = PRODUCTS.filter((p) =>
      (f.cat.value === 'semua' || p.cat === f.cat.value) &&
      (f.size.value === 'semua' || p.sizes[f.size.value]) &&
      PRICES[f.price.value](p.price) &&
      (f.stock.value === 'semua' || !isSoldOut(p)));
    list.sort(SORTS[f.sort.value]);
    list.sort((a, b) => isSoldOut(a) - isSoldOut(b));
    const name = CATEGORIES.find((c) => c.id === f.cat.value).name;
    $('[data-page-title]').textContent = f.cat.value === 'semua' ? 'Semua Produk' : name;
    $('[data-count]').textContent = `${list.length} produk`;
    $('[data-reset]').hidden = Object.values(f).every((s) => s.selectedIndex === 0);
    grid.innerHTML = list.length ? list.slice(0, shown).map(card).join('') : '<li class="empty">Tidak ada produk yang cocok. Coba ubah filter.</li>';
    const rest = list.length - shown;
    $('[data-more]').hidden = rest <= 0;
    $('[data-more-note]').textContent = rest > 0 ? `Menampilkan ${shown} dari ${list.length} produk` : '';
  }

  Object.values(f).forEach((sel) => sel.addEventListener('change', () => {
    shown = PAGE;
    if (sel === f.cat) history.replaceState(null, '', f.cat.value === 'semua' ? location.pathname : '#' + f.cat.value);
    render();
  }));
  $('[data-more] button').addEventListener('click', () => {
    const first = grid.children.length;
    shown += PAGE;
    render();
    grid.children[first]?.querySelector('.card__name')?.focus();
  });
  $('[data-reset]').addEventListener('click', () => {
    Object.values(f).forEach((s) => (s.selectedIndex = 0));
    history.replaceState(null, '', location.pathname);
    shown = PAGE;
    render();
  });
  addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    f.cat.value = valid.includes(h) ? h : 'semua';
    shown = PAGE;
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
          <figure class="ph ph--plain pdp__main">${garment(p)}<figcaption class="ph__tag">Foto depan · ganti dengan aset</figcaption>${badgeOf(p)}</figure>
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
      .sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 8);
    renderRail($('[data-rail="terkait"]'), related, 'Produk terkait');
  }

  addEventListener('hashchange', () => { renderProduct(); scrollTo(0, 0); });
  renderProduct();
}

/* ---------- lookbook (galeri ala referensi + tampilan penuh) ---------- */
if (page === 'lookbook') {
  const n = LOOKS.length;
  const ratioNum = (r) => { const [w, h] = r.split('/').map(Number); return w / h; };
  const media = (l) => {
    if (l.type === 'poster') {
      return `<div class="ph lb-poster" style="aspect-ratio:${l.ratio}">
        <span class="lb-poster__small">${l.small[0]}</span>
        <span class="lb-poster__big">${l.big}</span>
        <span class="lb-poster__small">${l.small[1]}</span>
      </div>`;
    }
    const w = Math.min(60, 84 / l.g.length);
    return `<div class="ph lb-photo" style="aspect-ratio:${l.ratio};background-color:${l.bg}">
      ${l.g.map(([shape, tint]) => `<svg style="color:${tint};width:${w}%" aria-hidden="true"><use href="#g-${shape}"/></svg>`).join('')}
    </div>`;
  };

  $('[data-looks]').innerHTML = LOOKS.map((l, i) => `
    <li class="lb-item">
      <button type="button" class="lb-tile" data-i="${i}" aria-label="Buka foto ${i + 1} dari ${n}">${media(l)}</button>
    </li>`).join('');

  const box = $('#lightbox');
  const stage = $('[data-lb-stage]');
  let cur = 0;
  function show(i) {
    cur = (i + n) % n;
    const l = LOOKS[cur];
    stage.style.setProperty('--r', ratioNum(l.ratio));
    stage.innerHTML = media(l);
    $('[data-lb-count]').textContent = `${cur + 1} / ${n}`;
    const items = (l.items || []).map((id) => byId(id)).filter(Boolean);
    $('[data-lb-items]').innerHTML = items.length
      ? `<span>Dipakai di foto ini:</span>${items.map((p) => `<a href="produk.html#${p.id}">${p.name}</a>`).join('')}`
      : '<a href="toko.html">Belanja Arsip 07</a>';
  }
  $('[data-looks]').addEventListener('click', (e) => {
    const t = e.target.closest('.lb-tile');
    if (!t) return;
    show(+t.dataset.i);
    box.showModal();
  });
  $('[data-lb-prev]').addEventListener('click', () => show(cur - 1));
  $('[data-lb-next]').addEventListener('click', () => show(cur + 1));
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
  });
  // browser mengembalikan fokus ke foto yang pertama dibuka; pindahkan ke foto terakhir dilihat
  box.addEventListener('close', () => setTimeout(() => $(`.lb-tile[data-i="${cur}"]`)?.focus()));
}

/* ---------- arsip ---------- */
if (page === 'arsip') {
  $('[data-archive]').innerHTML = ARCHIVE.map((a) => {
    const [g1, g2, g3] = a.shapes;
    const collab = a.kind === 'kolaborasi';
    return `
    <li class="arc-entry">
      <figure class="arc-entry__media ph">
        <svg class="ph__garment" style="color:${g1[1]}" aria-hidden="true"><use href="#g-${g1[0]}"/></svg>
        <svg class="ph__garment g-b" style="color:${g2[1]}" aria-hidden="true"><use href="#g-${g2[0]}"/></svg>
        <svg class="ph__garment g-c" style="color:${g3[1]}" aria-hidden="true"><use href="#g-${g3[0]}"/></svg>
        <figcaption class="ph__tag">Foto ${collab ? 'kolaborasi' : 'koleksi'} · ganti dengan aset</figcaption>
      </figure>
      <div class="arc-entry__text">
        <span class="arc-entry__kind${collab ? ' is-collab' : ''}">${collab ? 'Kolaborasi' : 'Koleksi · Arsip ' + a.no}</span>
        <h2 class="arc-entry__title">${a.title}</h2>
        <p>${a.text}</p>
        <div class="arc-entry__meta"><span><b>Isi:</b> ${a.pieces}</span><span><b>Status:</b> ${a.status}</span></div>
        ${a.live ? '<a class="btn btn--primary" href="toko.html">Belanja koleksi ini</a>' : ''}
      </div>
    </li>`;
  }).join('');
}
}
