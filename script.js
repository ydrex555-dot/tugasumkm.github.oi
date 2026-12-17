/* =========================================================
   Toko Berkah Lokal — Vanilla JS (ES6+)
   ========================================================= */

// =========================================================
// 1. KONFIGURASI NOMOR WHATSAPP ADMIN (Ubah sesuai nomor toko)
// Format internasional tanpa '+' atau '0' di depan (contoh: 6281234567890)
// =========================================================
const WHATSAPP_NUMBER = "6281234567890";

// =========================================================
// 2. KONFIGURASI KODE PROMO & GRATIS ONGKIR
// =========================================================
const FREE_SHIPPING_THRESHOLD = 150000;

const PROMO_CODES = {
  UMKM10: { type: "percent", value: 0.1, minSpend: 0, label: "Diskon 10%" },
  BERKAH5: { type: "percent", value: 0.05, minSpend: 0, label: "Diskon 5%" },
  HEMAT20: { type: "fixed", value: 20000, minSpend: 150000, label: "Potongan Rp20.000 (Min. 150rb)" }
};

// Fallback gambar jika pengguna sedang offline
const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">
      <rect width="480" height="360" fill="#e2e8f0"/>
      <text x="240" y="185" font-family="sans-serif" font-size="22" font-weight="700" fill="#475569" text-anchor="middle">Foto Produk UMKM</text>
    </svg>`
  );

// =========================================================
// 3. DATA PRODUK UMKM (12 Produk dengan Foto Nyata)
// =========================================================
const PRODUCTS = [
  {
    id: 1,
    nama: "Rendang Daging Sapi Kemasan Vakum",
    kategori: "Makanan",
    hargaAsli: 95000,
    hargaDiskon: 82000,
    stok: 16,
    terjual: 340,
    rating: 5.0,
    terlaris: true,
    berat: "250g / 500g",
    masaSimpan: "3 Bulan (Vakum)",
    estimasiKirim: "1-2 Hari",
    deskripsi:
      "Rendang daging sapi empuk dimasak perlahan dengan santan segar dan bumbu rempah Minang autentik. Dikemas vakum higienis, praktis tinggal panaskan.",
    varian: ["250g (3-4 Potong)", "500g (6-8 Potong)"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Lamb_rendang.jpg/960px-Lamb_rendang.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Bumbu_Rawon.jpg/960px-Bumbu_Rawon.jpg"
    ],
    ulasan: [
      { nama: "Andi Wijaya", rating: 5, komentar: "Dagingnya empuk banget dan bumbunya meresap sampai ke dalam!" }
    ]
  },
  {
    id: 2,
    nama: "Keripik Tempe Sagu Renyah",
    kategori: "Makanan",
    hargaAsli: 25000,
    hargaDiskon: 19500,
    stok: 32,
    terjual: 520,
    rating: 4.9,
    terlaris: true,
    berat: "200g",
    masaSimpan: "2 Bulan",
    estimasiKirim: "Hari Ini",
    deskripsi:
      "Keripik tempe tipis berbalut tepung sagu gurih tanpa bahan pengawet. Digoreng menggunakan minyak nabati berkualitas hingga renyah tahan lama.",
    varian: ["Original 200g", "Daun Jeruk 200g", "Pedas Manis 200g"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Fried_Tempeh_in_Negeri_Sembilan.jpg/960px-Fried_Tempeh_in_Negeri_Sembilan.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Banana_Chips_in_a_bowl_with_bananas_in_the_background.png/960px-Banana_Chips_in_a_bowl_with_bananas_in_the_background.png"
    ],
    ulasan: [
      { nama: "Rina N.", rating: 5, komentar: "Renyah dan tidak berminyak, varian daun jeruk favorit keluarga." }
    ]
  },
  {
    id: 3,
    nama: "Sambal Bawang & Roa Rumahan",
    kategori: "Makanan",
    hargaAsli: 42000,
    hargaDiskon: 36000,
    stok: 22,
    terjual: 285,
    rating: 4.9,
    terlaris: true,
    berat: "180g",
    masaSimpan: "1 Bulan (Kulkas)",
    estimasiKirim: "Hari Ini",
    deskripsi:
      "Sambal ulek rumahan dengan cabai rawit segar, bawang merah pilihan, dan aroma sedap. Botol kaca tersegel rapi anti bocor.",
    varian: ["Sambal Bawang 180g", "Sambal Roa 180g", "Ekstra Pedas 180g"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/SAMBAL_BAWANG.jpg/960px-SAMBAL_BAWANG.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Bumbu_Rawon.jpg/960px-Bumbu_Rawon.jpg"
    ],
    ulasan: [
      { nama: "Fajar S.", rating: 5, komentar: "Pedasnya nendang, cocok banget dimakan pakai nasi hangat!" }
    ]
  },
  {
    id: 4,
    nama: "Kopi Arabika Nusantara Sangrai",
    kategori: "Minuman",
    hargaAsli: 68000,
    hargaDiskon: 55000,
    stok: 18,
    terjual: 410,
    rating: 4.9,
    terlaris: true,
    berat: "200g",
    masaSimpan: "6 Bulan",
    estimasiKirim: "Hari Ini",
    deskripsi:
      "Biji kopi arabika pilihan dari dataran tinggi Jawa Barat dengan aroma floral dan cita rasa karamel seimbang. Cocok untuk seduh manual maupun tubruk.",
    varian: ["Bubuk Halus 200g", "Bubuk Kasar 200g", "Biji Sangrai 200g"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Roasted_coffee_beans.jpg/960px-Roasted_coffee_beans.jpg"
    ],
    ulasan: [
      { nama: "Bagus P.", rating: 5, komentar: "Fresh roast! Aromanya langsung semerbak pas kemasan dibuka." }
    ]
  },
  {
    id: 5,
    nama: "Keripik Pisang Kepok Lumer",
    kategori: "Makanan",
    hargaAsli: 30000,
    hargaDiskon: 24500,
    stok: 27,
    terjual: 195,
    rating: 4.8,
    terlaris: false,
    berat: "220g",
    masaSimpan: "2 Bulan",
    estimasiKirim: "Hari Ini",
    deskripsi:
      "Irisan tipis pisang kepok matang pilihan dengan balutan bubuk cokelat, matcha, atau manis gurih klasik yang renyah.",
    varian: ["Original Manis", "Cokelat Lumer", "Matcha Greentea"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Banana_Chips_in_a_bowl_with_bananas_in_the_background.png/960px-Banana_Chips_in_a_bowl_with_bananas_in_the_background.png"
    ],
    ulasan: []
  },
  {
    id: 6,
    nama: "Madu Hutan Murni Multiflora",
    kategori: "Minuman",
    hargaAsli: 89000,
    hargaDiskon: 79000,
    stok: 14,
    terjual: 230,
    rating: 4.9,
    terlaris: true,
    berat: "250ml / 500ml",
    masaSimpan: "24 Bulan",
    estimasiKirim: "1 Hari",
    deskripsi:
      "Madu hutan murni yang dipanen secara lestari tanpa campuran pemanis tambahan. Kaya antioksidan untuk menjaga daya tahan tubuh keluarga.",
    varian: ["Botol 250ml", "Botol 500ml"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Antique_Glass_Honey_Jar_With_Rusted_Metal_Cap_%2831009798197%29.jpg/960px-Antique_Glass_Honey_Jar_With_Rusted_Metal_Cap_%2831009798197%29.jpg"
    ],
    ulasan: []
  },
  {
    id: 7,
    nama: "Martabak Manis Mini Oleh-Oleh",
    kategori: "Makanan",
    hargaAsli: 45000,
    hargaDiskon: 45000,
    stok: 12,
    terjual: 148,
    rating: 4.8,
    terlaris: false,
    berat: "400g (Isi 6)",
    masaSimpan: "3 Hari (Suhu Ruang)",
    estimasiKirim: "Kurir Lokal",
    deskripsi:
      "Martabak manis lembut berpori sempurna dengan topping keju parut, cokelat meses, dan kacang sangrai. Cocok untuk camilan sore atau buah tangan.",
    varian: ["Cokelat Keju", "Kacang Wijen", "Mix 3 Rasa"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Kelezatan_martabak_manis_hanya_ada_di_indonesia.jpg/960px-Kelezatan_martabak_manis_hanya_ada_di_indonesia.jpg"
    ],
    ulasan: []
  },
  {
    id: 8,
    nama: "Kain Batik Tulis Pekalongan",
    kategori: "Kerajinan",
    hargaAsli: 185000,
    hargaDiskon: 155000,
    stok: 7,
    terjual: 92,
    rating: 5.0,
    terlaris: false,
    berat: "320g (2m x 1.1m)",
    masaSimpan: "Katun Primisima",
    estimasiKirim: "1-2 Hari",
    deskripsi:
      "Kain batik tulis asli Pekalongan bermotif klasik elegan di atas bahan katun primisima halus yang adem dan nyaman dipakai.",
    varian: ["Motif Jawa Hokokai", "Motif Parang Klasik"],
    galeri: [
      "https://upload.wikimedia.org/wikipedia/commons/7/72/Batik_Jawa_Hokokai_Pekalongan_Tulis.jpg"
    ],
    ulasan: []
  },
  {
    id: 9,
    nama: "Dompet Kulit Jahit Tangan",
    kategori: "Kerajinan",
    hargaAsli: 120000,
    hargaDiskon: 98000,
    stok: 11,
    terjual: 175,
    rating: 4.8,
    terlaris: false,
    berat: "150g",
    masaSimpan: "Garansi Jahitan 1 Thn",
    estimasiKirim: "1 Hari",
    deskripsi:
      "Dompet kulit minimalis dengan jahitan tangan rapi (hand-stitched), 6 slot kartu, dan kompartemen uang kertas yang lega.",
    varian: ["Cokelat Tan", "Hitam Matte"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Aarong_leather_wallet.jpg/960px-Aarong_leather_wallet.jpg"
    ],
    ulasan: []
  },
  {
    id: 10,
    nama: "Lilin Aromaterapi Minyak Esensial",
    kategori: "Kerajinan",
    hargaAsli: 58000,
    hargaDiskon: 49000,
    stok: 19,
    terjual: 160,
    rating: 4.7,
    terlaris: false,
    berat: "160g",
    masaSimpan: "30 Jam Bakar",
    estimasiKirim: "Hari Ini",
    deskripsi:
      "Lilin aromaterapi berbahan 100% soy wax ramah lingkungan dengan minyak esensial sereh dan lavender alami untuk relaksasi ruangan.",
    varian: ["Sereh Segar", "Lavender Tenang", "Kayu Cendana"],
    galeri: [
      "https://upload.wikimedia.org/wikipedia/commons/8/80/ET_essential_oil_candle.jpg"
    ],
    ulasan: []
  },
  {
    id: 11,
    nama: "Keranjang Anyaman Rotan Serbaguna",
    kategori: "Kerajinan",
    hargaAsli: 110000,
    hargaDiskon: 110000,
    stok: 9,
    terjual: 84,
    rating: 4.8,
    terlaris: false,
    berat: "450g",
    masaSimpan: "Finishing Anti Jamur",
    estimasiKirim: "1-2 Hari",
    deskripsi:
      "Keranjang anyaman tangan pengrajin lokal yang kokoh dan estetik. Cocok untuk wadah buah, hampers lebaran, atau dekorasi ruang tamu.",
    varian: ["Ukuran Sedang (25cm)", "Ukuran Besar (32cm)"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Beetroots_in_a_basket.jpg/960px-Beetroots_in_a_basket.jpg"
    ],
    ulasan: []
  },
  {
    id: 12,
    nama: "Bumbu Rempah Rawon & Sop Nusantara",
    kategori: "Makanan",
    hargaAsli: 28000,
    hargaDiskon: 22000,
    stok: 0,
    terjual: 215,
    rating: 4.9,
    terlaris: true,
    berat: "150g",
    masaSimpan: "6 Bulan",
    estimasiKirim: "Hari Ini",
    deskripsi:
      "Racikan bumbu rempah basah siap masak dengan kluwek pilihan, kemiri, dan rempah tradisional tanpa MSG tambahan.",
    varian: ["Rawon Jawa Timur", "Soto Lamongan"],
    galeri: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Bumbu_Rawon.jpg/960px-Bumbu_Rawon.jpg"
    ],
    ulasan: []
  }
];

// =========================================================
// 4. STATE APLIKASI & STORAGE KEYS
// =========================================================
const STORAGE_KEYS = {
  THEME: "umkm_theme",
  CART: "umkm_cart",
  PROMO: "umkm_promo",
  WISHLIST: "umkm_wishlist",
  REVIEWS: "umkm_custom_reviews",
  HISTORY: "umkm_order_history",
  ORDER_SEQ: "umkm_order_seq"
};

const state = {
  category: "Semua",
  priceRange: "all",
  onlyAvailable: false,
  sort: "terbaru",
  search: "",
  historySearch: "",
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || "[]"),
  promoCode: localStorage.getItem(STORAGE_KEYS.PROMO) || "",
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || "[]"),
  customReviews: JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || "{}"),
  history: JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || "[]"),
  activeProduct: null,
  activeGalleryIndex: 0,
  selectedVariant: "",
  modalQty: 1
};

// =========================================================
// 5. UTILITAS FORMAT & HELPER
// =========================================================
const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(amount);

const getEffectivePrice = (product) =>
  product.hargaDiskon < product.hargaAsli ? product.hargaDiskon : product.hargaAsli;

const hasPromoPrice = (product) => product.hargaDiskon < product.hargaAsli;

const getProductReviews = (product) => {
  const base = product.ulasan || [];
  const custom = state.customReviews[product.id] || [];
  return [...custom, ...base];
};

const saveCart = () => localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
const saveWishlist = () => localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
const savePromo = () => {
  if (state.promoCode) localStorage.setItem(STORAGE_KEYS.PROMO, state.promoCode);
  else localStorage.removeItem(STORAGE_KEYS.PROMO);
};

const showToast = (message, type = "info") => {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const iconMap = {
    success: "fa-circle-check",
    error: "fa-circle-exclamation",
    info: "fa-circle-info"
  };

  toast.innerHTML = `
    <i class="fa-solid ${iconMap[type] || iconMap.info}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 250);
  }, 3000);
};

// =========================================================
// 6. TEMA & COUNTDOWN FLASH SALE
// =========================================================
const initTheme = () => {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  applyTheme(savedTheme);
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
};

const toggleTheme = () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(`Mode ${next === "dark" ? "Gelap" : "Terang"} diaktifkan`, "info");
};

const startFlashCountdown = () => {
  const el = document.getElementById("flashCountdown");
  if (!el) return;

  let remainingSeconds = 4 * 3600 + 59 * 60 + 59;
  const tick = () => {
    const h = String(Math.floor(remainingSeconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, "0");
    const s = String(remainingSeconds % 60).padStart(2, "0");
    el.textContent = `${h}:${m}:${s}`;
    remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 5 * 3600 - 1;
  };
  tick();
  setInterval(tick, 1000);
};

// =========================================================
// 7. KATALOG, FILTER, SEARCH & SORTIR
// =========================================================
const getFilteredProducts = () => {
  const keyword = state.search.trim().toLowerCase();

  const list = PRODUCTS.filter((product) => {
    let matchCategory = true;
    if (state.category === "Terlaris") matchCategory = product.terlaris;
    else if (state.category === "Promo") matchCategory = hasPromoPrice(product);
    else if (state.category !== "Semua") matchCategory = product.kategori === state.category;

    const price = getEffectivePrice(product);
    let matchPrice = true;
    if (state.priceRange === "under50") matchPrice = price < 50000;
    else if (state.priceRange === "50to100") matchPrice = price >= 50000 && price <= 100000;
    else if (state.priceRange === "above100") matchPrice = price > 100000;

    const matchStock = !state.onlyAvailable || product.stok > 0;

    const matchSearch =
      !keyword ||
      product.nama.toLowerCase().includes(keyword) ||
      product.kategori.toLowerCase().includes(keyword) ||
      product.deskripsi.toLowerCase().includes(keyword);

    return matchCategory && matchPrice && matchStock && matchSearch;
  });

  if (state.sort === "harga-terendah") list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
  else if (state.sort === "harga-tertinggi") list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
  else if (state.sort === "terlaris") list.sort((a, b) => b.terjual - a.terjual);
  else if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  else list.sort((a, b) => b.id - a.id);

  return list;
};

const renderProducts = () => {
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyProductState");
  const countText = document.getElementById("productCountText");
  const filtered = getFilteredProducts();

  countText.textContent = `Menampilkan ${filtered.length} dari ${PRODUCTS.length} produk`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  grid.innerHTML = filtered
    .map((product) => {
      const isOutOfStock = product.stok <= 0;
      const isPromo = hasPromoPrice(product);
      const effectivePrice = getEffectivePrice(product);
      const isWishlisted = state.wishlist.includes(product.id);
      const reviewCount = getProductReviews(product).length;
      const discountPercent = isPromo
        ? Math.round(((product.hargaAsli - product.hargaDiskon) / product.hargaAsli) * 100)
        : 0;

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-thumb">
            <img
              src="${product.galeri[0]}"
              alt="${product.nama}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
            />
            <div class="product-badges">
              ${isPromo ? `<span class="badge badge-promo">-${discountPercent}%</span>` : ""}
              ${product.terlaris ? `<span class="badge badge-bestseller">Terlaris</span>` : ""}
            </div>
            <button
              type="button"
              class="wishlist-card-btn ${isWishlisted ? "active" : ""}"
              data-wishlist-id="${product.id}"
              aria-label="Simpan ke Favorit"
              title="Tambah ke Favorit"
            >
              <i class="fa-${isWishlisted ? "solid" : "regular"} fa-heart"></i>
            </button>
          </div>

          <div class="product-body">
            <div class="product-cat-row">
              <span class="product-category">${product.kategori}</span>
              <span class="product-rating">
                <i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}
                <small>(${reviewCount})</small>
              </span>
            </div>

            <h3 class="product-title">${product.nama}</h3>

            <div class="product-price-wrap">
              ${isPromo ? `<span class="price-original">${formatRupiah(product.hargaAsli)}</span>` : ""}
              <span class="price-final">${formatRupiah(effectivePrice)}</span>
            </div>

            <div class="product-stock-row">
              <span class="stock-status ${isOutOfStock ? "out-of-stock" : "in-stock"}">
                ${isOutOfStock ? "Stok Habis" : `Tersedia (${product.stok})`}
              </span>
              <span class="product-sold">${product.terjual} terjual</span>
            </div>

            <div class="product-card-actions">
              <button
                type="button"
                class="btn btn-outline quick-add-btn"
                data-product-id="${product.id}"
                ${isOutOfStock ? "disabled" : ""}
              >
                <i class="fa-solid fa-cart-plus"></i> +Keranjang
              </button>
              <button
                type="button"
                class="btn btn-primary buy-now-card-btn"
                data-product-id="${product.id}"
                ${isOutOfStock ? "disabled" : ""}
              >
                ${isOutOfStock ? "Habis" : "Beli"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
};

// =========================================================
// 8. WISHLIST / FAVORIT
// =========================================================
const toggleWishlist = (productId) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast(`${product.nama} disimpan ke Favorit`, "success");
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`${product.nama} dihapus dari Favorit`, "info");
  }

  saveWishlist();
  updateWishlistBadge();
  renderProducts();
  if (state.activeProduct && state.activeProduct.id === productId) {
    renderProductModal();
  }
};

const updateWishlistBadge = () => {
  const badge = document.getElementById("wishlistBadge");
  badge.textContent = state.wishlist.length;
  badge.classList.toggle("hidden", state.wishlist.length === 0);
};

const openWishlistModal = () => {
  renderWishlistModal();
  const overlay = document.getElementById("wishlistModalOverlay");
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
};

const closeWishlistModal = () => {
  const overlay = document.getElementById("wishlistModalOverlay");
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
};

const renderWishlistModal = () => {
  const container = document.getElementById("wishlistList");
  const items = PRODUCTS.filter((p) => state.wishlist.includes(p.id));

  if (items.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-regular fa-heart"></i>
        <h4>Belum ada produk favorit</h4>
        <p>Klik ikon hati pada produk untuk menyimpannya di sini.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map(
      (p) => `
      <div class="wishlist-item">
        <img src="${p.galeri[0]}" alt="${p.nama}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
        <div class="wishlist-item-info">
          <strong>${p.nama}</strong>
          <div class="cart-item-price">${formatRupiah(getEffectivePrice(p))}</div>
          <small class="stock-status ${p.stok > 0 ? "in-stock" : "out-of-stock"}">
            ${p.stok > 0 ? `Stok: ${p.stok}` : "Stok Habis"}
          </small>
        </div>
        <div class="wishlist-item-actions">
          <button type="button" class="btn btn-primary btn-sm wishlist-to-cart-btn" data-id="${p.id}" ${p.stok <= 0 ? "disabled" : ""}>
            + Keranjang
          </button>
          <button type="button" class="icon-btn wishlist-remove-btn" data-id="${p.id}" aria-label="Hapus">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
};

// =========================================================
// 9. MODAL DETAIL PRODUK (GALERI, SPESIFIKASI, ULASAN & TERKAIT)
// =========================================================
const openProductModal = (productId) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeProduct = product;
  state.activeGalleryIndex = 0;
  state.selectedVariant = product.varian[0] || "Standar";
  state.modalQty = product.stok > 0 ? 1 : 0;

  renderProductModal();
  const overlay = document.getElementById("productModalOverlay");
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
};

const closeProductModal = () => {
  const overlay = document.getElementById("productModalOverlay");
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
  state.activeProduct = null;
};

const renderProductModal = () => {
  const product = state.activeProduct;
  if (!product) return;

  const isOutOfStock = product.stok <= 0;
  const isPromo = hasPromoPrice(product);
  const isWishlisted = state.wishlist.includes(product.id);
  const reviews = getProductReviews(product);
  const related = PRODUCTS.filter((p) => p.kategori === product.kategori && p.id !== product.id).slice(0, 3);
  const body = document.getElementById("productModalBody");

  body.innerHTML = `
    <div class="product-modal-grid">
      <div class="modal-gallery">
        <div class="modal-product-img">
          <img
            src="${product.galeri[state.activeGalleryIndex] || product.galeri[0]}"
            alt="${product.nama}"
            onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
          />
        </div>
        ${
          product.galeri.length > 1
            ? `<div class="gallery-thumbs">
                ${product.galeri
                  .map(
                    (img, i) => `
                  <button type="button" class="gallery-thumb-btn ${i === state.activeGalleryIndex ? "active" : ""}" data-img-index="${i}">
                    <img src="${img}" alt="Foto ${i + 1}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
                  </button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>

      <div class="modal-product-info">
        <div class="product-cat-row">
          <span class="product-category">${product.kategori}</span>
          <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)} (${reviews.length} ulasan)</span>
        </div>

        <h3 id="modalProductTitle">${product.nama}</h3>

        <div class="product-price-wrap">
          ${isPromo ? `<span class="price-original">${formatRupiah(product.hargaAsli)}</span>` : ""}
          <span class="price-final">${formatRupiah(getEffectivePrice(product))}</span>
        </div>

        <p class="modal-product-desc">${product.deskripsi}</p>

        <div class="spec-grid">
          <div><span>Berat/Ukuran</span><strong>${product.berat}</strong></div>
          <div><span>Ketahanan</span><strong>${product.masaSimpan}</strong></div>
          <div><span>Estimasi</span><strong>${product.estimasiKirim}</strong></div>
        </div>

        <div class="variant-section">
          <span class="variant-label">Pilih Varian:</span>
          <div class="variant-options" id="modalVariantOptions">
            ${product.varian
              .map(
                (v) => `
              <button type="button" class="variant-chip ${v === state.selectedVariant ? "active" : ""}" data-variant="${v}">
                ${v}
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="modal-qty-row">
          <div>
            <span class="variant-label" style="margin-bottom:2px;">Jumlah</span>
            <small class="stock-status ${isOutOfStock ? "out-of-stock" : "in-stock"}">
              ${isOutOfStock ? "Stok Habis" : `Stok tersedia: ${product.stok}`}
            </small>
          </div>
          <div class="qty-control">
            <button type="button" id="modalQtyMinus" ${isOutOfStock || state.modalQty <= 1 ? "disabled" : ""}>-</button>
            <span>${state.modalQty}</span>
            <button type="button" id="modalQtyPlus" ${isOutOfStock || state.modalQty >= product.stok ? "disabled" : ""}>+</button>
          </div>
        </div>

        <div class="modal-action-row">
          <button type="button" class="btn btn-outline" id="modalAddToCartBtn" ${isOutOfStock ? "disabled" : ""}>
            <i class="fa-solid fa-cart-plus"></i> + Keranjang
          </button>
          <button type="button" class="btn btn-primary" id="modalBuyNowBtn" ${isOutOfStock ? "disabled" : ""}>
            <i class="fa-solid fa-bolt"></i> Beli Langsung
          </button>
        </div>

        <button type="button" class="btn btn-outline btn-sm btn-block" id="modalWishlistBtn" style="margin-top:8px;">
          <i class="fa-${isWishlisted ? "solid" : "regular"} fa-heart text-danger"></i>
          ${isWishlisted ? "Tersimpan di Favorit" : "Simpan ke Favorit"}
        </button>
      </div>
    </div>

    <!-- Ulasan Pembeli -->
    <div class="modal-extra-section">
      <h4><i class="fa-solid fa-comments"></i> Ulasan Pembeli (${reviews.length})</h4>
      <div class="review-list">
        ${
          reviews.length === 0
            ? `<p style="font-size:0.85rem;color:var(--text-muted);">Belum ada ulasan untuk produk ini. Jadilah yang pertama mengulas!</p>`
            : reviews
                .map(
                  (r) => `
              <div class="review-item">
                <div class="review-item-top">
                  <strong>${r.nama}</strong>
                  <span style="color:var(--accent);">${"★".repeat(r.rating)}</span>
                </div>
                <p>${r.komentar}</p>
              </div>`
                )
                .join("")
        }
      </div>

      <form class="review-form" id="modalReviewForm">
        <strong>Tulis Ulasan Anda</strong>
        <div class="form-grid">
          <input type="text" id="reviewNameInput" placeholder="Nama Anda..." required />
          <select id="reviewRatingInput">
            <option value="5">★★★★★ (5/5)</option>
            <option value="4">★★★★☆ (4/5)</option>
            <option value="3">★★★☆☆ (3/5)</option>
            <option value="2">★★☆☆☆ (2/5)</option>
            <option value="1">★☆☆☆☆ (1/5)</option>
          </select>
        </div>
        <textarea id="reviewCommentInput" rows="2" placeholder="Bagaimana kualitas produknya?" required></textarea>
        <button type="submit" class="btn btn-primary btn-sm">Kirim Ulasan</button>
      </form>
    </div>

    <!-- Produk Terkait -->
    ${
      related.length > 0
        ? `<div class="modal-extra-section">
            <h4>Produk Terkait</h4>
            <div class="related-grid">
              ${related
                .map(
                  (rel) => `
                <div class="related-card" data-related-id="${rel.id}">
                  <img src="${rel.galeri[0]}" alt="${rel.nama}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
                  <div class="related-card-info">
                    <strong>${rel.nama}</strong>
                    <span class="text-primary">${formatRupiah(getEffectivePrice(rel))}</span>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>`
        : ""
    }
  `;

  // Gallery thumb switch
  body.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeGalleryIndex = Number(btn.dataset.imgIndex);
      renderProductModal();
    });
  });

  // Variant switch
  body.querySelectorAll("#modalVariantOptions .variant-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.selectedVariant = chip.dataset.variant;
      renderProductModal();
    });
  });

  document.getElementById("modalQtyMinus")?.addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      renderProductModal();
    }
  });

  document.getElementById("modalQtyPlus")?.addEventListener("click", () => {
    if (state.modalQty < product.stok) {
      state.modalQty += 1;
      renderProductModal();
    }
  });

  document.getElementById("modalAddToCartBtn")?.addEventListener("click", () => {
    addToCart(product.id, state.selectedVariant, state.modalQty);
    closeProductModal();
  });

  document.getElementById("modalBuyNowBtn")?.addEventListener("click", () => {
    addToCart(product.id, state.selectedVariant, state.modalQty);
    closeProductModal();
    openCheckoutModal();
  });

  document.getElementById("modalWishlistBtn")?.addEventListener("click", () => {
    toggleWishlist(product.id);
  });

  document.getElementById("modalReviewForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("reviewNameInput").value.trim();
    const rating = Number(document.getElementById("reviewRatingInput").value);
    const komentar = document.getElementById("reviewCommentInput").value.trim();
    if (!nama || !komentar) return;

    if (!state.customReviews[product.id]) state.customReviews[product.id] = [];
    state.customReviews[product.id].unshift({ nama, rating, komentar });
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(state.customReviews));
    showToast("Terima kasih! Ulasan Anda berhasil ditambahkan.", "success");
    renderProductModal();
    renderProducts();
  });

  body.querySelectorAll(".related-card").forEach((card) => {
    card.addEventListener("click", () => openProductModal(Number(card.dataset.relatedId)));
  });
};

// =========================================================
// 10. KERANJANG BELANJA (CART DRAWER)
// =========================================================
const addToCart = (productId, variant, qty = 1) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || product.stok <= 0) {
    showToast("Maaf, stok produk sedang habis", "error");
    return;
  }

  const chosenVariant = variant || product.varian[0] || "Standar";
  const existingItem = state.cart.find((item) => item.id === product.id && item.variant === chosenVariant);

  if (existingItem) {
    const nextQty = existingItem.qty + qty;
    if (nextQty > product.stok) {
      existingItem.qty = product.stok;
      showToast(`Maksimal stok ${product.nama} (${product.stok}) tercapai`, "info");
    } else {
      existingItem.qty = nextQty;
      showToast(`${product.nama} (${chosenVariant}) ditambahkan`, "success");
    }
  } else {
    state.cart.push({
      id: product.id,
      nama: product.nama,
      variant: chosenVariant,
      harga: getEffectivePrice(product),
      qty: Math.min(qty, product.stok),
      gambar: product.galeri[0]
    });
    showToast(`${product.nama} ditambahkan ke keranjang`, "success");
  }

  saveCart();
  renderCart();
};

const updateCartItemQty = (index, delta) => {
  const item = state.cart[index];
  if (!item) return;

  const product = PRODUCTS.find((p) => p.id === item.id);
  const maxStock = product ? product.stok : 99;
  const nextQty = item.qty + delta;

  if (nextQty <= 0) {
    removeCartItem(index);
    return;
  }
  if (nextQty > maxStock) {
    showToast(`Stok tersedia hanya ${maxStock}`, "error");
    return;
  }

  item.qty = nextQty;
  saveCart();
  renderCart();
};

const removeCartItem = (index) => {
  const removed = state.cart[index];
  state.cart.splice(index, 1);
  saveCart();
  renderCart();
  if (removed) showToast(`${removed.nama} dihapus dari keranjang`, "info");
};

const clearCart = () => {
  if (state.cart.length === 0) return;
  state.cart = [];
  state.promoCode = "";
  saveCart();
  savePromo();
  renderCart();
  showToast("Keranjang berhasil dikosongkan", "info");
};

const calculateCartTotals = (shippingMethod = "") => {
  const subtotal = state.cart.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const promo = PROMO_CODES[state.promoCode];

  let discount = 0;
  if (promo && subtotal >= promo.minSpend) {
    discount = promo.type === "percent" ? Math.round(subtotal * promo.value) : promo.value;
  }

  let shippingCost = 0;
  if (shippingMethod === "Kurir Lokal") {
    shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10000;
  } else if (shippingMethod === "Ekspedisi") {
    shippingCost = 18000;
  }

  const total = Math.max(0, subtotal - discount + shippingCost);
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);

  return { subtotal, discount, shippingCost, total, totalItems };
};

const renderCart = () => {
  const container = document.getElementById("cartItemsContainer");
  const badge = document.getElementById("cartBadge");
  const drawerCount = document.getElementById("drawerItemCount");
  const subtotalEl = document.getElementById("cartSubtotal");
  const discountEl = document.getElementById("cartDiscount");
  const totalEl = document.getElementById("cartTotal");
  const promoInfo = document.getElementById("promoActiveInfo");
  const promoLabel = document.getElementById("activePromoLabel");
  const checkoutBtn = document.getElementById("proceedCheckoutBtn");
  const freeText = document.getElementById("freeShippingText");
  const freeFill = document.getElementById("freeShippingFill");

  const { subtotal, discount, total, totalItems } = calculateCartTotals();

  badge.textContent = totalItems;
  drawerCount.textContent = `${totalItems} barang`;
  subtotalEl.textContent = formatRupiah(subtotal);
  discountEl.textContent = `-${formatRupiah(discount)}`;
  totalEl.textContent = formatRupiah(total);

  // Free shipping progress bar
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  freeFill.style.width = `${progressPct}%`;
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    freeText.innerHTML = `<i class="fa-solid fa-circle-check text-primary"></i> Selamat! Anda dapat <strong>Gratis Ongkir Kurir Lokal</strong>!`;
  } else {
    const sisa = FREE_SHIPPING_THRESHOLD - subtotal;
    freeText.textContent = `Belanja ${formatRupiah(sisa)} lagi untuk Gratis Ongkir Kurir Lokal!`;
  }

  if (state.promoCode && PROMO_CODES[state.promoCode]) {
    promoInfo.classList.remove("hidden");
    promoLabel.textContent = `${state.promoCode} (${PROMO_CODES[state.promoCode].label})`;
  } else {
    promoInfo.classList.add("hidden");
  }

  checkoutBtn.disabled = state.cart.length === 0;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>Keranjang masih kosong</h4>
        <p>Yuk pilih produk UMKM favorit Anda terlebih dahulu!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img src="${item.gambar}" alt="${item.nama}" class="cart-item-img" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${item.nama}</div>
              <div class="cart-item-variant">Varian: ${item.variant}</div>
            </div>
            <button type="button" class="cart-remove-btn" data-index="${index}" aria-label="Hapus barang">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <div class="cart-item-bottom">
            <span class="cart-item-price">${formatRupiah(item.harga * item.qty)}</span>
            <div class="qty-control qty-control-sm">
              <button type="button" class="cart-qty-minus" data-index="${index}">-</button>
              <span>${item.qty}</span>
              <button type="button" class="cart-qty-plus" data-index="${index}">+</button>
            </div>
          </div>
        </div>
      </div>`
    )
    .join("");
};

const openCartDrawer = () => {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  document.getElementById("cartOverlay").classList.remove("hidden");
};

const closeCartDrawer = () => {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  document.getElementById("cartOverlay").classList.add("hidden");
};

const applyPromoCode = (codeRaw) => {
  const code = codeRaw.trim().toUpperCase();
  if (!code) {
    showToast("Masukkan kode promo terlebih dahulu", "error");
    return;
  }

  const promo = PROMO_CODES[code];
  if (!promo) {
    showToast("Kode promo tidak valid", "error");
    return;
  }

  const { subtotal } = calculateCartTotals();
  if (subtotal < promo.minSpend) {
    showToast(`Minimal belanja ${formatRupiah(promo.minSpend)} untuk kode ${code}`, "error");
    return;
  }

  state.promoCode = code;
  savePromo();
  renderCart();
  document.getElementById("promoCodeInput").value = "";
  showToast(`Kode promo ${code} berhasil diterapkan!`, "success");
};

// =========================================================
// 11. CHECKOUT, ONGKIR DINAMIS & WHATSAPP
// =========================================================
const generateOrderNumber = () => {
  const now = new Date();
  const todayKey = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;

  const savedSeq = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDER_SEQ) || "{}");
  const nextNumber = savedSeq.date === todayKey ? savedSeq.count + 1 : 1;
  localStorage.setItem(STORAGE_KEYS.ORDER_SEQ, JSON.stringify({ date: todayKey, count: nextNumber }));
  return `ORD-${todayKey}-${String(nextNumber).padStart(2, "0")}`;
};

const updateCheckoutSummary = () => {
  const shippingMethod = document.getElementById("shippingMethod").value;
  const { subtotal, discount, shippingCost, total, totalItems } = calculateCartTotals(shippingMethod);

  document.getElementById("checkoutItemCount").textContent = `${totalItems} item`;
  document.getElementById("checkoutSubtotalAmount").textContent = formatRupiah(subtotal);
  document.getElementById("checkoutDiscountAmount").textContent = `-${formatRupiah(discount)}`;
  document.getElementById("checkoutShippingAmount").textContent =
    shippingCost === 0 && shippingMethod ? "Gratis (Rp0)" : formatRupiah(shippingCost);
  document.getElementById("checkoutTotalAmount").textContent = formatRupiah(total);

  document.getElementById("checkoutItemsPreview").innerHTML = state.cart
    .map(
      (item) => `
      <div class="checkout-preview-row">
        <span>${item.nama} (${item.variant}) x${item.qty}</span>
        <strong>${formatRupiah(item.harga * item.qty)}</strong>
      </div>`
    )
    .join("");
};

const openCheckoutModal = () => {
  if (state.cart.length === 0) {
    showToast("Keranjang belanja masih kosong", "error");
    return;
  }

  updateCheckoutSummary();
  closeCartDrawer();
  const overlay = document.getElementById("checkoutModalOverlay");
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
};

const closeCheckoutModal = () => {
  const overlay = document.getElementById("checkoutModalOverlay");
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
};

const handleCheckoutSubmit = (event) => {
  event.preventDefault();

  const buyerName = document.getElementById("buyerName").value.trim();
  const buyerPhone = document.getElementById("buyerPhone").value.trim();
  const buyerAddress = document.getElementById("buyerAddress").value.trim();
  const shippingMethod = document.getElementById("shippingMethod").value;
  const paymentMethod = document.getElementById("paymentMethod").value;
  const orderNotes = document.getElementById("orderNotes").value.trim();

  if (!buyerName || !buyerPhone || !buyerAddress || !shippingMethod || !paymentMethod) {
    showToast("Mohon lengkapi semua data wajib bertanda *", "error");
    return;
  }

  if (buyerPhone.replace(/\D/g, "").length < 9) {
    showToast("Nomor WhatsApp tidak valid", "error");
    return;
  }

  const { subtotal, discount, shippingCost, total } = calculateCartTotals(shippingMethod);
  const orderId = generateOrderNumber();
  const orderDate = new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

  const orderRecord = {
    orderId,
    date: orderDate,
    buyerName,
    buyerPhone,
    buyerAddress,
    shippingMethod,
    paymentMethod,
    orderNotes,
    promoCode: state.promoCode || null,
    subtotal,
    discount,
    shippingCost,
    total,
    items: state.cart.map((item) => ({ ...item }))
  };

  state.history.unshift(orderRecord);
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
  updateHistoryBadge();

  const itemLines = orderRecord.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.nama} (${item.variant}) x${item.qty} = ${formatRupiah(item.harga * item.qty)}`
    )
    .join("\n");

  const waMessage = [
    `*PESANAN BARU - TOKO BERKAH LOKAL*`,
    `No. Pesanan: *${orderId}*`,
    `Tanggal: ${orderDate}`,
    ``,
    `*Daftar Barang:*`,
    itemLines,
    ``,
    `Subtotal: ${formatRupiah(subtotal)}`,
    discount > 0 ? `Diskon (${state.promoCode}): -${formatRupiah(discount)}` : null,
    `Ongkos Kirim (${shippingMethod}): ${shippingCost === 0 ? "Gratis" : formatRupiah(shippingCost)}`,
    `*Total Bayar: ${formatRupiah(total)}*`,
    ``,
    `*Data Pembeli:*`,
    `Nama: ${buyerName}`,
    `No. WA: ${buyerPhone}`,
    `Alamat: ${buyerAddress}`,
    `Pembayaran: ${paymentMethod}`,
    orderNotes ? `Catatan: ${orderNotes}` : null,
    ``,
    `Mohon konfirmasi pesanan saya ya. Terima kasih!`
  ]
    .filter((line) => line !== null)
    .join("\n");

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  state.cart = [];
  state.promoCode = "";
  saveCart();
  savePromo();
  renderCart();
  event.target.reset();
  document.getElementById("paymentInfoBox").classList.add("hidden");
  closeCheckoutModal();

  showToast(`Pesanan ${orderId} tersimpan! Membuka WhatsApp...`, "success");
  window.open(waUrl, "_blank", "noopener,noreferrer");
};

// =========================================================
// 12. RIWAYAT PESANAN, REORDER & STRUK CETAK
// =========================================================
const updateHistoryBadge = () => {
  const badge = document.getElementById("historyBadge");
  badge.textContent = state.history.length;
  badge.classList.toggle("hidden", state.history.length === 0);
};

const openHistoryModal = () => {
  renderHistoryList();
  const overlay = document.getElementById("historyModalOverlay");
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
};

const closeHistoryModal = () => {
  const overlay = document.getElementById("historyModalOverlay");
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
};

const renderHistoryList = () => {
  const container = document.getElementById("historyList");
  const keyword = state.historySearch.trim().toLowerCase();

  const filtered = state.history.filter(
    (o) =>
      !keyword ||
      o.orderId.toLowerCase().includes(keyword) ||
      o.buyerName.toLowerCase().includes(keyword)
  );

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-receipt"></i>
        <h4>Belum ada riwayat pesanan</h4>
        <p>Pesanan yang Anda kirim via WhatsApp akan tersimpan otomatis di perangkat ini.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered
    .map(
      (order) => `
      <div class="history-card">
        <div class="history-top">
          <span class="history-order-id">${order.orderId}</span>
          <span class="history-date">${order.date}</span>
        </div>
        <div style="font-size:0.82rem;"><strong>${order.buyerName}</strong> • ${order.shippingMethod} (${order.paymentMethod})</div>
        <ul class="history-items">
          ${order.items
            .map(
              (item) =>
                `<li>${item.nama} (${item.variant}) x${item.qty} — ${formatRupiah(item.harga * item.qty)}</li>`
            )
            .join("")}
        </ul>
        <div class="history-bottom">
          <strong>Total: ${formatRupiah(order.total)}</strong>
          <div class="history-actions">
            <button type="button" class="btn btn-outline btn-sm receipt-btn" data-order-id="${order.orderId}">
              <i class="fa-solid fa-receipt"></i> Struk
            </button>
            <button type="button" class="btn btn-primary btn-sm reorder-btn" data-order-id="${order.orderId}">
              <i class="fa-solid fa-rotate-right"></i> Pesan Lagi
            </button>
          </div>
        </div>
      </div>`
    )
    .join("");
};

const openReceiptModal = (orderId) => {
  const order = state.history.find((o) => o.orderId === orderId);
  if (!order) return;

  const content = document.getElementById("receiptContent");
  content.innerHTML = `
    <div class="receipt-center">
      <strong>TOKO BERKAH LOKAL</strong><br/>
      <small>Jl. Merdeka Kreatif No. 45, Bandung</small><br/>
      <small>${order.date}</small>
    </div>
    <div class="receipt-divider"></div>
    <div class="receipt-row"><span>No. Order</span><strong>${order.orderId}</strong></div>
    <div class="receipt-row"><span>Pembeli</span><span>${order.buyerName}</span></div>
    <div class="receipt-row"><span>Kirim</span><span>${order.shippingMethod}</span></div>
    <div class="receipt-row"><span>Bayar</span><span>${order.paymentMethod}</span></div>
    <div class="receipt-divider"></div>
    ${order.items
      .map(
        (it) => `
      <div class="receipt-row">
        <span>${it.nama} (${it.variant}) x${it.qty}</span>
        <span>${formatRupiah(it.harga * it.qty)}</span>
      </div>`
      )
      .join("")}
    <div class="receipt-divider"></div>
    <div class="receipt-row"><span>Subtotal</span><span>${formatRupiah(order.subtotal)}</span></div>
    <div class="receipt-row"><span>Diskon</span><span>-${formatRupiah(order.discount || 0)}</span></div>
    <div class="receipt-row"><span>Ongkir</span><span>${formatRupiah(order.shippingCost || 0)}</span></div>
    <div class="receipt-row"><strong>TOTAL</strong><strong>${formatRupiah(order.total)}</strong></div>
    <div class="receipt-divider"></div>
    <div class="receipt-center"><small>Terima kasih telah mendukung UMKM lokal!</small></div>
  `;

  document.getElementById("receiptModalOverlay").classList.remove("hidden");
};

// =========================================================
// 13. EVENT LISTENERS & BOOTSTRAP
// =========================================================
const initEventListeners = () => {
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

  // Mobile Menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Hero Promo Button
  document.getElementById("heroPromoFilterBtn").addEventListener("click", () => {
    state.category = "Promo";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "Promo");
    });
    renderProducts();
    document.getElementById("produk").scrollIntoView({ behavior: "smooth" });
  });

  // Copy Promo Code
  document.getElementById("copyPromoBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("UMKM10");
      showToast("Kode promo UMKM10 disalin!", "success");
    } catch {
      showToast("Gunakan kode UMKM10 saat checkout!", "info");
    }
  });

  // Live Search & Filters
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !state.search);
    renderProducts();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderProducts();
  });

  document.getElementById("categoryFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.category;
    renderProducts();
  });

  document.getElementById("priceRangeSelect").addEventListener("change", (e) => {
    state.priceRange = e.target.value;
    renderProducts();
  });

  document.getElementById("onlyAvailableCheckbox").addEventListener("change", (e) => {
    state.onlyAvailable = e.target.checked;
    renderProducts();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById("resetFilterBtn").addEventListener("click", () => {
    state.category = "Semua";
    state.priceRange = "all";
    state.onlyAvailable = false;
    state.sort = "terbaru";
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    document.getElementById("priceRangeSelect").value = "all";
    document.getElementById("onlyAvailableCheckbox").checked = false;
    document.getElementById("sortSelect").value = "terbaru";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === "Semua");
    });
    renderProducts();
  });

  // Product Grid Delegation
  document.getElementById("productGrid").addEventListener("click", (e) => {
    const wishBtn = e.target.closest(".wishlist-card-btn");
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(Number(wishBtn.dataset.wishlistId));
      return;
    }

    const quickAdd = e.target.closest(".quick-add-btn");
    if (quickAdd) {
      e.stopPropagation();
      addToCart(Number(quickAdd.dataset.productId));
      return;
    }

    const buyNow = e.target.closest(".buy-now-card-btn");
    if (buyNow) {
      e.stopPropagation();
      addToCart(Number(buyNow.dataset.productId));
      openCheckoutModal();
      return;
    }

    const card = e.target.closest(".product-card");
    if (card) openProductModal(Number(card.dataset.productId));
  });

  // Product Modal Close
  document.getElementById("closeProductModalBtn").addEventListener("click", closeProductModal);
  document.getElementById("productModalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "productModalOverlay") closeProductModal();
  });

  // Wishlist Modal
  document.getElementById("wishlistOpenBtn").addEventListener("click", openWishlistModal);
  document.getElementById("closeWishlistModalBtn").addEventListener("click", closeWishlistModal);
  document.getElementById("wishlistModalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "wishlistModalOverlay") closeWishlistModal();
  });
  document.getElementById("wishlistList").addEventListener("click", (e) => {
    const addBtn = e.target.closest(".wishlist-to-cart-btn");
    const remBtn = e.target.closest(".wishlist-remove-btn");
    if (addBtn) addToCart(Number(addBtn.dataset.id));
    if (remBtn) {
      toggleWishlist(Number(remBtn.dataset.id));
      renderWishlistModal();
    }
  });

  // Cart Drawer
  document.getElementById("cartOpenBtn").addEventListener("click", openCartDrawer);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartOverlay").addEventListener("click", closeCartDrawer);
  document.getElementById("clearCartBtn").addEventListener("click", clearCart);

  document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
    const minusBtn = e.target.closest(".cart-qty-minus");
    const plusBtn = e.target.closest(".cart-qty-plus");
    const removeBtn = e.target.closest(".cart-remove-btn");
    if (minusBtn) updateCartItemQty(Number(minusBtn.dataset.index), -1);
    if (plusBtn) updateCartItemQty(Number(plusBtn.dataset.index), 1);
    if (removeBtn) removeCartItem(Number(removeBtn.dataset.index));
  });

  document.querySelectorAll(".voucher-mini-chip").forEach((chip) => {
    chip.addEventListener("click", () => applyPromoCode(chip.dataset.code));
  });

  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    applyPromoCode(document.getElementById("promoCodeInput").value);
  });

  document.getElementById("removePromoBtn").addEventListener("click", () => {
    state.promoCode = "";
    savePromo();
    renderCart();
    showToast("Kode promo dihapus", "info");
  });

  // Checkout Modal
  document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);
  document.getElementById("closeCheckoutModalBtn").addEventListener("click", closeCheckoutModal);
  document.getElementById("checkoutModalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "checkoutModalOverlay") closeCheckoutModal();
  });
  document.getElementById("shippingMethod").addEventListener("change", updateCheckoutSummary);
  document.getElementById("paymentMethod").addEventListener("change", (e) => {
    const box = document.getElementById("paymentInfoBox");
    const val = e.target.value;
    if (val === "Transfer Bank") {
      box.innerHTML = `<strong>Info Transfer Bank:</strong> BCA 1234567890 / BRI 0987654321 a.n. Toko Berkah Lokal. Bukti transfer dikirim via WhatsApp setelah checkout.`;
      box.classList.remove("hidden");
    } else if (val === "QRIS") {
      box.innerHTML = `<strong>Info QRIS:</strong> Kode QRIS resmi akan dikirimkan oleh admin kami di WhatsApp setelah Anda klik Kirim Pesanan.`;
      box.classList.remove("hidden");
    } else {
      box.classList.add("hidden");
    }
  });
  document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

  // History & Receipt Modal
  document.getElementById("historyBtn").addEventListener("click", openHistoryModal);
  document.getElementById("closeHistoryModalBtn").addEventListener("click", closeHistoryModal);
  document.getElementById("historyModalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "historyModalOverlay") closeHistoryModal();
  });
  document.getElementById("historySearchInput").addEventListener("input", (e) => {
    state.historySearch = e.target.value;
    renderHistoryList();
  });
  document.getElementById("clearHistoryBtn").addEventListener("click", () => {
    if (state.history.length === 0) return;
    state.history = [];
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    updateHistoryBadge();
    renderHistoryList();
    showToast("Riwayat pesanan dibersihkan", "info");
  });
  document.getElementById("historyList").addEventListener("click", (e) => {
    const reorderBtn = e.target.closest(".reorder-btn");
    const receiptBtn = e.target.closest(".receipt-btn");
    if (reorderBtn) {
      const order = state.history.find((o) => o.orderId === reorderBtn.dataset.orderId);
      if (order) {
        order.items.forEach((it) => addToCart(it.id, it.variant, it.qty));
        closeHistoryModal();
        openCartDrawer();
      }
    }
    if (receiptBtn) openReceiptModal(receiptBtn.dataset.orderId);
  });

  document.getElementById("closeReceiptModalBtn").addEventListener("click", () => {
    document.getElementById("receiptModalOverlay").classList.add("hidden");
  });
  document.getElementById("printReceiptBtn").addEventListener("click", () => window.print());

  // Newsletter
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("newsletterInput").value.trim();
    if (!val) return;
    showToast("Berhasil mendaftar info promo mingguan!", "success");
    e.target.reset();
  });

  // FAQ Accordion
  document.getElementById("faqList").addEventListener("click", (e) => {
    const questionBtn = e.target.closest(".faq-question");
    if (!questionBtn) return;
    const item = questionBtn.closest(".faq-item");
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((el) => {
      el.classList.remove("active");
      el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isActive) {
      item.classList.add("active");
      questionBtn.setAttribute("aria-expanded", "true");
    }
  });

  // Floating WA & Year
  const floatingWa = document.getElementById("floatingWaBtn");
  if (floatingWa) {
    floatingWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Halo Toko Berkah Lokal, saya ingin bertanya tentang produk UMKM."
    )}`;
  }
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Escape Key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeWishlistModal();
      closeCheckoutModal();
      closeHistoryModal();
      closeCartDrawer();
      document.getElementById("receiptModalOverlay").classList.add("hidden");
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  startFlashCountdown();
  initEventListeners();
  updateWishlistBadge();
  updateHistoryBadge();
  renderProducts();
  renderCart();
});
