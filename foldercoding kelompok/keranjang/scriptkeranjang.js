// ============================================
//  NOOISE – Product Page Script
//  script.js
// ============================================

// ── STATE ──
let qty = 1;
let cartCount = 0;
let toastTimer;

// ── DOM REFS ──
const qtyDisplay  = document.getElementById('qty');
const minusBtn    = document.getElementById('minus');
const plusBtn     = document.getElementById('plus');
const btnCart     = document.getElementById('btnCart');
const btnBuy      = document.getElementById('btnBuy');
const cartBtn     = document.getElementById('cartBtn');
const btnLogout   = document.getElementById('btnLogout');
const btnAppStore = document.getElementById('btnAppStore');

const btnGPlay    = document.getElementById('btnGooglePlay');
const toast       = document.getElementById('toast');

// ── QUANTITY CONTROL ──
function changeQty(delta) {
  qty = Math.max(1, qty + delta);
  qtyDisplay.textContent = qty;

  // Button bounce animation
  const btn = delta > 0 ? plusBtn : minusBtn;
  btn.style.transform = 'scale(1.35)';
  setTimeout(() => (btn.style.transform = ''), 180);
}

minusBtn.addEventListener('click', () => changeQty(-1));
plusBtn.addEventListener('click',  () => changeQty(1));

// ── RIPPLE EFFECT ──
function addRipple(btn) {
  const circle   = document.createElement('span');
  const diameter = Math.max(btn.clientWidth, btn.clientHeight);
  const radius   = diameter / 2;

  circle.style.cssText = [
    `width:${diameter}px`,
    `height:${diameter}px`,
    `left:${btn.clientWidth  / 2 - radius}px`,
    `top:${btn.clientHeight  / 2 - radius}px`,
  ].join(';');

  circle.classList.add('ripple');
  btn.appendChild(circle);
  setTimeout(() => circle.remove(), 600);
}

// ── TOAST NOTIFICATION ──
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ── CART ACTIONS ──
function addToCart() {
  cartCount += qty;
  showToast(`✓ ${qty} item ditambahkan ke keranjang`);
}

function buyNow() {
  showToast(`🛒 Memproses pembelian ${qty} item…`);
}

// ── BUTTON EVENT LISTENERS ──
if (btnCart) {
  btnCart.addEventListener('click', () => {
    addRipple(btnCart);
    addToCart();
  });
}

// Pastikan semua tombol di halaman keranjang aktif (fallback jika ada id yang tidak terpasang)
const selectedState = {
  all: true,
  item: true,
};

function updateSelectedUI() {
  const checkAllEl = document.getElementById('checkAll');
  const itemCheckEl = document.getElementById('itemCheck');
  const totalAmountEl = document.getElementById('totalAmount');

  if (checkAllEl) {
    checkAllEl.classList.toggle('active', selectedState.all);
  }
  if (itemCheckEl) {
    itemCheckEl.classList.toggle('active', selectedState.item);
  }

  // kalau item dicentang → total tampil, kalau tidak → total 0
  if (totalAmountEl) {
    totalAmountEl.textContent = selectedState.item ? 'Rp.690.000' : 'Rp.0';
  }
}

if (btnBuy) {

  btnBuy.addEventListener('click', () => {
    if (!selectedState.item) {
      showToast('Pilih dulu produk yang mau dibeli');
      return;
    }

    console.log('[keranjang] btnBeli clicked');
    addRipple(btnBuy);
    buyNow();
    showToast('✓ Memulai pembayaran...');
    window.location.href = "../payment/payment.html";
  });
} else {
  console.warn('[keranjang] btnBeli element not found');
}



// toggle pilih semua
const checkAllEl = document.getElementById('checkAll');
if (checkAllEl) {

  checkAllEl.addEventListener('click', (e) => {
    e.stopPropagation();
    selectedState.all = !selectedState.all;
    selectedState.item = selectedState.all;
    updateSelectedUI();
  });
}

// toggle item
const itemCheckEl = document.getElementById('itemCheck');
if (itemCheckEl) {
  itemCheckEl.addEventListener('click', (e) => {
    e.stopPropagation();
    selectedState.item = !selectedState.item;
    selectedState.all = selectedState.item;
    updateSelectedUI();
  });
}

// voucher input agar tidak trigger event lain
const voucherInputEl = document.getElementById('voucherInput');
if (voucherInputEl) {
  voucherInputEl.addEventListener('click', (e) => e.stopPropagation());
}

updateSelectedUI();


const backBtn = document.getElementById('backBtn');
if (backBtn) {
  backBtn.addEventListener('click', () => {
    showToast('← Kembali ke halaman sebelumnya');
    // kalau di halaman ini tidak ada referensi halaman sebelumnya, arahkan ke home sederhana
    window.location.href = "../home/index.html";
  });
}



cartBtn.addEventListener('click', () => {
  showToast('Keranjang belanja');
});

if (btnLogout) {
  btnLogout.addEventListener('click', () => {
    showToast('Logout...');
    window.location.href = "../../config.html";
  });
}

// (btnMasuk/btnDaftar disembunyikan di HTML, sehingga tidak dipakai lagi)


btnAppStore.addEventListener('click', (e) => {
  e.preventDefault();
  showToast('Menuju App Store…');
});

btnGPlay.addEventListener('click', (e) => {
  e.preventDefault();
  showToast('Menuju Google Play…');
});