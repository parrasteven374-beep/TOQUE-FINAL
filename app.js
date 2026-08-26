// app.js

const state = {
  user: null,
  sections: [],
  cart: [],
  delivery: {method: 'Gratis', price: 0, description: 'Estándar | 3-4 días'},
  paymentMethod: 'Visa *1234',
  orderNumber: null,
  orders: [],
  followed: [],
  saved: [],
  favorites: [],
  history: [],
  notifications: [],
  addresses: [],
  paymentMethods: ['Visa *1234'],
};

const PRODUCT_NAMES = {
  'Frutas':    ['Manzanas Rojas', 'Naranjas', 'Bananos', 'Uvas Verdes', 'Fresas'],
  'Verduras':  ['Zanahoria', 'Tomate', 'Lechuga', 'Papa Pastusa', 'Cebolla'],
  'Lácteos':   ['Leche Entera', 'Queso Campesino', 'Yogurt Natural', 'Mantequilla', 'Huevos Criollos'],
  'Panadería': ['Pan Integral', 'Croissant', 'Torta de Chocolate', 'Muffins', 'Galletas'],
  'Abarrotes': ['Arroz Premium', 'Pasta Italiana', 'Frijoles Rojos', 'Aceite de Oliva', 'Azúcar Blanca'],
};

const PRODUCT_IMAGES = {};

const PRODUCT_PRICES = {
  'Frutas':    [4500, 3800, 3200, 8500, 7200],
  'Verduras':  [3500, 4200, 5100, 3900, 3100],
  'Lácteos':   [4800, 9200, 6500, 7800, 5400],
  'Panadería': [5600, 7300, 12500, 8900, 4100],
  'Abarrotes': [6200, 5800, 4700, 11200, 3600],
};

const PRODUCT_EMOJIS = {
  'Frutas':    ['🍎', '🍊', '🍌', '🍇', '🍓'],
  'Verduras':  ['🥕', '🍅', '🥬', '🥔', '🧅'],
  'Lácteos':   ['🥛', '🧀', '🥛', '🧈', '🥚'],
  'Panadería': ['🍞', '🥐', '🎂', '🧁', '🍪'],
  'Abarrotes': ['🍚', '🍝', '🫘', '🫒', '🧂'],
};

const SECTION_EMOJIS = {
  'Frutas': '🍎', 'Verduras': '🥬', 'Lácteos': '🥛',
  'Panadería': '🍞', 'Abarrotes': '🛒',
};

const SECTION_GRADIENTS = {
  'Frutas':    'linear-gradient(135deg,#FF6B6B,#FF8E8E)',
  'Verduras':  'linear-gradient(135deg,#66BB6A,#A5D6A7)',
  'Lácteos':   'linear-gradient(135deg,#42A5F5,#90CAF9)',
  'Panadería': 'linear-gradient(135deg,#FFB74D,#FFE0B2)',
  'Abarrotes': 'linear-gradient(135deg,#AB47BC,#CE93D8)',
};

const SECTION_ICONS = {
  'Frutas': 'nutrition', 'Verduras': 'eco', 'Lácteos': 'local_cafe',
  'Panadería': 'bakery_dining', 'Abarrotes': 'shopping_basket',
};

function generateDummyData() {
  if (state.sections.length > 0) return;
  const sectionNames = ['Frutas', 'Verduras', 'Lácteos', 'Panadería', 'Abarrotes'];
  let productId = 1;
  sectionNames.forEach((name, idx) => {
    const products = [];
    for (let i = 0; i < 5; i++) {
      products.push({
        id: productId++,
        name: PRODUCT_NAMES[name][i],
        price: PRODUCT_PRICES[name][i],
        img: '',
        emoji: PRODUCT_EMOJIS[name][i],
        gradient: SECTION_GRADIENTS[name],
        description: `${PRODUCT_NAMES[name][i]} fresco y de la mejor calidad. Seleccionado directamente de productores locales para garantizar frescura y sabor excepcional.`,
        sectionId: idx,
        sectionName: name,
      });
    }
    state.sections.push({ id: idx, name, products });
  });
}

function $(selector) { return document.querySelector(selector); }
function $all(selector) { return document.querySelectorAll(selector); }
function formatCOP(value) { return `$${value.toLocaleString('es-CO')}`; }

function showScreen(id) {
  $all('.screen').forEach(s => s.classList.remove('active'));
  const target = $(`#${id}`);
  if (target) target.classList.add('active');
  $all('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.screen === id));
  const nav = $('#bottom-nav');
  if (state.user && id !== 'screen-login' && id !== 'screen-register') {
    nav.classList.remove('hidden');
  } else {
    nav.classList.add('hidden');
  }
}

function navTo(screenId) {
  if (screenId === 'screen-cart') renderCart();
  if (screenId === 'screen-profile') renderProfile();
  showScreen(screenId);
}
function goBack() { navTo('screen-home'); }

function makeSectionCardHTML(sec) {
  return `
    <div class="section-card-img-wrap" style="background:${SECTION_GRADIENTS[sec.name] || 'var(--bg)'}">
      <span class="section-card-emoji">${SECTION_EMOJIS[sec.name] || '📦'}</span>
    </div>
    <h4>${sec.name}</h4>
  `;
}

function showAllSections() {
  const grid = $('#all-sections-grid');
  grid.innerHTML = '';
  state.sections.forEach(sec => {
    const div = document.createElement('div');
    div.className = 'section-card';
    div.innerHTML = makeSectionCardHTML(sec);
    div.onclick = () => showSectionProducts(sec.id);
    grid.appendChild(div);
  });
  showScreen('screen-all-sections');
}

function doLogin() {
  const phone = ($('#login-phone') || {}).value ? $('#login-phone').value.trim() : '';
  const email = ($('#login-email') || {}).value ? $('#login-email').value.trim() : '';
  const password = ($('#login-password') || {}).value || '';
  const savedUsers = JSON.parse(sessionStorage.getItem('toquefinal_users') || '[]');
  const found = savedUsers.find(u => {
    const matchEmail = email && u.email === email;
    const matchPhone = phone && u.user.phone === phone;
    return (matchEmail || matchPhone) && u.password === password;
  });
  if (found) {
    state.user = found.user;
    state.addresses = found.addresses || [{ label: 'Casa', address: found.user.address }];
    const addrEl = $('#checkout-address');
    if (addrEl && found.user.address) addrEl.textContent = found.user.address;
    showScreen('screen-home');
    renderHome();
    saveState();
  } else {
    showToast('Datos incorrectos o usuario no registrado');
  }
}

function goToPhoneRegister() {
  showScreen('screen-register');
}

function renderHome() {
  if (state.user) {
    const greeting = $('#home-username');
    if (greeting) greeting.textContent = state.user.name.split(' ')[0];
  }
  const carousel = $('#sections-carousel');
  carousel.innerHTML = '';
  state.sections.forEach(sec => {
    const div = document.createElement('div');
    div.className = 'section-card';
    div.innerHTML = makeSectionCardHTML(sec);
    div.onclick = () => showSectionProducts(sec.id);
    carousel.appendChild(div);
  });
  const grid = $('#products-grid');
  grid.innerHTML = '';
  const topProducts = [];
  state.sections.forEach(sec => topProducts.push(...sec.products.slice(0, 2)));
  topProducts.forEach(p => grid.appendChild(createProductCard(p)));
  updateCartBadge();
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-thumb" style="background:${product.gradient};display:flex;align-items:center;justify-content:center;font-size:2.8rem">
      ${product.emoji}
    </div>
    <div class="product-card-body">
      <h5>${product.name}</h5>
      <p class="price">${formatCOP(product.price)}</p>
      <button class="btn-add-cart-small" onclick="viewProductDetail(${product.id})">Ver más</button>
    </div>
  `;
  return card;
}

function viewProductDetail(productId) {
  const prod = findProductById(productId);
  if (!prod) return;
  const imgEl = $('#product-detail-image');
  imgEl.innerHTML = `<div style="width:100%;height:100%;background:${prod.gradient};display:flex;align-items:center;justify-content:center;font-size:5rem">${prod.emoji}</div>`;
  $('#product-detail-name').textContent = prod.name;
  $('#product-detail-price').textContent = formatCOP(prod.price);
  $('#product-detail-desc').textContent = prod.description;
  $('#product-detail-section').textContent = prod.sectionName;
  $('#product-qty').textContent = '1';
  window.currentProductId = prod.id;
  updateFollowButton(prod.id);
  updateSaveButton(prod.id);
  updateFavoriteButton(prod.id);
  const already = state.history.find(h => h.type === 'product' && h.productId === prod.id);
  if (!already) {
    state.history.unshift({ type: 'product', name: prod.name, productId: prod.id, date: new Date().toLocaleDateString('es-CO') });
  }
  showScreen('screen-product');
}

function findProductById(id) {
  for (const sec of state.sections) {
    const p = sec.products.find(p => p.id === id);
    if (p) return p;
  }
  return null;
}

function increaseQty() {
  const el = $('#product-qty');
  el.textContent = parseInt(el.textContent) + 1;
}
function decreaseQty() {
  const el = $('#product-qty');
  const qty = parseInt(el.textContent);
  if (qty > 1) el.textContent = qty - 1;
}

function addToCart() {
  const prodId = window.currentProductId;
  const qty = parseInt($('#product-qty').textContent);
  const existing = state.cart.find(i => i.productId === prodId);
  if (existing) existing.qty += qty;
  else state.cart.push({ productId: prodId, qty });
  showToast('Producto agregado al carrito');
  updateCartBadge();
  saveState();
}

function updateCartBadge() {
  const count = state.cart.reduce((a, i) => a + i.qty, 0);
  const badge = $('#cart-badge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

function showToast(message) {
  const toast = $('#toast');
  $('#toast-message').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function showSectionProducts(sectionId) {
  const sec = state.sections.find(s => s.id === sectionId);
  if (!sec) return;
  const already = state.history.find(h => h.type === 'section' && h.sectionId === sectionId);
  if (!already) {
    state.history.unshift({ type: 'section', name: sec.name, sectionId, date: new Date().toLocaleDateString('es-CO') });
  }
  $('#section-title').textContent = sec.name;
  const grid = $('#section-products-grid');
  grid.innerHTML = '';
  sec.products.forEach(p => grid.appendChild(createProductCard(p)));
  showScreen('screen-section');
}

function renderCart() {
  if (state.user && state.user.address) {
    const addrEl = $('#checkout-address');
    if (addrEl && addrEl.textContent === 'Agregar dirección de envío') {
      addrEl.textContent = state.user.address;
    }
  }
  const list = $('#cart-items-list');
  list.innerHTML = '';
  let subtotal = 0;
  if (state.cart.length === 0) {
    list.innerHTML = '<div class="cart-empty"><span class="material-icons-outlined">shopping_cart</span><p>Tu carrito está vacío</p></div>';
  }
  state.cart.forEach(item => {
    const prod = findProductById(item.productId);
    const line = document.createElement('div');
    line.className = 'cart-item';
    line.innerHTML = `
      <span>${prod.name}</span>
      <span>${item.qty} × ${formatCOP(prod.price)}</span>
      <span class="cart-item-total">${formatCOP(prod.price * item.qty)}</span>
    `;
    list.appendChild(line);
    subtotal += prod.price * item.qty;
  });
  $('#cart-subtotal').textContent = formatCOP(subtotal);
  $('#cart-count').textContent = state.cart.reduce((a, i) => a + i.qty, 0);
  $('#cart-delivery').textContent = state.delivery.price === 0 ? 'Gratis' : formatCOP(state.delivery.price);
  $('#cart-total').textContent = formatCOP(subtotal + state.delivery.price);
}

function processPayment() {
  if (state.cart.length === 0) { showToast('Tu carrito está vacío'); return; }
  const orderNum = Math.floor(10000000 + Math.random() * 90000000).toString();
  state.orderNumber = orderNum;
  const orderItems = state.cart.map(item => {
    const prod = findProductById(item.productId);
    return { name: prod.name, qty: item.qty, price: prod.price, total: prod.price * item.qty };
  });
  const subtotal = orderItems.reduce((a, i) => a + i.total, 0);
  state.orders.unshift({
    number: orderNum,
    date: new Date().toLocaleDateString('es-CO'),
    items: orderItems,
    total: subtotal + state.delivery.price,
    delivery: state.delivery.description,
    address: $('#checkout-address').textContent,
  });
  addNotification('order', 'Pedido #' + orderNum + ' confirmado', 'Total: ' + formatCOP(subtotal + state.delivery.price));
  $('#order-number').textContent = orderNum;
  const details = $('#order-details');
  details.innerHTML = '';
  orderItems.forEach(item => {
    const li = document.createElement('div');
    li.className = 'order-item';
    li.innerHTML = `<span>${item.name} ×${item.qty}</span><span>${formatCOP(item.total)}</span>`;
    details.appendChild(li);
  });
  state.cart = [];
  updateCartBadge();
  showScreen('screen-success');
  saveState();
}

function backToHome() {
  showScreen('screen-home');
  renderHome();
}

function renderProfile() {
  if (state.user) {
    const nameEl = $('#profile-name');
    const emailEl = $('#profile-email');
    if (nameEl) nameEl.textContent = state.user.name;
    if (emailEl) emailEl.textContent = state.user.email || state.user.phone;
  }
}

function logout() {
  state.user = null;
  state.cart = [];
  updateCartBadge();
  showScreen('screen-login');
  sessionStorage.removeItem('toquefinal_state');
}

function openModal(id) { $(`#${id}`).classList.add('open'); }
function closeModal(id) { $(`#${id}`).classList.remove('open'); }
function showDeliveryModal() { openModal('modal-delivery'); }
function showPaymentModal() { openModal('modal-payment'); }
function showPaymentMethodModal() { openModal('modal-payment'); }
function showShippingInfo() { openModal('modal-shipping-info'); }
function showShippingModal() { openModal('modal-shipping-info'); }
function showPaymentInfo() { openModal('modal-payment-info'); }

function showAddressModal() {
  const body = $('#address-modal-body');
  body.innerHTML = '';
  if (state.user && state.user.address) {
    const opt = document.createElement('div');
    opt.className = 'address-option';
    opt.innerHTML = `<span class="material-icons-outlined">home</span><div><strong>Mi dirección</strong><p>${state.user.address}</p></div>`;
    opt.onclick = () => selectAddress(state.user.address);
    body.appendChild(opt);
  }
  const addNew = document.createElement('div');
  addNew.className = 'address-option';
  addNew.innerHTML = `<span class="material-icons-outlined">add_circle_outline</span><div><strong>Agregar nueva dirección</strong></div>`;
  addNew.onclick = showNewAddressForm;
  body.appendChild(addNew);
  const form = document.createElement('div');
  form.id = 'new-address-form';
  form.className = 'new-address-form hidden';
  form.innerHTML = `
    <input type="text" id="new-address-input" placeholder="Dirección">
    <input type="text" id="new-address-city" placeholder="Ciudad">
    <button class="btn-primary small" onclick="addNewAddress()">Guardar dirección</button>
  `;
  body.appendChild(form);
  openModal('modal-address');
}

function selectAddress(address) {
  $('#checkout-address').textContent = address;
  closeModal('modal-address');
}
function selectDelivery(method, desc, price) {
  state.delivery = { method, description: desc, price };
  $('#checkout-delivery').innerHTML = `${method} <small style="color:var(--muted)">${desc}</small>`;
  closeModal('modal-delivery');
  saveState();
}
function selectPayment(method) {
  state.paymentMethod = method;
  $('#checkout-payment').textContent = method;
  closeModal('modal-payment');
  saveState();
}

function completeRegistration() {
  const name = $('#reg-name').value.trim();
  const email = $('#reg-email').value.trim();
  const address = $('#reg-address').value.trim();
  const phone = $('#reg-phone').value.trim();
  const password = $('#reg-password').value;
  if (!name || !email || !address || !phone || !password) { showToast('Completa todos los campos'); return; }
  if (!email.includes('@')) { showToast('Ingresa un correo válido'); return; }
  const digits = phone.replace(/\D/g, '');
  if (digits.length !== 10) { showToast('El teléfono debe tener exactamente 10 dígitos'); return; }
  state.user = { name, address, phone, email };
  state.addresses = [{ label: 'Casa', address }];
  const savedUsers = JSON.parse(sessionStorage.getItem('toquefinal_users') || '[]');
  savedUsers.push({ email, password, user: state.user, addresses: state.addresses });
  sessionStorage.setItem('toquefinal_users', JSON.stringify(savedUsers));
  const addrEl = $('#checkout-address');
  if (addrEl) addrEl.textContent = address;
  showScreen('screen-home');
  renderHome();
  saveState();
}

function addNewAddress() {
  const addr = ($('#new-address-input') || {value:''}).value.trim();
  const city = ($('#new-address-city') || {value:''}).value.trim();
  if (!addr || !city) return showToast('Completa la dirección');
  selectAddress(`${addr}, ${city}`);
}

function showNewAddressForm() {
  const form = $('#new-address-form');
  if (form) form.classList.toggle('hidden');
}

function filterProducts() {
  const term = $('#search-input').value.trim().toLowerCase();
  const grid = $('#products-grid');
  grid.innerHTML = '';
  if (!term) { renderHome(); return; }
  const matches = [];
  state.sections.forEach(sec => sec.products.forEach(p => {
    if (p.name.toLowerCase().includes(term)) matches.push(p);
  }));
  if (matches.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:2rem;">Sin resultados</p>';
  }
  matches.forEach(p => grid.appendChild(createProductCard(p)));
}

function showFavorites() {
  const container = $('#favorites-list');
  container.innerHTML = '';
  if (state.favorites.length === 0) {
    container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="material-icons-outlined">favorite_border</span><p>No tienes favoritos aún</p></div>';
  } else {
    state.favorites.forEach(id => {
      const prod = findProductById(id);
      if (prod) container.appendChild(createProductCard(prod));
    });
  }
  showScreen('screen-favorites');
}

function toggleFavorite(productId) {
  const id = parseInt(productId);
  const idx = state.favorites.indexOf(id);
  if (idx === -1) {
    state.favorites.push(id);
    addNotification('heart', 'Agregado a favoritos', findProductById(id).name);
    showToast('Agregado a favoritos');
  } else {
    state.favorites.splice(idx, 1);
    showToast('Eliminado de favoritos');
  }
  updateFavoriteButton(id);
  saveState();
}

function updateFavoriteButton(productId) {
  const btn = $('#btn-favorite');
  if (!btn) return;
  const isFav = state.favorites.includes(parseInt(productId));
  btn.innerHTML = `<span class="material-icons-outlined">${isFav ? 'favorite' : 'favorite_border'}</span>`;
  btn.classList.toggle('saved', isFav);
}

// ── Follow / Save ──────────────────────────────────────────────

function toggleFollow(productId) {
  const id = parseInt(productId);
  const idx = state.followed.indexOf(id);
  if (idx === -1) {
    state.followed.push(id);
    addNotification('follow', 'Ahora sigues este producto', findProductById(id).name);
    showToast('Ahora sigues este producto');
  } else {
    state.followed.splice(idx, 1);
    showToast('Dejaste de seguir este producto');
  }
  updateFollowButton(id);
  saveState();
}

function toggleSave(productId) {
  const id = parseInt(productId);
  const idx = state.saved.indexOf(id);
  if (idx === -1) {
    state.saved.push(id);
    addNotification('bookmark', 'Producto guardado', findProductById(id).name);
    showToast('Producto guardado');
  } else {
    state.saved.splice(idx, 1);
    showToast('Eliminado de guardados');
  }
  updateSaveButton(id);
  saveState();
}

function updateFollowButton(productId) {
  const btn = $('#btn-follow');
  if (!btn) return;
  const following = state.followed.includes(parseInt(productId));
  btn.innerHTML = `<span class="material-icons-outlined">${following ? 'person_remove' : 'person_add'}</span> ${following ? 'Siguiendo' : 'Seguir'}`;
  btn.classList.toggle('following', following);
}

function updateSaveButton(productId) {
  const btn = $('#btn-save');
  if (!btn) return;
  const isSaved = state.saved.includes(parseInt(productId));
  btn.innerHTML = `<span class="material-icons-outlined">${isSaved ? 'bookmark' : 'bookmark_border'}</span>`;
  btn.classList.toggle('saved', isSaved);
}

// ── New screens ────────────────────────────────────────────────

function showOrders() {
  const container = $('#orders-list');
  container.innerHTML = '';
  if (state.orders.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="material-icons-outlined">shopping_bag</span><p>No tienes pedidos aún</p></div>';
  } else {
    state.orders.forEach(order => {
      const div = document.createElement('div');
      div.className = 'order-card';
      div.innerHTML = `
        <div class="order-card-header">
          <span class="order-card-num">#${order.number}</span>
          <span class="order-card-date">${order.date}</span>
        </div>
        <div class="order-card-items">${order.items.map(i => `${i.name} ×${i.qty}`).join(' · ')}</div>
        <div class="order-card-footer">
          <span class="order-card-address">${order.address}</span>
          <span class="order-card-total">${formatCOP(order.total)}</span>
        </div>
      `;
      container.appendChild(div);
    });
  }
  showScreen('screen-orders');
}

function showSeguidos() {
  const container = $('#seguidos-list');
  container.innerHTML = '';
  if (state.followed.length === 0) {
    container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="material-icons-outlined">person_add</span><p>No sigues ningún producto aún</p></div>';
  } else {
    state.followed.forEach(id => {
      const prod = findProductById(id);
      if (prod) container.appendChild(createProductCard(prod));
    });
  }
  showScreen('screen-seguidos');
}

function showGuardados() {
  const container = $('#guardados-list');
  container.innerHTML = '';
  if (state.saved.length === 0) {
    container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="material-icons-outlined">bookmark_border</span><p>No tienes productos guardados</p></div>';
  } else {
    state.saved.forEach(id => {
      const prod = findProductById(id);
      if (prod) container.appendChild(createProductCard(prod));
    });
  }
  showScreen('screen-guardados');
}

function showHistorial() {
  const container = $('#historial-list');
  container.innerHTML = '';
  if (state.history.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="material-icons-outlined">history</span><p>No tienes historial aún</p></div>';
  } else {
    state.history.forEach(entry => {
      const div = document.createElement('div');
      div.className = 'history-item';
      const actionBtn = entry.type === 'section'
        ? `<button class="btn-add-cart-small" style="width:auto;padding:.4rem .9rem" onclick="showSectionProducts(${entry.sectionId})">Ver</button>`
        : `<button class="btn-add-cart-small" style="width:auto;padding:.4rem .9rem" onclick="viewProductDetail(${entry.productId})">Ver</button>`;
      div.innerHTML = `
        <div class="history-item-icon"><span class="material-icons-outlined">${entry.type === 'section' ? 'category' : 'inventory_2'}</span></div>
        <div class="history-item-text"><strong>${entry.name}</strong><p>${entry.date}</p></div>
        ${actionBtn}
      `;
      container.appendChild(div);
    });
  }
  showScreen('screen-historial');
}

function showSettings() {
  if (state.user) {
    const n = $('#settings-name'), p = $('#settings-phone');
    if (n) n.value = state.user.name || '';
    if (p) p.value = state.user.phone || '';
  }
  showScreen('screen-settings');
}

function saveSettings() {
  const name = $('#settings-name').value.trim();
  const phone = $('#settings-phone').value.trim();
  if (!name || !phone) { showToast('Completa todos los campos'); return; }
  const digits = phone.replace(/\D/g, '');
  if (digits.length !== 10) { showToast('El teléfono debe tener exactamente 10 dígitos'); return; }
  state.user.name = name;
  state.user.phone = phone;
  showToast('Configuración guardada');
  renderProfile();
  saveState();
}

// ── Notifications ──────────────────────────────────────────────

function addNotification(type, title, detail) {
  const icons = { order: 'shopping_bag', heart: 'favorite', bookmark: 'bookmark', follow: 'person_add', promo: 'local_offer' };
  state.notifications.unshift({
    icon: icons[type] || 'notifications',
    title,
    detail,
    date: new Date().toLocaleDateString('es-CO'),
    time: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
  });
  saveState();
}

function renderNotifications() {
  const container = $('#notifications-list');
  container.innerHTML = '';
  if (state.notifications.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="material-icons-outlined">notifications_none</span><p>No tienes notificaciones</p></div>';
  } else {
    state.notifications.forEach(n => {
      const div = document.createElement('div');
      div.className = 'history-item';
      div.innerHTML = `
        <div class="history-item-icon"><span class="material-icons-outlined">${n.icon}</span></div>
        <div class="history-item-text"><strong>${n.title}</strong><p>${n.detail} · ${n.date} ${n.time}</p></div>
      `;
      container.appendChild(div);
    });
  }
  showScreen('screen-notifications');
}

// ── Addresses ──────────────────────────────────────────────────

function showAddresses() {
  const container = $('#addresses-list');
  container.innerHTML = '';
  if (state.addresses.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="material-icons-outlined">location_off</span><p>No tienes direcciones guardadas</p></div>';
  } else {
    state.addresses.forEach((addr, idx) => {
      const div = document.createElement('div');
      div.className = 'history-item';
      div.innerHTML = `
        <div class="history-item-icon"><span class="material-icons-outlined">${addr.label === 'Casa' ? 'home' : 'work'}</span></div>
        <div class="history-item-text"><strong>${addr.label}</strong><p>${addr.address}</p></div>
        <button class="btn-add-cart-small" style="width:auto;padding:.4rem .7rem;background:#FEE2E2;color:#EF4444" onclick="removeAddress(${idx})">Eliminar</button>
      `;
      container.appendChild(div);
    });
  }
  showScreen('screen-addresses');
}

function showAddAddressForm() {
  const label = prompt('Etiqueta (Casa, Trabajo, etc.)');
  if (!label) return;
  const address = prompt('Dirección completa');
  if (!address) return;
  state.addresses.push({ label, address });
  showToast('Dirección agregada');
  showAddresses();
  saveState();
}

function removeAddress(idx) {
  state.addresses.splice(idx, 1);
  showToast('Dirección eliminada');
  showAddresses();
  saveState();
}

// ── Payment Methods ────────────────────────────────────────────

function showPaymentMethods() {
  const container = $('#payment-methods-list');
  container.innerHTML = '';
  if (state.paymentMethods.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="material-icons-outlined">credit_card_off</span><p>No tienes métodos de pago guardados</p></div>';
  } else {
    state.paymentMethods.forEach((method, idx) => {
      const div = document.createElement('div');
      div.className = 'history-item';
      const icon = method.includes('Visa') ? 'credit_card' : method.includes('Master') ? 'credit_card' : method.includes('Nequi') || method.includes('Daviplata') ? 'account_balance_wallet' : 'payments';
      div.innerHTML = `
        <div class="history-item-icon"><span class="material-icons-outlined">${icon}</span></div>
        <div class="history-item-text"><strong>${method}</strong></div>
        <button class="btn-add-cart-small" style="width:auto;padding:.4rem .7rem;background:#FEE2E2;color:#EF4444" onclick="removePaymentMethod(${idx})">Eliminar</button>
      `;
      container.appendChild(div);
    });
  }
  showScreen('screen-payment-methods');
}

function showAddPaymentForm() {
  const method = prompt('Nombre del método de pago (ej: Visa *5678, Nequi, Daviplata)');
  if (!method) return;
  state.paymentMethods.push(method);
  showToast('Método de pago agregado');
  showPaymentMethods();
  saveState();
}

function removePaymentMethod(idx) {
  state.paymentMethods.splice(idx, 1);
  showToast('Método de pago eliminado');
  showPaymentMethods();
  saveState();
}

// ── Persistencia (sessionStorage) ────────────────────────────

function saveState() {
  const toSave = {
    user: state.user,
    cart: state.cart,
    delivery: state.delivery,
    paymentMethod: state.paymentMethod,
    orders: state.orders,
    followed: state.followed,
    saved: state.saved,
    favorites: state.favorites,
    history: state.history,
    notifications: state.notifications,
    addresses: state.addresses,
    paymentMethods: state.paymentMethods,
  };
  sessionStorage.setItem('toquefinal_state', JSON.stringify(toSave));
}

function loadState() {
  const saved = sessionStorage.getItem('toquefinal_state');
  if (saved) {
    const data = JSON.parse(saved);
    Object.assign(state, data);
  }
}

// ── Init ───────────────────────────────────────────────────────

window.addEventListener('DOMContentLoaded', () => {
  loadState();
  generateDummyData();
  updateCartBadge();
  if (state.user) {
    renderHome();
    renderProfile();
    showScreen('screen-home');
  } else {
    renderHome();
    showScreen('screen-login');
  }
});

// Exports
window.doLogin = doLogin;
window.goToPhoneRegister = goToPhoneRegister;
window.completeRegistration = completeRegistration;
window.navTo = navTo;
window.showSectionProducts = showSectionProducts;
window.showAllSections = showAllSections;
window.goBack = goBack;
window.backToHome = backToHome;
window.selectDelivery = selectDelivery;
window.selectPayment = selectPayment;
window.addToCart = addToCart;
window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.processPayment = processPayment;
window.showAddressModal = showAddressModal;
window.showDeliveryModal = showDeliveryModal;
window.showPaymentModal = showPaymentModal;
window.showPaymentMethodModal = showPaymentMethodModal;
window.showShippingInfo = showShippingInfo;
window.showShippingModal = showShippingModal;
window.showPaymentInfo = showPaymentInfo;
window.selectAddress = selectAddress;
window.addNewAddress = addNewAddress;
window.showNewAddressForm = showNewAddressForm;
window.filterProducts = filterProducts;
window.showFavorites = showFavorites;
window.viewProductDetail = viewProductDetail;
window.openModal = openModal;
window.closeModal = closeModal;
window.logout = logout;
window.toggleFollow = toggleFollow;
window.toggleSave = toggleSave;
window.toggleFavorite = toggleFavorite;
window.showOrders = showOrders;
window.showSeguidos = showSeguidos;
window.showGuardados = showGuardados;
window.showHistorial = showHistorial;
window.showSettings = showSettings;
window.saveSettings = saveSettings;
window.renderNotifications = renderNotifications;
window.showAddresses = showAddresses;
window.showAddAddressForm = showAddAddressForm;
window.removeAddress = removeAddress;
window.showPaymentMethods = showPaymentMethods;
window.showAddPaymentForm = showAddPaymentForm;
window.removePaymentMethod = removePaymentMethod;
