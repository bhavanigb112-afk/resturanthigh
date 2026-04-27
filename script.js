/* ============================================================
   VELORA RESTAURANT — Main JavaScript
   ============================================================ */

// ── Cart State ──────────────────────────────────────────────
let cart = [];

// ── Menu Data (Indian Dishes) ─────────────────────────────
const menuData = [
  { id: 1, name: "Dal Makhani", category: "mains", price: 580, desc: "Slow-cooked black lentils simmered overnight in butter and cream, finished with a smoky tandoor kiss", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80", tags: ["Chef's Pick", "Vegetarian"], badge: "Chef's Pick" },
  { id: 2, name: "Raan-e-Murg", category: "mains", price: 1250, desc: "Whole leg of lamb marinated 48 hours in saffron-yoghurt, slow-roasted in a sealed dum pot", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80", tags: ["Signature"], badge: null },
  { id: 3, name: "Heirloom Chaat", category: "starters", price: 420, desc: "Crispy papdi, whipped yoghurt, tamarind chutney, pomegranate pearls and sev — a riot of flavour", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80", tags: ["Vegetarian", "GF"], badge: null },
  { id: 4, name: "Malai Jhinga", category: "starters", price: 980, desc: "Royal Bengal tiger prawns marinated in cream, green cardamom and white pepper, grilled in the tandoor", img: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&q=80", tags: ["Seafood"], badge: "Popular" },
  { id: 5, name: "Gulab Jamun Soufflé", category: "desserts", price: 380, desc: "Hot rosewater soufflé with a molten gulab jamun centre, cardamom ice cream and pistachio dust", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80", tags: ["Signature"], badge: null },
  { id: 6, name: "Kulfi Trilogy", category: "desserts", price: 320, desc: "Three artisanal kulfis — kesar-pista, rose & lychee, dark chocolate-chai — with falooda threads", img: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80", tags: ["Vegetarian"], badge: null },
  { id: 7, name: "Gosht Nihari", category: "mains", price: 1480, desc: "Old Delhi's finest slow-braise: bone-in lamb shank cooked 12 hours in a 22-spice masala, ghee-finished", img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80", tags: ["Signature", "GF"], badge: "New" },
  { id: 8, name: "Gilafi Seekh Kebab", category: "starters", price: 760, desc: "Minced lamb and charred capsicum skewers with smoked paprika, wrapped in a crust of fresh herbs", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80", tags: ["GF"], badge: null },
  { id: 9, name: "Shahi Tukda", category: "desserts", price: 340, desc: "Saffron-soaked bread pudding with thickened rabri, silver leaf, rose petals and caramelised almonds", img: "https://images.unsplash.com/photo-1602351447937-745cb720612f?w=600&q=80", tags: ["Chef's Pick"], badge: null },
  { id: 10, name: "Meen Moilee", category: "mains", price: 1100, desc: "Kerala coconut milk curry with wild-caught sea bass, turmeric leaf, green chilli and appam", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&q=80", tags: ["Seafood", "GF"], badge: null },
  { id: 11, name: "Burrah Chop", category: "starters", price: 1380, desc: "Double-cut lamb chops marinated in raw papaya and spices, charcoal-grilled to a perfect blush inside", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", tags: ["Premium"], badge: "Popular" },
  { id: 12, name: "Mango Phirni", category: "desserts", price: 290, desc: "Set rice pudding with Alphonso mango purée, chilled in hand-thrown clay pots with crushed pistachios", img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80", tags: ["Vegetarian"], badge: null }
];

// ── DOM References ───────────────────────────────────────────
const cursor      = document.querySelector('.cursor');
const follower    = document.querySelector('.cursor-follower');
const navEl       = document.querySelector('nav');
const hamburger   = document.querySelector('.hamburger');
const navLinks    = document.querySelector('.nav-links');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const modalOverlay= document.getElementById('orderModal');
const pageTransition = document.querySelector('.page-transition');
const toastEl     = document.getElementById('toast');

// ── Custom Cursor ────────────────────────────────────────────
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
(function animateCursor() {
  if (cursor) { cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px'; }
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  if (follower) { follower.style.left = followerX + 'px'; follower.style.top = followerY + 'px'; }
  requestAnimationFrame(animateCursor);
})();
document.querySelectorAll('a, button, .dish-card, .menu-item, .feature-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor?.classList.add('hovered'); follower?.classList.add('hovered'); });
  el.addEventListener('mouseleave', () => { cursor?.classList.remove('hovered'); follower?.classList.remove('hovered'); });
});

// ── Navbar scroll effect ─────────────────────────────────────
window.addEventListener('scroll', () => { navEl?.classList.toggle('scrolled', window.scrollY > 60); });

// ── Mobile menu ──────────────────────────────────────────────
hamburger?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
  const bars = hamburger.querySelectorAll('span');
  if (navLinks?.classList.contains('open')) {
    bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  }
});

// ── Page Navigation ──────────────────────────────────────────
function navigate(pageId) {
  if (pageTransition) {
    pageTransition.classList.add('enter');
    setTimeout(() => {
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById(pageId)?.classList.add('active');
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.dataset.page === pageId);
      });
      window.scrollTo(0, 0);
      pageTransition.classList.remove('enter');
      pageTransition.classList.add('exit');
      setTimeout(() => pageTransition.classList.remove('exit'), 600);
      navLinks?.classList.remove('open');
      document.querySelectorAll('.hamburger span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      initReveal();
    }, 500);
  } else {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId)?.classList.add('active');
    window.scrollTo(0, 0);
    initReveal();
  }
}

document.addEventListener('click', e => {
  const link = e.target.closest('[data-page]');
  if (link) { e.preventDefault(); navigate(link.dataset.page); }
});

// ── Scroll Reveal ────────────────────────────────────────────
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    el.classList.remove('visible'); obs.observe(el);
  });
}
initReveal();

// ── Format Price (Rupees) ─────────────────────────────────────
function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

// ── Build Menu ───────────────────────────────────────────────
function buildMenu() {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  grid.innerHTML = '';
  menuData.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'menu-item reveal';
    el.style.transitionDelay = (i % 4 * 0.1) + 's';
    el.dataset.category = item.category;
    el.innerHTML = `
      <div class="menu-item-img"><img src="${item.img}" alt="${item.name}" loading="lazy"></div>
      <div class="menu-item-body">
        <div class="menu-item-header">
          <h3 class="menu-item-name">${item.name}</h3>
          <div class="menu-item-price">${formatPrice(item.price)}</div>
        </div>
        <p class="menu-item-desc">${item.desc}</p>
        <div class="menu-item-footer">
          <div class="menu-item-tags">${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
          <button class="add-to-cart" onclick="addToCart(${item.id})">
            <i class="fas fa-plus"></i> Add
          </button>
        </div>
      </div>`;
    grid.appendChild(el);
  });
  initReveal();
}

// ── Filter ───────────────────────────────────────────────────
document.addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const cat = btn.dataset.filter;
  document.querySelectorAll('.menu-item').forEach(item => {
    if (cat === 'all' || item.dataset.category === cat) {
      item.classList.remove('hidden');
      setTimeout(() => { item.classList.add('visible'); }, 50);
    } else {
      item.classList.add('hidden');
    }
  });
});

// ── Cart ─────────────────────────────────────────────────────
function addToCart(id) {
  const item = menuData.find(m => m.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ ...item, qty: 1 }); }
  updateCartUI();
  showToast(`${item.name} added to cart`);
  const count = document.querySelector('.cart-count');
  if (count) { count.style.transform = 'scale(1.5)'; setTimeout(() => count.style.transform = '', 300); }
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else updateCartUI();
}

function updateCartUI() {
  const count = document.querySelectorAll('.cart-count');
  const total = cart.reduce((s, c) => s + c.qty, 0);
  count.forEach(el => el.textContent = total);
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p></div>`;
    document.getElementById('cartSubtotal').textContent = '₹0';
    document.getElementById('cartTax').textContent = '₹0';
    document.getElementById('cartTotal').textContent = '₹0';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)} each</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div style="color:var(--gold);font-family:var(--font-display);font-size:1rem;flex-shrink:0">${formatPrice(item.price * item.qty)}</div>
    </div>`).join('');
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = subtotal * 0.05; // GST 5% for restaurants
  document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
  document.getElementById('cartTax').textContent = formatPrice(Math.round(tax));
  document.getElementById('cartTotal').textContent = formatPrice(Math.round(subtotal + tax));
}

function openCart() { cartOverlay?.classList.add('open'); cartSidebar?.classList.add('open'); }
function closeCart() { cartOverlay?.classList.remove('open'); cartSidebar?.classList.remove('open'); }
cartOverlay?.addEventListener('click', e => { if (e.target === cartOverlay) closeCart(); });

// ── Order Now Modal ──────────────────────────────────────────
function openOrderModal() {
  if (cart.length === 0) { showToast('Please add items to your cart first'); return; }
  closeCart();
  renderOrderSummary();
  modalOverlay?.classList.add('open');
}

function closeOrderModal() {
  modalOverlay?.classList.remove('open');
  document.getElementById('successMsg')?.classList.remove('show');
  document.getElementById('orderFormInner')?.classList.remove('hidden');
}

function renderOrderSummary() {
  const summary = document.getElementById('orderSummaryItems');
  if (!summary) return;
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = subtotal * 0.05;
  summary.innerHTML = cart.map(item =>
    `<div class="order-summary-item"><span>${item.name} ×${item.qty}</span><span>${formatPrice(item.price * item.qty)}</span></div>`
  ).join('') +
  `<div class="order-summary-item" style="border-bottom:none;opacity:0.5"><span>GST (5%)</span><span>${formatPrice(Math.round(tax))}</span></div>`;
  document.getElementById('orderTotal').textContent = formatPrice(Math.round(subtotal + tax));
}

function submitOrder(e) {
  e.preventDefault();
  const form = document.getElementById('orderForm');
  if (!form.checkValidity()) { form.reportValidity(); return; }
  document.getElementById('orderFormInner').style.opacity = '0.5';
  setTimeout(() => {
    document.getElementById('orderFormInner').style.display = 'none';
    document.getElementById('successMsg').classList.add('show');
    cart = [];
    updateCartUI();
  }, 1000);
}

modalOverlay?.addEventListener('click', e => { if (e.target === modalOverlay) closeOrderModal(); });

// ── Contact Form ─────────────────────────────────────────────
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  this.style.opacity = '0.5';
  setTimeout(() => {
    this.style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  }, 800);
});

// ── Toast ─────────────────────────────────────────────────────
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// ── Build Featured Dishes on Home ────────────────────────────
function buildFeaturedDishes() {
  const grid = document.getElementById('featuredDishes');
  if (!grid) return;
  const featured = menuData.slice(0, 3);
  grid.innerHTML = featured.map(item => `
    <div class="dish-card reveal">
      <div class="dish-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        ${item.badge ? `<span class="dish-badge">${item.badge}</span>` : ''}
      </div>
      <div class="dish-body">
        <div class="dish-category">${item.category}</div>
        <h3 class="dish-name">${item.name}</h3>
        <p class="dish-desc">${item.desc}</p>
        <div class="dish-footer">
          <div class="dish-price">${formatPrice(item.price)}</div>
          <button class="add-to-cart" onclick="addToCart(${item.id})">
            <i class="fas fa-plus"></i> Order
          </button>
        </div>
      </div>
    </div>`).join('');
  initReveal();
}

// ── Init ─────────────────────────────────────────────────────
buildMenu();
buildFeaturedDishes();
renderCartItems();
