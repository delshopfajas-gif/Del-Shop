const WHATSAPP_NUMBER = "50370000000";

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
      transition: opacity 0.2s ease, transform 0.2s ease;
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
  `;
  document.head.appendChild(style);
}

function getProductImages(prod) {
  if (!prod) return [];
  if (Array.isArray(prod.gallery) && prod.gallery.length) return prod.gallery;
  return prod.image ? [prod.image] : [];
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
    if (s.img) logoEl.src = s.img;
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
          <img src="${c.img}" alt="${c.label}" loading="lazy" />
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
  const sourceList = typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS) ? PRODUCTS : [];
  const list = sourceList.filter(p => {
    const prodCat = String(p.category || "").trim().toLowerCase();
    const okCat = activeCat === "todos" || prodCat === activeCat;
    const okSz = activeSize === "todas" || (Array.isArray(p.sizes) && p.sizes.includes(activeSize));
    return okCat && okSz;
  });

  if (!list.length) {
    grid.innerHTML = '<p style="font-size:12px; color:#6A5D70; grid-column:1 / -1; text-align:center; padding:24px;">No hay productos en esta categoría o talla todavía.</p>';
    return;
  }

  grid.innerHTML = list.map((p, idx) => `
    <article class="product-card" style="animation-delay: ${0.16 + idx * 0.1}s;" onclick="openModal(${p.id})">
      <div class="product-img-box">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-meta">
        <h2 class="product-name">${p.name}</h2>
        <div class="product-price">$${Number(p.price).toFixed(2)}</div>
        <button type="button" class="product-open-btn">Ver producto</button>
      </div>
    </article>
  `).join("");
}

function openModal(id) {
  const sourceList = typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS) ? PRODUCTS : [];
  const p = sourceList.find(x => x.id === id);
  if (!p) return;
  currentProd = p;
  modalSlideIdx = 0;
  qty = 1;
  selectedSz = activeSize !== "todas" && p.sizes.includes(activeSize) ? activeSize : "S";

  renderModalCarousel();
  document.getElementById("mName").textContent = p.name;
  document.getElementById("mPrice").textContent = `$${Number(p.price).toFixed(2)}`;
  document.getElementById("mDesc").textContent = p.description;
  document.getElementById("mQty").textContent = "1";

  document.getElementById("mSizes").innerHTML = p.sizes.map(sz => `
    <button type="button" class="sz-opt ${sz === selectedSz ? "selected" : ""}" onclick="pickSize('${sz}', this)">${sz}</button>
  `).join("");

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
  if (!currentProd) return;
  const found = cart.find(x => x.id === currentProd.id && x.size === selectedSz);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({
      id: currentProd.id,
      name: currentProd.name,
      price: Number(currentProd.price),
      size: selectedSz,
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
    return `
      <div class="cart-item">
        <div>
          <div style="font-family:'Grandeurs', Georgia, serif; font-size:15px; color:#341842;">${item.name}</div>
          <div style="font-size:11px; color:#6A5D70;">Talla ${item.size} · Cant. ${item.qty} · $${sub.toFixed(2)}</div>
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
    return `• ${item.name} (Talla ${item.size}) x${item.qty} - $${sub.toFixed(2)}`;
  });
  const text = `Hola Del's SHOP! Quisiera hacer el siguiente pedido:\n\n${lines.join("\n")}\n\nTotal: $${total.toFixed(2)}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

renderCategories();
renderProducts();
renderCart();
