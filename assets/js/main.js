/* ==========================================================================
   CENTZON GROUP — LÓGICA INTERACTIVA, CATÁLOGO CAZ, CARRITO Y TRANSFERENCIAS
   ========================================================================== */

const CAZ_PRODUCTS = [
  // CAMISETAS
  { id: 'cam-01', cat: 'camisas', name: '01. CAZ ORIGINAL', palette: 'Negro + Blanco + Gris Plata', mxn: 480, img: 'assets/img/caz/camisas/camisa-01-original.jpg' },
  { id: 'cam-02', cat: 'camisas', name: '02. MOUNTAIN DIVISION', palette: 'Gris Carbón + Blanco + Verde Bosque', mxn: 480, img: 'assets/img/caz/camisas/camisa-02-mountain.jpg' },
  { id: 'cam-03', cat: 'camisas', name: '03. TACTICAL UNIT', palette: 'Negro + Verde Militar + Arena', mxn: 480, img: 'assets/img/caz/camisas/camisa-03-tactical.jpg' },
  { id: 'cam-05', cat: 'camisas', name: '05. DARK SKULL', palette: 'Negro + Rojo Oscuro + Blanco', mxn: 480, img: 'assets/img/caz/camisas/camisa-05-dark-skull.jpg' },
  { id: 'cam-06', cat: 'camisas', name: '06. EXTREME OUTDOOR', palette: 'Negro + Gris Acero + Rojo', mxn: 480, img: 'assets/img/caz/camisas/camisa-06-extreme.jpg' },
  { id: 'cam-07', cat: 'camisas', name: '07. VINTAGE EXPEDITION', palette: 'Negro Lavado + Arena + Verde Militar', mxn: 480, img: 'assets/img/caz/camisas/camisa-07-vintage.jpg' },
  { id: 'cam-08', cat: 'camisas', name: '08. ELITE DIVISION', palette: 'Negro + Blanco + Gris Plata Metálico', mxn: 510, img: 'assets/img/caz/camisas/camisa-08-elite.jpg' },

  // RASHGUARDS
  { id: 'rash-01', cat: 'rashguards', name: '01. CAZ ORIGINAL — RASHGUARD', palette: 'Negro + Blanco + Gris Plata', mxn: 650, img: 'assets/img/caz/rashguards/rash-01-original.jpg' },
  { id: 'rash-02', cat: 'rashguards', name: '02. TACTICAL UNIT — RASHGUARD', palette: 'Negro + Verde Militar + Arena', mxn: 650, img: 'assets/img/caz/rashguards/rash-02-tactical.jpg' },
  { id: 'rash-03', cat: 'rashguards', name: '03. MOUNTAIN DIVISION — RASHGUARD', palette: 'Gris Carbón + Blanco + Verde Bosque', mxn: 650, img: 'assets/img/caz/rashguards/rash-03-mountain.jpg' },
  { id: 'rash-04', cat: 'rashguards', name: '04. EXTREME OUTDOOR — RASHGUARD', palette: 'Negro + Gris Acero + Rojo', mxn: 650, img: 'assets/img/caz/rashguards/rash-04-extreme.jpg' },
  { id: 'rash-05', cat: 'rashguards', name: 'RASHGUARD DARK SKULL — BURGUNDY', palette: 'Borgoña + Negro + Blanco', mxn: 670, img: 'assets/img/caz/rashguards/rash-05-dark-burgundy.jpg' },
  { id: 'rash-06', cat: 'rashguards', name: 'RASHGUARD WILD EXPEDITION — SAND', palette: 'Arena Coyote + Negro + Oliva', mxn: 670, img: 'assets/img/caz/rashguards/rash-06-wild-sand.jpg' },
  { id: 'rash-07', cat: 'rashguards', name: 'RASHGUARD ALPINE GLACIER — NAVY', palette: 'Azul Marino + Azul Hielo + Blanco', mxn: 670, img: 'assets/img/caz/rashguards/rash-07-alpine-navy.jpg' },

  // SUDADERAS / HOODIES
  { id: 'hoo-01', cat: 'sudaderas', name: 'HOODIE 01. CAZ ORIGINAL — BONE', palette: 'Blanco Hueso + Negro + Gris Acero', mxn: 980, img: 'assets/img/caz/sudaderas/hoodie-01-bone.jpg' },
  { id: 'hoo-02', cat: 'sudaderas', name: 'HOODIE 02. MOUNTAIN — FOREST', palette: 'Verde Bosque + Crema + Naranja Óxido', mxn: 980, img: 'assets/img/caz/sudaderas/hoodie-02-forest.jpg' },
  { id: 'hoo-03', cat: 'sudaderas', name: 'HOODIE 03. TACTICAL — COYOTE', palette: 'Arena Coyote + Negro + Verde Militar', mxn: 980, img: 'assets/img/caz/sudaderas/hoodie-03-coyote.jpg' },
  { id: 'hoo-04', cat: 'sudaderas', name: 'HOODIE 04. VINTAGE — WASHED RUST', palette: 'Terracota Óxido + Negro + Crema', mxn: 980, img: 'assets/img/caz/sudaderas/hoodie-04-rust.jpg' },
  { id: 'hoo-05', cat: 'sudaderas', name: 'HOODIE 05. ELITE — WASHED ASH', palette: 'Gris Ceniza Lavado + Negro + Carmesí', mxn: 1020, img: 'assets/img/caz/sudaderas/hoodie-05-ash.jpg' },

  // CÁPSULA ESPECIAL
  { id: 'cap-01', cat: 'capsula', name: 'CAPSULE 01. NIGHTFALL — HOODIE', palette: 'Morado Carbón + Blanco + Plata', mxn: 1050, img: 'assets/img/caz/capsula/capsula-01-nightfall.jpg' },
  { id: 'cap-02', cat: 'capsula', name: 'CAPSULE 02. APEX PULSE — RASHGUARD', palette: 'Azul Cobalto + Negro + Blanco', mxn: 690, img: 'assets/img/caz/capsula/capsula-02-apex-cobalt.jpg' },
  { id: 'cap-03', cat: 'capsula', name: 'CAPSULE 03. SHADOW RECON — CAMISA', palette: 'Tiger Stripe Camo + Hueso + Naranja', mxn: 520, img: 'assets/img/caz/capsula/capsula-03-shadow-tiger.jpg' },
  { id: 'cap-04', cat: 'capsula', name: 'CAPSULE 04. HAZARD SUMMIT — HOODIE', palette: 'Amarillo Táctico + Negro Intenso', mxn: 1050, img: 'assets/img/caz/capsula/capsula-04-hazard-yellow.jpg' }
];

const USD_RATE = 18.5;
let cart = JSON.parse(localStorage.getItem('centzon_cart') || '[]');
let activeCategory = 'all';

// ---------- REGISTRO SERVICE WORKER (PWA) ----------
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// ---------- MENÚ MÓVIL Y SCROLL ----------
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const backToTop = document.getElementById('backToTop');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 450);
  }
});

// ---------- SELECTOR DE IDENTIDAD GRÁFICA (03. INSIGNIA) ----------
const BRAND_SVGS = {
  horizontal: {
    light: false,
    svg: `<svg viewBox="0 0 540 120" width="480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logotipo Horizontal CENTZON GROUP">
      <polygon points="60,14 102,38 102,82 60,106 18,82 18,38" fill="none" stroke="#D71920" stroke-width="5"/>
      <polygon points="60,28 90,45 90,75 60,92 30,75 30,45" fill="none" stroke="#D9D9D9" stroke-width="1.5"/>
      <text x="60" y="69" text-anchor="middle" fill="#F5F5F5" font-family="Oswald, sans-serif" font-weight="700" font-size="30" letter-spacing="2">CG</text>
      <text x="128" y="64" fill="#F5F5F5" font-family="Oswald, sans-serif" font-weight="700" font-size="46" letter-spacing="6">CENTZON GROUP</text>
      <text x="130" y="90" fill="#777777" font-family="Roboto Mono, monospace" font-size="13" letter-spacing="4">MONTAÑISMO · AIRSOFT · ORIZABA, VER.</text>
    </svg>`
  },
  vertical: {
    light: false,
    svg: `<svg viewBox="0 0 260 220" width="240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logotipo Vertical CENTZON GROUP">
      <polygon points="130,16 184,47 184,109 130,140 76,109 76,47" fill="none" stroke="#D71920" stroke-width="5"/>
      <polyline points="98,94 118,64 130,78 144,56 162,94" fill="none" stroke="#D9D9D9" stroke-width="3"/>
      <text x="130" y="122" text-anchor="middle" fill="#F5F5F5" font-family="Oswald, sans-serif" font-weight="700" font-size="22" letter-spacing="4">CG</text>
      <text x="130" y="178" text-anchor="middle" fill="#F5F5F5" font-family="Oswald, sans-serif" font-weight="700" font-size="30" letter-spacing="5">CENTZON GROUP</text>
      <text x="130" y="202" text-anchor="middle" fill="#D71920" font-family="Roboto Mono, monospace" font-size="10" letter-spacing="3">PRECISIÓN · ESTRATEGIA · UNIDAD</text>
    </svg>`
  },
  symbol: {
    light: false,
    svg: `<svg viewBox="0 0 200 200" width="180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Insignia y Parche Geométrico CG">
      <polygon points="100,12 178,56 178,144 100,188 22,144 22,56" fill="#171717" stroke="#D71920" stroke-width="6"/>
      <polygon points="100,26 165,63 165,137 100,174 35,137 35,63" fill="none" stroke="#777777" stroke-width="2"/>
      <polyline points="54,104 82,66 100,86 122,56 146,104" fill="none" stroke="#F5F5F5" stroke-width="4"/>
      <line x1="54" y1="116" x2="146" y2="116" stroke="#D71920" stroke-width="3"/>
      <text x="100" y="150" text-anchor="middle" fill="#F5F5F5" font-family="Oswald, sans-serif" font-weight="700" font-size="34" letter-spacing="5">CG</text>
    </svg>`
  },
  mono: {
    light: true,
    svg: `<svg viewBox="0 0 540 120" width="480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Versión Monocromática CENTZON GROUP">
      <polygon points="60,14 102,38 102,82 60,106 18,82 18,38" fill="none" stroke="#101010" stroke-width="5"/>
      <text x="60" y="69" text-anchor="middle" fill="#101010" font-family="Oswald, sans-serif" font-weight="700" font-size="30" letter-spacing="2">CG</text>
      <text x="128" y="64" fill="#101010" font-family="Oswald, sans-serif" font-weight="700" font-size="46" letter-spacing="6">CENTZON GROUP</text>
      <text x="130" y="90" fill="#555555" font-family="Roboto Mono, monospace" font-size="13" letter-spacing="4">VERSIÓN MONOCROMÁTICA — IMPRESIÓN / SELLO</text>
    </svg>`
  },
  dark: {
    light: false,
    svg: `<svg viewBox="0 0 540 120" width="480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Versión Fondos Oscuros CENTZON GROUP">
      <polygon points="60,14 102,38 102,82 60,106 18,82 18,38" fill="#D71920"/>
      <text x="60" y="69" text-anchor="middle" fill="#F5F5F5" font-family="Oswald, sans-serif" font-weight="700" font-size="30" letter-spacing="2">CG</text>
      <text x="128" y="64" fill="#F5F5F5" font-family="Oswald, sans-serif" font-weight="700" font-size="46" letter-spacing="6">CENTZON GROUP</text>
      <text x="130" y="90" fill="#D9D9D9" font-family="Roboto Mono, monospace" font-size="13" letter-spacing="4">ALTO CONTRASTE — FONDOS OSCUROS &amp; PARCHES</text>
    </svg>`
  }
};

const brandStage = document.getElementById('brandStage');
document.querySelectorAll('[data-brand-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-brand-tab]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const variant = BRAND_SVGS[btn.dataset.brandTab];
    if (brandStage && variant) {
      brandStage.classList.toggle('light-bg', variant.light);
      brandStage.innerHTML = variant.svg;
    }
  });
});

// ---------- PRIVACIDAD INDIVIDUAL DE FUNDADORES ----------
document.querySelectorAll('[data-privacy-id]').forEach(btn => {
  const id = btn.dataset.privacyId;
  const contactEl = document.getElementById(`contact-${id}`);
  const savedHidden = localStorage.getItem(`centzon_hide_${id}`) === 'true';

  const applyState = (hidden) => {
    if (!contactEl) return;
    contactEl.classList.toggle('is-hidden', hidden);
    btn.textContent = hidden ? 'Mostrar contacto' : 'Ocultar contacto';
  };
  applyState(savedHidden);

  btn.addEventListener('click', () => {
    const next = !contactEl.classList.contains('is-hidden');
    localStorage.setItem(`centzon_hide_${id}`, String(next));
    applyState(next);
  });
});

// ---------- VENTANA INDUMENTARIA CAZ & CARRITO ----------
const cazModal = document.getElementById('cazModal');
const cazGrid = document.getElementById('cazGrid');
const cartList = document.getElementById('cartList');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountBadges = document.querySelectorAll('.cart-badge');

function openCazModal() {
  if (!cazModal) return;
  cazModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderProducts();
  renderCart();
}

function closeCazModal() {
  if (!cazModal) return;
  cazModal.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-caz]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    openCazModal();
  });
});

document.getElementById('closeCazBtn')?.addEventListener('click', closeCazModal);
cazModal?.addEventListener('click', (e) => {
  if (e.target === cazModal) closeCazModal();
});

document.querySelectorAll('[data-caz-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-caz-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cazFilter;
    renderProducts();
  });
});

function renderProducts() {
  if (!cazGrid) return;
  const list = activeCategory === 'all'
    ? CAZ_PRODUCTS
    : CAZ_PRODUCTS.filter(p => p.cat === activeCategory);

  cazGrid.innerHTML = list.map(p => {
    const usd = Math.round(p.mxn / USD_RATE);
    return `
      <article class="product-card">
        <div class="product-img" onclick="openLightbox('${p.img}', '${p.name}')">
          <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='0.2'">
          <span class="product-cat">${p.cat}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.name}</h3>
          <p class="product-palette">${p.palette}</p>
          <div class="product-price">
            <strong>$${p.mxn} MXN</strong>
            <span>(~$${usd} USD · Precio aprox.)</span>
          </div>
          <div class="product-controls">
            <select class="size-select" id="size-${p.id}" aria-label="Talla para ${p.name}">
              <option value="S">Talla S</option>
              <option value="M" selected>Talla M</option>
              <option value="L">Talla L</option>
              <option value="XL">Talla XL</option>
              <option value="XXL">Talla XXL</option>
            </select>
            <button class="btn btn-primary btn-sm" style="flex:1" onclick="addToCart('${p.id}')">Agregar</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

window.addToCart = function(productId) {
  const product = CAZ_PRODUCTS.find(p => p.id === productId);
  const sizeEl = document.getElementById(`size-${productId}`);
  const size = sizeEl ? sizeEl.value : 'M';
  if (!product) return;

  const existing = cart.find(i => i.id === productId && i.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, size, mxn: product.mxn, qty: 1 });
  }
  saveCart();
  renderCart();
};

window.removeFromCart = function(idx) {
  cart.splice(idx, 1);
  saveCart();
  renderCart();
};

function saveCart() {
  localStorage.setItem('centzon_cart', JSON.stringify(cart));
  const totalItems = cart.reduce((acc, i) => acc + i.qty, 0);
  cartCountBadges.forEach(b => (b.textContent = totalItems));
}

function renderCart() {
  saveCart();
  if (!cartList || !cartTotalEl) return;

  if (cart.length === 0) {
    cartList.innerHTML = `<p style="font-size:0.85rem;color:#777;">Tu pedido está vacío. Selecciona una prenda del catálogo superior.</p>`;
    cartTotalEl.innerHTML = `Total aproximado: <strong>$0 MXN</strong> (~$0 USD)`;
    return;
  }

  let totalMxn = 0;
  cartList.innerHTML = cart.map((item, idx) => {
    const sub = item.mxn * item.qty;
    totalMxn += sub;
    return `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong><br>
          <span style="color:#777;font-family:var(--font-mono);font-size:0.74rem;">Talla ${item.size} × ${item.qty} — $${sub} MXN</span>
        </div>
        <button onclick="removeFromCart(${idx})">Quitar</button>
      </div>
    `;
  }).join('');

  const totalUsd = Math.round(totalMxn / USD_RATE);
  cartTotalEl.innerHTML = `Total aproximado: <strong style="color:#F5F5F5;">$${totalMxn.toLocaleString('es-MX')} MXN</strong> (~$${totalUsd} USD)`;
}

// ---------- PESTAÑAS DE TRANSFERENCIA (NACIONAL / INTERNACIONAL) ----------
document.querySelectorAll('[data-bank-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-bank-tab]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const mode = btn.dataset.bankTab;
    document.getElementById('bankNacional').style.display = mode === 'nacional' ? 'block' : 'none';
    document.getElementById('bankInternacional').style.display = mode === 'internacional' ? 'block' : 'none';
  });
});

// Copiar datos bancarios
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(btn.dataset.copy).then(() => {
      const orig = btn.textContent;
      btn.textContent = 'Copiado ✓';
      setTimeout(() => (btn.textContent = orig), 1800);
    });
  });
});

// Enviar pedido por WhatsApp o Correo
function buildOrderMessage() {
  const buyerName = document.getElementById('buyerName')?.value.trim() || 'Sin especificar';
  const buyerCity = document.getElementById('buyerCity')?.value.trim() || 'Sin especificar';
  const folio = 'CG-' + Math.floor(100000 + Math.random() * 900000);
  const totalMxn = cart.reduce((acc, i) => acc + i.mxn * i.qty, 0);
  const totalUsd = Math.round(totalMxn / USD_RATE);

  const itemsText = cart.length
    ? cart.map(i => `- ${i.name} | Talla ${i.size} | Cant: ${i.qty} ($${i.mxn * i.qty} MXN)`).join('\n')
    : '- Consulta general sobre catálogo CAZ';

  return `Hola CENTZON GROUP, quiero confirmar mi pedido de indumentaria CAZ:\n\nFolio: ${folio}\nNombre: ${buyerName}\nCiudad/País: ${buyerCity}\n\nPrendas:\n${itemsText}\n\nTotal aproximado: $${totalMxn} MXN (~$${totalUsd} USD)\nAdjunto comprobante de transferencia a Revolut Bank (CLABE 170180023988228757).`;
}

document.getElementById('sendOrderWa')?.addEventListener('click', () => {
  const msg = encodeURIComponent(buildOrderMessage());
  window.open(`https://wa.me/522721698361?text=${msg}`, '_blank');
});

document.getElementById('sendOrderMail')?.addEventListener('click', () => {
  const msg = encodeURIComponent(buildOrderMessage());
  window.location.href = `mailto:tlaxcalaantonio088@gmail.com?subject=Pedido%20Indumentaria%20CAZ%20-%20CENTZON%20GROUP&body=${msg}`;
});

// ---------- LIGHTBOX ----------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

window.openLightbox = function(src, alt) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || 'Imagen ampliada CENTZON GROUP';
  lightbox.classList.add('open');
};

document.getElementById('lightboxClose')?.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    lightbox?.classList.remove('open');
    closeCazModal();
  }
});

// Inicializar contadores
saveCart();
