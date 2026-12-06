'use strict';

/* ==========================================================================
   CENTZON GROUP — ARQUITECTURA FRONTEND SEGURA (v6.2)
   CSP-Strict | DOM-Safe | Cotización / Precios | Transferencias SPEI / SWIFT
   ========================================================================== */

// Cambia a true cuando el equipo defina los precios fijos oficiales
const PRICES_FIXED = false;

const CAZ_PRODUCTS = Object.freeze([
  // CAMISETAS
  { id: 'cam-01', cat: 'camisas', name: '01. CAZ ORIGINAL', palette: 'Negro + Blanco + Gris Plata', mxn: 480, img: './assets/img/caz/camisas/camisa-01-original.jpg' },
  { id: 'cam-02', cat: 'camisas', name: '02. MOUNTAIN DIVISION', palette: 'Gris Carbón + Blanco + Verde Bosque', mxn: 480, img: './assets/img/caz/camisas/camisa-02-mountain.jpg' },
  { id: 'cam-03', cat: 'camisas', name: '03. TACTICAL UNIT', palette: 'Negro + Verde Militar + Arena', mxn: 480, img: './assets/img/caz/camisas/camisa-03-tactical.jpg' },
  { id: 'cam-05', cat: 'camisas', name: '05. DARK SKULL', palette: 'Negro + Rojo Oscuro + Blanco', mxn: 480, img: './assets/img/caz/camisas/camisa-05-dark-skull.jpg' },
  { id: 'cam-06', cat: 'camisas', name: '06. EXTREME OUTDOOR', palette: 'Negro + Gris Acero + Rojo', mxn: 480, img: './assets/img/caz/camisas/camisa-06-extreme.jpg' },
  { id: 'cam-07', cat: 'camisas', name: '07. VINTAGE EXPEDITION', palette: 'Negro Lavado + Arena + Verde Militar', mxn: 480, img: './assets/img/caz/camisas/camisa-07-vintage.jpg' },
  { id: 'cam-08', cat: 'camisas', name: '08. ELITE DIVISION', palette: 'Negro + Blanco + Gris Plata Metálico', mxn: 510, img: './assets/img/caz/camisas/camisa-08-elite.jpg' },

  // RASHGUARDS
  { id: 'rash-01', cat: 'rashguards', name: '01. CAZ ORIGINAL — RASHGUARD', palette: 'Negro + Blanco + Gris Plata', mxn: 650, img: './assets/img/caz/rashguards/rash-01-original.jpg' },
  { id: 'rash-02', cat: 'rashguards', name: '02. TACTICAL UNIT — RASHGUARD', palette: 'Negro + Verde Militar + Arena', mxn: 650, img: './assets/img/caz/rashguards/rash-02-tactical.jpg' },
  { id: 'rash-03', cat: 'rashguards', name: '03. MOUNTAIN DIVISION — RASHGUARD', palette: 'Gris Carbón + Blanco + Verde Bosque', mxn: 650, img: './assets/img/caz/rashguards/rash-03-mountain.jpg' },
  { id: 'rash-04', cat: 'rashguards', name: '04. EXTREME OUTDOOR — RASHGUARD', palette: 'Negro + Gris Acero + Rojo', mxn: 650, img: './assets/img/caz/rashguards/rash-04-extreme.jpg' },
  { id: 'rash-05', cat: 'rashguards', name: 'RASHGUARD DARK SKULL — BURGUNDY', palette: 'Borgoña + Negro + Blanco', mxn: 670, img: './assets/img/caz/rashguards/rash-05-dark-burgundy.jpg' },
  { id: 'rash-06', cat: 'rashguards', name: 'RASHGUARD WILD EXPEDITION — SAND', palette: 'Arena Coyote + Negro + Oliva', mxn: 670, img: './assets/img/caz/rashguards/rash-06-wild-sand.jpg' },
  { id: 'rash-07', cat: 'rashguards', name: 'RASHGUARD ALPINE GLACIER — NAVY', palette: 'Azul Marino + Azul Hielo + Blanco', mxn: 670, img: './assets/img/caz/rashguards/rash-07-alpine-navy.jpg' },

  // SUDADERAS / HOODIES
  { id: 'hoo-01', cat: 'sudaderas', name: 'HOODIE 01. CAZ ORIGINAL — BONE', palette: 'Blanco Hueso + Negro + Gris Acero', mxn: 980, img: './assets/img/caz/sudaderas/hoodie-01-bone.jpg' },
  { id: 'hoo-02', cat: 'sudaderas', name: 'HOODIE 02. MOUNTAIN — FOREST', palette: 'Verde Bosque + Crema + Naranja Óxido', mxn: 980, img: './assets/img/caz/sudaderas/hoodie-02-forest.jpg' },
  { id: 'hoo-03', cat: 'sudaderas', name: 'HOODIE 03. TACTICAL — COYOTE', palette: 'Arena Coyote + Negro + Verde Militar', mxn: 980, img: './assets/img/caz/sudaderas/hoodie-03-coyote.jpg' },
  { id: 'hoo-04', cat: 'sudaderas', name: 'HOODIE 04. VINTAGE — WASHED RUST', palette: 'Terracota Óxido + Negro + Crema', mxn: 980, img: './assets/img/caz/sudaderas/hoodie-04-rust.jpg' },
  { id: 'hoo-05', cat: 'sudaderas', name: 'HOODIE 05. ELITE — WASHED ASH', palette: 'Gris Ceniza Lavado + Negro + Carmesí', mxn: 1020, img: './assets/img/caz/sudaderas/hoodie-05-ash.jpg' },

  // CÁPSULA ESPECIAL
  { id: 'cap-01', cat: 'capsula', name: 'CAPSULE 01. NIGHTFALL — HOODIE', palette: 'Morado Carbón + Blanco + Plata', mxn: 1050, img: './assets/img/caz/capsula/capsula-01-nightfall.jpg' },
  { id: 'cap-02', cat: 'capsula', name: 'CAPSULE 02. APEX PULSE — RASHGUARD', palette: 'Azul Cobalto + Negro + Blanco', mxn: 690, img: './assets/img/caz/capsula/capsula-02-apex-cobalt.jpg' },
  { id: 'cap-03', cat: 'capsula', name: 'CAPSULE 03. SHADOW RECON — CAMISA', palette: 'Tiger Stripe Camo + Hueso + Naranja', mxn: 520, img: './assets/img/caz/capsula/capsula-03-shadow-tiger.jpg' },
  { id: 'cap-04', cat: 'capsula', name: 'CAPSULE 04. HAZARD SUMMIT — HOODIE', palette: 'Amarillo Táctico + Negro Intenso', mxn: 1050, img: './assets/img/caz/capsula/capsula-04-hazard-yellow.jpg' }
]);

const BANK_DETAILS = Object.freeze({
  holder: 'Kevin Santana Ramirez',
  clabe: '170180023988228757',
  swift: 'REVOMXM2',
  bank: 'Revolut Bank, S.A., Institución de Banca Múltiple',
  whatsapp: '522721698361',
  email: 'tlaxcalaantonio088@gmail.com'
});

const DELIVERY_LABELS = Object.freeze({
  orizaba: 'Entrega personal — Orizaba, Ver. ($0 envío)',
  nacional: 'Envío nacional — México (paquetería por confirmar)',
  internacional: 'Envío internacional (paquetería por confirmar)'
});

const VALID_SIZES = new Set(['S', 'M', 'L', 'XL', 'XXL']);
const USD_RATE = 18.5;
const STORAGE_CART_KEY = 'centzon_cart_v5';
const STORAGE_FOLIO_KEY = 'centzon_folio_v6';

// ---------- UTILIDADES SEGURAS DE ALMACENAMIENTO Y FOLIO ----------
function generateFolio() {
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return `CG-${String((arr[0] % 900000) + 100000)}`;
  }
  return `CG-${Date.now().toString().slice(-6)}`;
}

function loadOrCreateFolio() {
  try {
    const saved = localStorage.getItem(STORAGE_FOLIO_KEY);
    if (saved && /^CG-\d{6}$/.test(saved)) return saved;
  } catch {
    // Continúa generando folio en memoria si localStorage está bloqueado
  }
  const fresh = generateFolio();
  try {
    localStorage.setItem(STORAGE_FOLIO_KEY, fresh);
  } catch {
    // Sin persistencia en modo privado estricto
  }
  return fresh;
}

function loadSafeCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    const validated = [];
    for (const entry of raw) {
      if (!entry || typeof entry !== 'object') continue;
      const product = CAZ_PRODUCTS.find((p) => p.id === entry.id);
      const size = VALID_SIZES.has(entry.size) ? entry.size : 'M';
      const qty = Number.isInteger(entry.qty) && entry.qty > 0 && entry.qty <= 20 ? entry.qty : 1;
      if (product) {
        validated.push({ id: product.id, size, qty });
      }
    }
    return validated;
  } catch {
    return [];
  }
}

let cart = loadSafeCart();
let currentFolio = loadOrCreateFolio();
let activeCategory = 'all';
let activeBankMode = 'nacional';
let lastFocusedElement = null;

// ---------- SERVICE WORKER (PWA) ----------
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// ---------- RESPALDO AUTOMÁTICO DE LOGOTIPO (.png -> .jpg) ----------
document.querySelectorAll('img[data-logo-fallback]').forEach((img) => {
  img.addEventListener('error', () => {
    if (!img.dataset.fallbackUsed) {
      img.dataset.fallbackUsed = '1';
      img.src = img.dataset.logoFallback;
    }
  });
});

// ---------- TOAST & COPIADO CON RESPALDO ----------
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function copyText(text, triggerBtn, feedbackMsg) {
  const onSuccess = () => {
    if (triggerBtn) {
      const original = triggerBtn.textContent;
      triggerBtn.classList.add('is-copied');
      if (original && original.length <= 16) triggerBtn.textContent = 'Copiado ✓';
      setTimeout(() => {
        triggerBtn.classList.remove('is-copied');
        if (original && original.length <= 16) triggerBtn.textContent = original;
      }, 1600);
    }
    showToast(feedbackMsg || `Copiado: ${text}`);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
      showToast('No se pudo copiar automáticamente.');
    });
    return;
  }

  const temp = document.createElement('textarea');
  temp.value = text;
  temp.setAttribute('readonly', '');
  temp.className = 'skip-link';
  document.body.appendChild(temp);
  temp.select();
  try {
    const ok = document.execCommand('copy');
    if (ok) onSuccess();
    else showToast('Copia manual requerida en este navegador.');
  } catch {
    showToast('Copia manual requerida en este navegador.');
  }
  document.body.removeChild(temp);
}

// ---------- NAVEGACIÓN MÓVIL, SCROLL Y SCROLL SPY ----------
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const backToTop = document.getElementById('backToTop');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 480);
  }
}, { passive: true });

const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .app-bottom-nav a[href^="#"]'));
const trackedSections = ['inicio', 'modulos', 'presentacion', 'insignia', 'operaciones', 'ruta-01', 'fundadores', 'reclutamiento']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ('IntersectionObserver' in window && trackedSections.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeId = entry.target.id === 'ruta-01' ? 'operaciones' : entry.target.id;
      navAnchors.forEach((a) => {
        const href = a.getAttribute('href');
        const matches = href === `#${activeId}` || (activeId === 'operaciones' && href === '#ruta-01');
        a.classList.toggle('active', matches);
      });
    });
  }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });

  trackedSections.forEach((sec) => observer.observe(sec));
}

// ---------- 03. SPECIMEN INTERACTIVO DE IDENTIDAD ----------
const brandStage = document.getElementById('brandStage');
const specimenWrap = document.getElementById('specimenWrap');
const specimenImg = document.getElementById('specimenImg');
const specimenText = document.getElementById('specimenText');
const specimenTitle = document.getElementById('specimenTitle');
const specimenDesc = document.getElementById('specimenDesc');

const BRAND_MODES = {
  horizontal: {
    title: 'APLICACIÓN HORIZONTAL — WEB & CABECERAS',
    desc: 'Uso estándar en encabezados digitales, documentos institucionales y portadas editoriales sobre fondo negro #101010.',
    stageClass: '',
    vertical: false,
    showText: true,
    imgClass: ''
  },
  vertical: {
    title: 'APLICACIÓN VERTICAL — PORTADAS & ETIQUETADO',
    desc: 'Distribución centrada para carteles de rutas, cubiertas de dossier y etiquetas tejidas de indumentaria.',
    stageClass: '',
    vertical: true,
    showText: true,
    imgClass: ''
  },
  patch: {
    title: 'INSIGNIA DE CAMPO — PARCHE VELCRO / BORDADO',
    desc: 'Monograma aislado diseñado para parches de PVC o bordado de alta densidad en chalecos de airsoft y mochilas de montaña.',
    stageClass: 'is-patch',
    vertical: true,
    showText: false,
    imgClass: 'is-patch'
  },
  mono: {
    title: 'VERSIÓN MONOCROMÁTICA — FONDOS CLAROS & SELLOS',
    desc: 'Adaptación en alto contraste sin color para impresión a una tinta, documentación impresa y grabado láser.',
    stageClass: 'is-light',
    vertical: false,
    showText: true,
    imgClass: 'is-mono'
  },
  app: {
    title: 'ÍCONO DE APLICACIÓN — PWA / ANDROID / IOS',
    desc: 'Encuadre seguro para pantalla de inicio y futura compilación en tiendas móviles manteniendo legibilidad en formato reducido.',
    stageClass: '',
    vertical: true,
    showText: false,
    imgClass: 'is-app'
  }
};

document.querySelectorAll('[data-brand-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = BRAND_MODES[btn.dataset.brandTab];
    if (!mode || !brandStage || !specimenWrap || !specimenImg) return;

    document.querySelectorAll('[data-brand-tab]').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    brandStage.className = `brand-stage ${mode.stageClass}`.trim();
    specimenWrap.className = `specimen-logo-wrap ${mode.vertical ? 'is-vertical' : ''}`.trim();
    specimenImg.className = `specimen-img ${mode.imgClass}`.trim();
    if (specimenText) specimenText.classList.toggle('is-hidden', !mode.showText);
    if (specimenTitle) specimenTitle.textContent = mode.title;
    if (specimenDesc) specimenDesc.textContent = mode.desc;
  });
});

// ---------- PRIVACIDAD INDIVIDUAL DE FUNDADORES ----------
document.querySelectorAll('[data-privacy-id]').forEach((btn) => {
  const id = btn.dataset.privacyId;
  const contactEl = document.getElementById(`contact-${id}`);
  if (!contactEl) return;

  const key = `centzon_hide_founder_${id}`;
  const apply = (hidden) => {
    contactEl.classList.toggle('is-hidden', hidden);
    btn.textContent = hidden ? 'Mostrar contacto en este navegador' : 'Ocultar contacto';
    btn.setAttribute('aria-pressed', String(hidden));
  };

  try {
    apply(localStorage.getItem(key) === 'true');
  } catch {
    apply(false);
  }

  btn.addEventListener('click', () => {
    const next = !contactEl.classList.contains('is-hidden');
    try {
      localStorage.setItem(key, String(next));
    } catch {
      // Ignora error en modo privado estricto
    }
    apply(next);
  });
});

// ---------- LIGHTBOX ACCESIBLE ----------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, caption) {
  if (!lightbox || !lightboxImg || !src) return;
  lastFocusedElement = document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = caption || 'Imagen ampliada CENTZON GROUP';
  if (lightboxCaption) lightboxCaption.textContent = caption || '';
  lightbox.classList.add('open');
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox || !lightbox.classList.contains('open')) return;
  lightbox.classList.remove('open');
  lightboxImg.src = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-lightbox-src]');
  if (trigger && trigger.dataset.lightboxSrc) {
    openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxCaption || '');
  }
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// ---------- MODAL INDUMENTARIA CAZ, CARRITO Y TRANSFERENCIAS ----------
const cazModal = document.getElementById('cazModal');
const closeCazBtn = document.getElementById('closeCazBtn');
const cazBody = document.getElementById('cazBody');
const cazGrid = document.getElementById('cazGrid');
const checkoutPanel = document.getElementById('checkoutPanel');
const jumpToCheckoutBtn = document.getElementById('jumpToCheckoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const cartList = document.getElementById('cartList');
const cartTotalEl = document.getElementById('cartTotal');
const cartBadges = document.querySelectorAll('.cart-badge');
const formFeedback = document.getElementById('formFeedback');
const deliveryModeEl = document.getElementById('deliveryMode');

const orderFolioDisplay = document.getElementById('orderFolioDisplay');
const copyFolioBtn = document.getElementById('copyFolioBtn');
const regenFolioBtn = document.getElementById('regenFolioBtn');
const folioMirrors = document.querySelectorAll('[data-folio-mirror]');
const transferAmountLabel = document.getElementById('transferAmountLabel');
const transferAmountDisplay = document.getElementById('transferAmountDisplay');
const copyAmountBtn = document.getElementById('copyAmountBtn');

function getTotals() {
  let mxn = 0;
  for (const item of cart) {
    const product = CAZ_PRODUCTS.find((p) => p.id === item.id);
    if (product) mxn += product.mxn * item.qty;
  }
  return { mxn, usd: Math.round(mxn / USD_RATE) };
}

function renderFolio() {
  if (orderFolioDisplay) orderFolioDisplay.textContent = currentFolio;
  folioMirrors.forEach((el) => {
    el.textContent = currentFolio;
  });
}

function renderTransferSummary() {
  if (!PRICES_FIXED) {
    if (transferAmountLabel) {
      transferAmountLabel.textContent = activeBankMode === 'internacional'
        ? 'Monto (SWIFT USD)'
        : 'Monto (SPEI MXN)';
    }
    if (transferAmountDisplay) transferAmountDisplay.textContent = 'Por confirmar';
    if (copyAmountBtn) copyAmountBtn.classList.add('is-hidden');
    return;
  }

  if (copyAmountBtn) copyAmountBtn.classList.remove('is-hidden');
  const { mxn, usd } = getTotals();
  if (activeBankMode === 'internacional') {
    if (transferAmountLabel) transferAmountLabel.textContent = 'Monto aprox. (SWIFT USD)';
    if (transferAmountDisplay) transferAmountDisplay.textContent = `~$${usd} USD`;
  } else {
    if (transferAmountLabel) transferAmountLabel.textContent = 'Monto aprox. (SPEI MXN)';
    if (transferAmountDisplay) transferAmountDisplay.textContent = `$${mxn.toLocaleString('es-MX')} MXN`;
  }
}

function switchBankTab(mode) {
  if (mode !== 'nacional' && mode !== 'internacional') return;
  activeBankMode = mode;
  document.querySelectorAll('[data-bank-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.bankTab === mode);
  });
  document.getElementById('bankNacional')?.classList.toggle('is-hidden', mode !== 'nacional');
  document.getElementById('bankInternacional')?.classList.toggle('is-hidden', mode !== 'internacional');
  renderTransferSummary();
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
  } catch {
    // Modo privado sin persistencia
  }
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  cartBadges.forEach((b) => { b.textContent = String(count); });
}

function openCazModal() {
  if (!cazModal) return;
  lastFocusedElement = document.activeElement;
  cazModal.classList.add('open');
  document.body.classList.add('body-locked');
  renderProducts();
  renderCart();
  renderFolio();
  closeCazBtn?.focus();
}

function closeCazModal() {
  if (!cazModal || !cazModal.classList.contains('open')) return;
  cazModal.classList.remove('open');
  document.body.classList.remove('body-locked');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll('[data-open-caz]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openCazModal();
  });
});

closeCazBtn?.addEventListener('click', closeCazModal);
cazModal?.addEventListener('click', (e) => {
  if (e.target === cazModal) closeCazModal();
});

jumpToCheckoutBtn?.addEventListener('click', () => {
  if (checkoutPanel && cazBody) {
    checkoutPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

clearCartBtn?.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('El pedido ya está vacío.');
    return;
  }
  cart = [];
  saveCart();
  renderCart();
  showToast('Pedido vaciado.');
});

document.querySelectorAll('[data-caz-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-caz-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cazFilter;
    renderProducts();
  });
});

function renderProducts() {
  if (!cazGrid) return;
  cazGrid.textContent = '';

  const filtered = activeCategory === 'all'
    ? CAZ_PRODUCTS
    : CAZ_PRODUCTS.filter((p) => p.cat === activeCategory);

  const frag = document.createDocumentFragment();

  filtered.forEach((p) => {
    const usd = Math.round(p.mxn / USD_RATE);

    const card = document.createElement('article');
    card.className = 'product-card';

    const imgBtn = document.createElement('button');
    imgBtn.type = 'button';
    imgBtn.className = 'product-img-btn';
    imgBtn.dataset.lightboxSrc = p.img;
    imgBtn.dataset.lightboxCaption = p.name;
    imgBtn.setAttribute('aria-label', `Ampliar ficha de ${p.name}`);

    const img = document.createElement('img');
    img.src = p.img;
    img.alt = p.name;
    img.loading = 'lazy';

    img.addEventListener('error', () => {
      img.classList.add('is-hidden');
      delete imgBtn.dataset.lightboxSrc;
      if (!imgBtn.querySelector('.product-img-fallback')) {
        const fb = document.createElement('div');
        fb.className = 'product-img-fallback';
        const mark = document.createElement('strong');
        mark.textContent = 'CAZ';
        const label = document.createElement('span');
        label.textContent = p.name;
        fb.append(mark, label);
        imgBtn.appendChild(fb);
      }
    });

    const catTag = document.createElement('span');
    catTag.className = 'product-cat';
    catTag.textContent = p.cat;

    imgBtn.append(img, catTag);

    const body = document.createElement('div');
    body.className = 'product-body';

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = p.name;

    const pal = document.createElement('p');
    pal.className = 'product-palette';
    pal.textContent = p.palette;

    const priceWrap = document.createElement('div');
    priceWrap.className = 'product-price';
    const priceStrong = document.createElement('strong');
    const priceSpan = document.createElement('span');

    if (PRICES_FIXED) {
      priceStrong.textContent = `$${p.mxn} MXN`;
      priceSpan.textContent = `(~$${usd} USD aprox.)`;
    } else {
      priceStrong.textContent = 'Precio por confirmar';
      priceSpan.textContent = '(Cotización en pedido)';
    }

    priceWrap.append(priceStrong, priceSpan);

    const controls = document.createElement('div');
    controls.className = 'product-controls';

    const select = document.createElement('select');
    select.className = 'size-select';
    select.setAttribute('aria-label', `Talla para ${p.name}`);
    ['S', 'M', 'L', 'XL', 'XXL'].forEach((sz) => {
      const opt = document.createElement('option');
      opt.value = sz;
      opt.textContent = `Talla ${sz}`;
      if (sz === 'M') opt.selected = true;
      select.appendChild(opt);
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-primary btn-sm btn-grow';
    addBtn.textContent = 'Agregar';
    addBtn.addEventListener('click', () => {
      addToCart(p.id, select.value);
      showToast(`Agregado: ${p.name} (Talla ${select.value})`);
    });

    controls.append(select, addBtn);
    body.append(title, pal, priceWrap, controls);
    card.append(imgBtn, body);
    frag.appendChild(card);
  });

  cazGrid.appendChild(frag);
}

function addToCart(productId, size) {
  if (!VALID_SIZES.has(size)) return;
  const existing = cart.find((i) => i.id === productId && i.size === size);
  if (existing) {
    existing.qty = Math.min(20, existing.qty + 1);
  } else {
    cart.push({ id: productId, size, qty: 1 });
  }
  saveCart();
  renderCart();
}

function updateCartQty(index, delta) {
  const item = cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart.splice(index, 1);
  } else if (item.qty > 20) {
    item.qty = 20;
  }
  saveCart();
  renderCart();
}

function renderCart() {
  saveCart();
  if (!cartList || !cartTotalEl) return;
  cartList.textContent = '';

  if (cart.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'cart-empty';
    empty.textContent = 'Tu pedido está vacío. Agrega al menos una prenda del catálogo superior.';
    cartList.appendChild(empty);
    cartTotalEl.textContent = PRICES_FIXED
      ? 'Total aproximado: $0 MXN (~$0 USD)'
      : 'Total: Por confirmar al cotizar';
    if (clearCartBtn) clearCartBtn.classList.add('is-hidden');
    renderTransferSummary();
    return;
  }

  if (clearCartBtn) clearCartBtn.classList.remove('is-hidden');
  const frag = document.createDocumentFragment();

  cart.forEach((item, idx) => {
    const product = CAZ_PRODUCTS.find((p) => p.id === item.id);
    if (!product) return;
    const subtotal = product.mxn * item.qty;

    const row = document.createElement('div');
    row.className = 'cart-row';

    const info = document.createElement('div');
    const nameEl = document.createElement('strong');
    nameEl.textContent = product.name;
    const metaEl = document.createElement('div');
    metaEl.className = 'cart-item-meta';
    metaEl.textContent = PRICES_FIXED
      ? `Talla ${item.size} × ${item.qty} — $${subtotal.toLocaleString('es-MX')} MXN`
      : `Talla ${item.size} × ${item.qty} — Cotización pendiente`;
    info.append(nameEl, metaEl);

    const actions = document.createElement('div');
    actions.className = 'cart-qty-actions';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'qty-btn';
    minusBtn.textContent = '−';
    minusBtn.setAttribute('aria-label', `Disminuir cantidad de ${product.name}`);
    minusBtn.addEventListener('click', () => updateCartQty(idx, -1));

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'qty-btn';
    plusBtn.textContent = '+';
    plusBtn.setAttribute('aria-label', `Aumentar cantidad de ${product.name}`);
    plusBtn.addEventListener('click', () => updateCartQty(idx, 1));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'remove-btn';
    delBtn.textContent = 'Quitar';
    delBtn.addEventListener('click', () => updateCartQty(idx, -item.qty));

    actions.append(minusBtn, plusBtn, delBtn);
    row.append(info, actions);
    frag.appendChild(row);
  });

  cartList.appendChild(frag);
  const { mxn, usd } = getTotals();
  cartTotalEl.textContent = PRICES_FIXED
    ? `Total aproximado: $${mxn.toLocaleString('es-MX')} MXN (~$${usd} USD)`
    : 'Total: Por confirmar (te enviamos cotización final antes de transferir)';
  renderTransferSummary();
}

// ---------- INTERACCIONES DE TRANSFERENCIA (SPEI / SWIFT / FOLIO / MONTO) ----------
document.querySelectorAll('[data-bank-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchBankTab(btn.dataset.bankTab));
});

deliveryModeEl?.addEventListener('change', () => {
  if (deliveryModeEl.value === 'internacional') {
    switchBankTab('internacional');
  } else {
    switchBankTab('nacional');
  }
});

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.copy || '';
    if (val) copyText(val, btn);
  });
});

copyFolioBtn?.addEventListener('click', () => {
  copyText(currentFolio, copyFolioBtn, `Folio copiado como concepto: ${currentFolio}`);
});

regenFolioBtn?.addEventListener('click', () => {
  currentFolio = generateFolio();
  try {
    localStorage.setItem(STORAGE_FOLIO_KEY, currentFolio);
  } catch {
    // Sin persistencia
  }
  renderFolio();
  showToast(`Nuevo folio generado: ${currentFolio}`);
});

copyAmountBtn?.addEventListener('click', () => {
  if (!PRICES_FIXED) {
    showToast('El monto final se confirma al cotizar tu pedido.');
    return;
  }
  const { mxn, usd } = getTotals();
  if (mxn <= 0) {
    showToast('Agrega al menos una prenda para copiar el monto.');
    return;
  }
  const valueToCopy = activeBankMode === 'internacional' ? `${usd}.00` : `${mxn}.00`;
  const currency = activeBankMode === 'internacional' ? 'USD' : 'MXN';
  copyText(valueToCopy, copyAmountBtn, `Monto copiado: ${valueToCopy} ${currency}`);
});

function sanitizeInput(val, maxLen) {
  return String(val || '').replace(/[<>]/g, '').trim().slice(0, maxLen);
}

function validateAndBuildOrder() {
  if (formFeedback) formFeedback.textContent = '';

  const name = sanitizeInput(document.getElementById('buyerName')?.value, 80);
  const city = sanitizeInput(document.getElementById('buyerCity')?.value, 80);
  const contact = sanitizeInput(document.getElementById('buyerContact')?.value, 80);
  const deliveryKey = deliveryModeEl?.value || 'orizaba';
  const deliveryLabel = DELIVERY_LABELS[deliveryKey] || DELIVERY_LABELS.orizaba;

  if (cart.length === 0) {
    if (formFeedback) formFeedback.textContent = 'Agrega al menos una prenda antes de confirmar tu pedido.';
    return null;
  }
  if (name.length < 3 || city.length < 3) {
    if (formFeedback) formFeedback.textContent = 'Ingresa tu nombre completo y tu ciudad/país de envío (mín. 3 caracteres).';
    return null;
  }

  const lines = cart.map((item) => {
    const p = CAZ_PRODUCTS.find((x) => x.id === item.id);
    if (PRICES_FIXED) {
      const sub = p.mxn * item.qty;
      return `- ${p.name} | Talla ${item.size} | Cant: ${item.qty} ($${sub} MXN)`;
    }
    return `- ${p.name} | Talla ${item.size} | Cant: ${item.qty}`;
  });
  const { mxn, usd } = getTotals();
  const methodLabel = activeBankMode === 'internacional'
    ? `Internacional SWIFT/BIC (${BANK_DETAILS.swift})`
    : `Nacional SPEI (CLABE ${BANK_DETAILS.clabe})`;

  const messageLines = [
    'Hola CENTZON GROUP, solicito cotizar y confirmar mi pedido de indumentaria CAZ:',
    '',
    `Folio / Concepto: ${currentFolio}`,
    `Nombre: ${name}`,
    `Ciudad / País: ${city}`
  ];

  if (contact) messageLines.push(`Contacto: ${contact}`);

  messageLines.push(
    `Entrega: ${deliveryLabel}`,
    `Modalidad de pago: ${methodLabel}`,
    '',
    'Prendas:',
    ...lines,
    ''
  );

  if (PRICES_FIXED) {
    messageLines.push(`Total aproximado: $${mxn.toLocaleString('es-MX')} MXN (~$${usd} USD)`);
  } else {
    messageLines.push('Total: Por confirmar (espero cotización final antes de realizar la transferencia).');
  }

  messageLines.push(`Titular bancario: ${BANK_DETAILS.holder} (${BANK_DETAILS.bank}).`);

  return messageLines.join('\n');
}

document.getElementById('sendOrderWa')?.addEventListener('click', () => {
  const msg = validateAndBuildOrder();
  if (!msg) return;
  window.open(`https://wa.me/${BANK_DETAILS.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
});

document.getElementById('sendOrderMail')?.addEventListener('click', () => {
  const msg = validateAndBuildOrder();
  if (!msg) return;
  const subject = `Pedido CAZ ${currentFolio} — CENTZON GROUP`;
  window.location.href = `mailto:${BANK_DETAILS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
});

const copyOrderSummaryBtn = document.getElementById('copyOrderSummary');
copyOrderSummaryBtn?.addEventListener('click', () => {
  const msg = validateAndBuildOrder();
  if (!msg) return;
  copyText(msg, copyOrderSummaryBtn, `Resumen del pedido ${currentFolio} copiado.`);
});

// ---------- INSTALACIÓN PWA (ANDROID/CHROME + GUÍA IOS) & DEEP-LINK ----------
let deferredInstallPrompt = null;
const installModal = document.getElementById('installModal');
const closeInstallBtn = document.getElementById('closeInstallBtn');
const nativeInstallBtn = document.getElementById('nativeInstallBtn');
const installStatusMsg = document.getElementById('installStatusMsg');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (nativeInstallBtn) nativeInstallBtn.classList.remove('is-hidden');
  if (installStatusMsg) {
    installStatusMsg.textContent = 'Tu dispositivo permite instalación directa en un toque.';
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  if (nativeInstallBtn) nativeInstallBtn.classList.add('is-hidden');
  closeInstallModal();
  showToast('CENTZON GROUP instalada en tu pantalla de inicio.');
});

function openInstallModal() {
  if (!installModal) return;
  lastFocusedElement = document.activeElement;
  installModal.classList.add('open');
  document.body.classList.add('body-locked');
  closeInstallBtn?.focus();
}

function closeInstallModal() {
  if (!installModal || !installModal.classList.contains('open')) return;
  installModal.classList.remove('open');
  document.body.classList.remove('body-locked');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll('[data-open-install]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(() => {
        deferredInstallPrompt = null;
      }).catch(() => {});
    } else {
      openInstallModal();
    }
  });
});

nativeInstallBtn?.addEventListener('click', () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.then(() => {
    deferredInstallPrompt = null;
  }).catch(() => {});
});

closeInstallBtn?.addEventListener('click', closeInstallModal);
installModal?.addEventListener('click', (e) => {
  if (e.target === installModal) closeInstallModal();
});

// ---------- CIERRE UNIFICADO CON TECLA ESCAPE ----------
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (lightbox?.classList.contains('open')) {
    closeLightbox();
  } else if (installModal?.classList.contains('open')) {
    closeInstallModal();
  } else if (cazModal?.classList.contains('open')) {
    closeCazModal();
  }
});

// Inicializar contadores, folio y soportar deep-link #tienda-caz
saveCart();
renderFolio();
renderTransferSummary();
if (window.location.hash === '#tienda-caz') {
  openCazModal();
}