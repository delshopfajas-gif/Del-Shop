const WHATSAPP_NUMBER = "50369351467";
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzcY-DC4t92hMmfsNNT9ar4Dbp1Fe1QoT4Fy41K0B18xtk1TsBzGmZCS7hkjWWfSMO7/exec";

const SLIDES = [
  {
    mode: "logo",
    img: "img/41.jpg",
    phrase: ""
  }
];

const CATEGORIES = [
  { slug: "faja", label: "FAJAS", img: "img/1.jpeg" },
  { slug: "bra", label: "BRAS", img: "img/42.jpeg" },
  { slug: "body", label: "BODYS", img: "img/28.jpeg" },
  { slug: "short", label: "SHORTS", img: "img/50.jpeg" }
];

let slideIdx = 0;
let modalSlideIdx = 0;
let activeCat = "todos";
let activeSize = "todas";
let currentProd = null;
let selectedSz = "S";
let qty = 1;
let cart = [];

function injectCategoryCardStyles() {
  if (document.getElementById("delsCatCardStyles")) return;
  const style = document.createElement("style");
  style.id = "delsCatCardStyles";
  style.textContent = `
    #catsSection .section-heading {
      text-align: center;
      margin-bottom: 14px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      font-size: 13px;
      font-weight: 600;
    }
    #catsSection .cat-cards-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      padding: 0 12px;
    }
    @media (min-width: 768px) {
      #catsSection .cat-cards-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 14px;
        max-width: 1120px;
        margin: 0 auto;
      }
    }
    #catsSection .cat-photo-card {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 4 / 4.4;
      padding: 0;
      border: none;
      outline: none;
      border-radius: 0;
      overflow: hidden;
      cursor: pointer;
      background: #f4f4f4;
      text-align: left;
      transition: opacity 0.2s ease;
    }
    #catsSection .cat-photo-card:hover {
      opacity: 0.96;
    }
    #catsSection .cat-photo-card.active {
      box-shadow: inset 0 -3px 0 #ffffff;
    }
    #catsSection .cat-photo-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    #catsSection .cat-photo-card::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.08) 42%, rgba(0, 0, 0, 0) 100%);
      pointer-events: none;
    }
    #catsSection .cat-photo-label {
      position: absolute;
      left: 12px;
      bottom: 10px;
      z-index: 2;
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    #catsSection .cat-reset-row {
      text-align: center;
      margin-top: 10px;
    }
    #catsSection .cat-reset-btn {
      background: none;
      border: none;
      font-size: 11px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      text-decoration: underline;
      cursor: pointer;
      color: #222222;
    }
    .product-img-box {
      position: relative;
    }
    .prod-badge {
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 2;
      padding: 3px 8px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    .prod-badge.soldout {
      background: #1f1f1f;
      color: #ffffff;
    }
    .prod-badge.offer {
      background: #341842;
      color: #ffffff;
    }
    .price-old {
      text-decoration: line-through;
      opacity: 0.55;
      font-size: 0.88em;
      margin-right: 6px;
    }
    .product-open-btn.is-soldout,
    #mAddBtn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  `;
  document.head.appendChild(style);
}

function getAllProducts() {
  if (Array.isArray(window.PRODUCTS)) return window.PRODUCTS;
  if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) return PRODUCTS;
  return [];
}

function fixDriveUrl(rawUrl) {
  const val = String(rawUrl || "").trim();
  if (!val || val === "-") return "";
  const m1 = val.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (m1 && m1[1]) return `https://lh3.googleusercontent.com/d/${m1[1]}`;
  const m2 = val.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (val.includes("drive.google.com") && m2 && m2[1]) return `https://lh3.googleusercontent.com/d/${m2[1]}`;
  return val;
}

function getEffectivePrice(prod) {
  if (prod && prod.isOffer && Number(prod.offerPrice) > 0) {
    return Number(prod.offerPrice);
  }
  return Number(prod && prod.price ? prod.price : 0);
}

function isProductAccessory(prod) {
  if (!prod) return false;
  if (prod.isAccessory === true) return true;
  if (!Array.isArray(prod.sizes) || prod.sizes.length === 0) return true;
  return prod.sizes.length === 1 && String(prod.sizes[0]).trim() === "-";
}

function getProductImages(prod) {
  if (!prod) return [];
  if (Array.isArray(prod.gallery) && prod.gallery.length) {
    return prod.gallery.map(fixDriveUrl).filter(Boolean);
  }
  const single = fixDriveUrl(prod.image);
  return single ? [single] : [];
}

function renderModalCarousel() {
  const imgs = getProductImages(currentProd);
  if (!imgs.length) return;

  modalSlideIdx = ((modalSlideIdx % imgs.length) + imgs.length) % imgs.length;
  const imgEl = document.getElementById("mImg");
  const prevBtn = document.getElementById("mPrevBtn");
  const nextBtn = document.getElementById("mNextBtn");
  const dotsEl = document.getElementById("mDots");
  const thumbsEl = document.getElementById("mThumbs");

  if (imgEl) {
    imgEl.src = imgs[modalSlideIdx];
    imgEl.alt = `${currentProd.name} - foto ${modalSlideIdx + 1}`;
  }

  const multiple = imgs.length > 1;
  if (prevBtn) prevBtn.style.display = multiple ? "inline-flex" : "none";
  if (nextBtn) nextBtn.style.display = multiple ? "inline-flex" : "none";

  if (dotsEl) {
    dotsEl.innerHTML = multiple
      ? imgs.map((_, i) => `<button type="button" class="modal-dot ${i === modalSlideIdx ? "active" : ""}" onclick="setModalSlide(${i})" aria-label="Foto ${i + 1}"></button>`).join("")
      : "";
  }

  if (thumbsEl) {
    thumbsEl.innerHTML = multiple
      ? imgs.map((src, i) => `<button type="button" class="modal-thumb ${i === modalSlideIdx ? "active" : ""}" onclick="setModalSlide(${i})" aria-label="Miniatura ${i + 1}"><img src="${src}" alt="" /></button>`).join("")
      : "";
  }
}

function setModalSlide(idx) {
  modalSlideIdx = idx;
  renderModalCarousel();
}

function moveModalSlide(delta) {
  modalSlideIdx += delta;
  renderModalCarousel();
}

function goSlide(idx) {
  if (!SLIDES.length) return;
  slideIdx = (idx + SLIDES.length) % SLIDES.length;
  const s = SLIDES[slideIdx];
  const carouselEl = document.getElementById("heroCarousel");
  const boxEl = document.getElementById("heroSlideBox");
  const logoEl = document.getElementById("heroBannerImg");
  const phraseEl = document.getElementById("heroPhrase");

  if (!carouselEl || !boxEl || !logoEl || !phraseEl) return;

  if (s.mode === "logo") {
    carouselEl.classList.remove("slide-fajas");
    logoEl.style.display = "block";
    if (s.img) logoEl.src = fixDriveUrl(s.img);
    phraseEl.style.display = "none";
  } else {
    carouselEl.classList.add("slide-fajas");
    logoEl.style.display = "none";
    phraseEl.style.display = "block";
    phraseEl.textContent = s.phrase;
  }

  boxEl.classList.remove("slide-fade");
  void boxEl.offsetWidth;
  boxEl.classList.add("slide-fade");

  document.querySelectorAll("#carouselDots .carousel-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === slideIdx);
  });
}

function formatCatLabel(slug) {
  const clean = String(slug || "").trim().toLowerCase();
  const map = {
    faja: "FAJAS",
    bra: "BRAS",
    body: "BODYS",
    short: "SHORTS",
    oferta: "OFERTAS"
  };
  return map[clean] || clean.toUpperCase();
}

function syncDynamicCategories(productsList, configObj) {
  const seen = new Set();
  const dynamicCats = [];
  const cfgCats = (configObj && configObj.categories) || {};

  productsList.forEach(p => {
    const clean = String(p.category || "").trim().toLowerCase();
    if (!clean || clean === "oferta" || seen.has(clean)) return;
    seen.add(clean);
    dynamicCats.push({
      slug: clean,
      label: formatCatLabel(clean),
      img: fixDriveUrl(cfgCats[clean] || p.image || "")
    });
  });

  Object.keys(cfgCats).forEach(slug => {
    const clean = String(slug || "").trim().toLowerCase();
    if (!clean || clean === "oferta" || seen.has(clean)) return;
    seen.add(clean);
    dynamicCats.push({
      slug: clean,
      label: formatCatLabel(clean),
      img: fixDriveUrl(cfgCats[clean] || "")
    });
  });

  const hasOffers = productsList.some(p => Boolean(p.isOffer));
  if (hasOffers) {
    const firstOffer = productsList.find(p => Boolean(p.isOffer));
    dynamicCats.push({
      slug: "oferta",
      label: "OFERTAS",
      img: fixDriveUrl(cfgCats.oferta || (firstOffer ? firstOffer.image : ""))
    });
  }

  if (dynamicCats.length) {
    CATEGORIES.length = 0;
    dynamicCats.forEach(c => CATEGORIES.push(c));
  }
}

function renderMenuCategories() {
  const menuLinks = document.getElementById("menuLinks");
  if (!menuLinks) return;

  const catButtonsHtml = CATEGORIES.map(c => `
    <button type="button" onclick="filterCat('${c.slug}'); closeAll();">
      ${c.label}
    </button>
  `).join("");

  menuLinks.innerHTML = `
    <button type="button" onclick="resetAll(); closeAll();">Todo el Catálogo</button>
    ${catButtonsHtml}
    <button type="button" onclick="openCart();">Carrito</button>
  `;
}

function renderCategories() {
  injectCategoryCardStyles();
  const sec = document.getElementById("catsSection");
  renderMenuCategories();

  if (!sec) return;
  if (!CATEGORIES.length) {
    sec.innerHTML = "";
    return;
  }

  sec.innerHTML = `
    <div class="section-heading">Categorías</div>
    <div class="cat-cards-grid">
      ${CATEGORIES.map(c => `
        <button type="button" class="cat-photo-card ${activeCat === c.slug ? "active" : ""}" onclick="filterCat('${c.slug}')">
          <img src="${fixDriveUrl(c.img)}" alt="${c.label}" loading="lazy" />
          <span class="cat-photo-label">${c.label}</span>
        </button>
      `).join("")}
    </div>
    ${activeCat !== "todos" ? `
      <div class="cat-reset-row">
        <button type="button" class="cat-reset-btn" onclick="resetAll()">Ver todo el catálogo</button>
      </div>
    ` : ""}
  `;
}

function filterCat(slug) {
  activeCat = String(slug || "todos").trim().toLowerCase();
  renderCategories();
  renderProducts();
  const gridEl = document.getElementById("grid");
  if (gridEl) gridEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function filterSize(sz, btn) {
  activeSize = sz;
  document.querySelectorAll("#sizeFilterBar .size-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderProducts();
}

function resetAll() {
  activeCat = "todos";
  activeSize = "todas";
  document.querySelectorAll("#sizeFilterBar .size-btn").forEach((b, i) => b.classList.toggle("active", i === 0));
  renderCategories();
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("grid");
  const sourceList = getAllProducts();

  const list = sourceList.filter(p => {
    const prodCat = String(p.category || "").trim().toLowerCase();
    const okCat = activeCat === "todos"
      ? true
      : (activeCat === "oferta" ? Boolean(p.isOffer) : prodCat === activeCat);

    const okSz = activeSize === "todas"
      ? true
      : (Array.isArray(p.sizes) && p.sizes.includes(activeSize));

    return okCat && okSz;
  });

  if (!list.length) {
    grid.innerHTML = '<p style="font-size:12px; color:#6A5D70; grid-column:1 / -1; text-align:center; padding:24px;">No hay productos en esta categoría o talla todavía.</p>';
    return;
  }

  grid.innerHTML = list.map((p, idx) => {
    const soldOut = Boolean(p.isSoldOut);
    const hasOffer = Boolean(p.isOffer) && Number(p.offerPrice) > 0;
    const badgeHtml = soldOut
      ? '<span class="prod-badge soldout">Agotado</span>'
      : (hasOffer ? '<span class="prod-badge offer">Oferta</span>' : "");

    const priceHtml = hasOffer
      ? `<span class="price-old">$${Number(p.price).toFixed(2)}</span>$${Number(p.offerPrice).toFixed(2)}`
      : `$${Number(p.price).toFixed(2)}`;

    const cardImg = fixDriveUrl(p.image);

    return `
      <article class="product-card" style="animation-delay: ${0.16 + idx * 0.08}s;" onclick="openModal(${p.id})">
        <div class="product-img-box">
          ${badgeHtml}
          <img src="${cardImg}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-meta">
          <h2 class="product-name">${p.name}</h2>
          <div class="product-price">${priceHtml}</div>
          <button type="button" class="product-open-btn ${soldOut ? "is-soldout" : ""}">
            ${soldOut ? "Agotado" : "Ver producto"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function toggleModalSizeVisibility(show) {
  const sizesWrap = document.getElementById("mSizes");
  if (!sizesWrap) return;
  sizesWrap.style.display = show ? "" : "none";

  const prev = sizesWrap.previousElementSibling;
  if (prev && /talla/i.test(prev.textContent || "")) {
    prev.style.display = show ? "" : "none";
  }
}

function openModal(id) {
  const p = getAllProducts().find(x => x.id === id);
  if (!p) return;
  currentProd = p;
  modalSlideIdx = 0;
  qty = 1;

  const accessory = isProductAccessory(p);
  const availSizes = accessory ? [] : (Array.isArray(p.sizes) ? p.sizes : []);
  selectedSz = accessory
    ? ""
    : (activeSize !== "todas" && availSizes.includes(activeSize) ? activeSize : (availSizes[0] || ""));

  renderModalCarousel();
  document.getElementById("mName").textContent = p.name;

  const priceEl = document.getElementById("mPrice");
  if (p.isOffer && Number(p.offerPrice) > 0) {
    priceEl.innerHTML = `<span class="price-old">$${Number(p.price).toFixed(2)}</span>$${Number(p.offerPrice).toFixed(2)}`;
  } else {
    priceEl.textContent = `$${Number(p.price).toFixed(2)}`;
  }

  document.getElementById("mDesc").textContent = p.description;
  document.getElementById("mQty").textContent = "1";

  const sizesEl = document.getElementById("mSizes");
  if (accessory) {
    sizesEl.innerHTML = "";
    toggleModalSizeVisibility(false);
  } else {
    toggleModalSizeVisibility(true);
    sizesEl.innerHTML = availSizes.map(sz => `
      <button type="button" class="sz-opt ${sz === selectedSz ? "selected" : ""}" onclick="pickSize('${sz}', this)">${sz}</button>
    `).join("");
  }

  const addBtn = document.getElementById("mAddBtn") || document.querySelector("#productModal .add-btn, #productModal button[onclick*='addToCart']");
  if (addBtn) {
    if (p.isSoldOut) {
      addBtn.disabled = true;
      addBtn.textContent = "Producto Agotado";
    } else {
      addBtn.disabled = false;
      addBtn.textContent = "Agregar al carrito";
    }
  }

  closeAll();
  document.getElementById("productModal").classList.add("active");
  document.getElementById("overlay").classList.add("active");
}

function pickSize(sz, btn) {
  selectedSz = sz;
  document.querySelectorAll("#mSizes .sz-opt").forEach(b => b.classList.remove("selected"));
  if (btn) btn.classList.add("selected");
}

function changeQty(delta) {
  qty = Math.max(1, qty + delta);
  document.getElementById("mQty").textContent = String(qty);
}

function addToCart() {
  if (!currentProd || currentProd.isSoldOut) return;
  const unitPrice = getEffectivePrice(currentProd);
  const itemSize = isProductAccessory(currentProd) ? "" : selectedSz;

  const found = cart.find(x => x.id === currentProd.id && x.size === itemSize);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({
      id: currentProd.id,
      name: currentProd.name,
      price: unitPrice,
      size: itemSize,
      qty
    });
  }
  renderCart();
  openCart();
}

function openMenu() {
  closeAll();
  document.getElementById("menuDrawer").classList.add("active");
  document.getElementById("overlay").classList.add("active");
}

function openCart() {
  closeAll();
  document.getElementById("cartDrawer").classList.add("active");
  document.getElementById("overlay").classList.add("active");
}

function closeAll() {
  document.getElementById("menuDrawer").classList.remove("active");
  document.getElementById("cartDrawer").classList.remove("active");
  document.getElementById("productModal").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
}

function removeCart(idx) {
  cart.splice(idx, 1);
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartList");
  const count = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");

  const units = cart.reduce((acc, item) => acc + item.qty, 0);
  count.textContent = String(units);

  if (!cart.length) {
    list.innerHTML = '<p style="font-size:12px; color:#6A5D70; margin-top:14px;">Tu carrito está vacío.</p>';
    totalEl.textContent = "$0.00";
    return;
  }

  let total = 0;
  list.innerHTML = cart.map((item, idx) => {
    const sub = item.price * item.qty;
    total += sub;
    const sizeText = item.size ? `Talla ${item.size} · ` : "";
    return `
      <div class="cart-item">
        <div>
          <div style="font-family:'Grandeurs', Georgia, serif; font-size:15px; color:#341842;">${item.name}</div>
          <div style="font-size:11px; color:#6A5D70;">${sizeText}Cant. ${item.qty} · $${sub.toFixed(2)}</div>
        </div>
        <button type="button" onclick="removeCart(${idx})" style="align-self:flex-end; background:none; border:none; font-size:10.5px; text-decoration:underline; cursor:pointer; color:#6A5D70;">Quitar</button>
      </div>
    `;
  }).join("");

  totalEl.textContent = `$${total.toFixed(2)}`;
}

function sendWhatsApp() {
  if (!cart.length) {
    alert("Agrega al menos una prenda al carrito.");
    return;
  }
  let total = 0;
  const lines = cart.map(item => {
    const sub = item.price * item.qty;
    total += sub;
    const sizeLabel = item.size ? ` (Talla ${item.size})` : "";
    return `• ${item.name}${sizeLabel} x${item.qty} - $${sub.toFixed(2)}`;
  });
  const text = `Hola Del's SHOP! Quisiera hacer el siguiente pedido:\n\n${lines.join("\n")}\n\nTotal: $${total.toFixed(2)}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

async function loadFromAppsScript() {
  renderCategories();
  renderProducts();
  renderCart();

  if (!APPS_SCRIPT_URL) return;

  try {
    const res = await fetch(`${APPS_SCRIPT_URL}?_t=${Date.now()}`, { cache: "no-store" });
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.products)) return;

    data.products.forEach(p => {
      p.image = fixDriveUrl(p.image);
      if (Array.isArray(p.gallery)) {
        p.gallery = p.gallery.map(fixDriveUrl).filter(Boolean);
      }
    });

    if (data.config) {
      if (data.config.banner_img) {
        data.config.banner_img = fixDriveUrl(data.config.banner_img);
      }
      if (data.config.categories) {
        Object.keys(data.config.categories).forEach(k => {
          data.config.categories[k] = fixDriveUrl(data.config.categories[k]);
        });
      }
    }

    window.PRODUCTS = data.products;

    if (data.config && data.config.banner_img) {
      SLIDES[0].img = data.config.banner_img;
      goSlide(0);
    }

    syncDynamicCategories(data.products, data.config || {});
    renderCategories();
    renderProducts();
  } catch (err) {
    console.warn("No se pudo conectar con Google Sheets (Apps Script):", err);
  }
}

loadFromAppsScript();
