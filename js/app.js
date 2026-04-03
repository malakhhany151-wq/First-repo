// ========================
// State Management
// ========================
let currentUser = JSON.parse(localStorage.getItem('cb_user')) || null;
let cart = JSON.parse(localStorage.getItem('cb_cart')) || [];
let orders = JSON.parse(localStorage.getItem('cb_orders')) || [];
let donations = JSON.parse(localStorage.getItem('cb_donations')) || [];
let clothesDonations = JSON.parse(localStorage.getItem('cb_clothes_donations')) || [];
let currentPage = 'home';
let currentSlide = 0;
let sliderInterval = null;
let selectedRole = 'individual';
let currentProductId = null;
let productQty = 1;
let donateProductId = null;

// ========================
// Initialization
// ========================
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  renderFeaturedProducts();
  renderShopProducts('all');
  renderDonatedItems();
  updateCartCount();
  updateImpactStats();
  updateProfileBtn();
  applyTheme();

  // Scroll listener for navbar
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
  });
});

// ========================
// Navigation
// ========================
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const targetPage = document.getElementById(page + 'Page');
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Update nav links
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });

  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Render page-specific content
  if (page === 'cart') renderCart();
  if (page === 'profile') renderProfile();
  if (page === 'shop') renderShopProducts();
}

// ========================
// Hero Slider
// ========================
function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('sliderDots');

  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });

  startSliderAutoplay();
}

function changeSlide(dir) {
  const slides = document.querySelectorAll('.slide');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  updateSlider();
  resetSliderAutoplay();
}

function goToSlide(index) {
  currentSlide = index;
  updateSlider();
  resetSliderAutoplay();
}

function updateSlider() {
  document.querySelectorAll('.slide').forEach((s, i) => {
    s.classList.toggle('active', i === currentSlide);
  });
  document.querySelectorAll('.slider-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function startSliderAutoplay() {
  sliderInterval = setInterval(() => changeSlide(1), 5000);
}

function resetSliderAutoplay() {
  clearInterval(sliderInterval);
  startSliderAutoplay();
}

// ========================
// Products Rendering
// ========================
function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  const featured = PRODUCTS.slice(0, 4);
  container.innerHTML = featured.map(p => createProductCard(p)).join('');
}

function renderShopProducts(category) {
  const container = document.getElementById('shopProducts');
  if (!container) return;

  // Keep track of current filter
  if (category && category !== 'all') {
    container.dataset.filter = category;
  } else if (category === 'all') {
    container.dataset.filter = '';
  }

  const filter = category || container.dataset.filter || '';
  const filtered = filter && filter !== 'all'
    ? PRODUCTS.filter(p => p.category === filter)
    : PRODUCTS;

  container.innerHTML = filtered.length
    ? filtered.map(p => createProductCard(p)).join('')
    : '<div class="empty-state"><i class="fas fa-search"></i><p>No products found in this category</p></div>';
}

function filterCategory(cat) {
  // Update filter buttons
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.trim().toLowerCase() === cat);
  });
  renderShopProducts(cat);
}

function createProductCard(product) {
  const imgContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
    : `<i class="fas fa-shirt"></i>`;
  const badge = product.badge
    ? `<span class="product-badge">${product.badge}</span>`
    : '';

  return `
    <div class="product-card">
      <div class="product-img" onclick="viewProduct(${product.id})">
        ${imgContent}
        ${badge}
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="price">$${product.price.toFixed(2)}</p>
        <div class="product-actions">
          <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
            <i class="fas fa-bag-shopping"></i> Buy Now
          </button>
          <button class="btn btn-donate-action btn-sm" onclick="openBuyDonate(${product.id})">
            <i class="fas fa-heart"></i> Buy & Donate
          </button>
        </div>
      </div>
    </div>
  `;
}

// ========================
// Product Details
// ========================
function viewProduct(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  currentProductId = id;
  productQty = 1;

  const container = document.getElementById('productDetails');
  const imgContent = product.image
    ? `<img src="${product.image}" alt="${product.name}">`
    : `<i class="fas fa-shirt"></i>`;

  container.innerHTML = `
    <div class="pd-image">${imgContent}</div>
    <div class="pd-info">
      <h1>${product.name}</h1>
      <p class="pd-price">$${product.price.toFixed(2)}</p>
      <p class="pd-description">${product.description}</p>
      <div class="pd-options">
        <div class="pd-option-group">
          <label>Color</label>
          <div class="option-btns">
            ${product.colors.map((c, i) => `
              <button type="button" class="color-btn ${i === 0 ? 'active' : ''}"
                style="background: ${c}" onclick="selectOption(this, 'color')"
                title="${c}"></button>
            `).join('')}
          </div>
        </div>
        <div class="pd-option-group">
          <label>Size</label>
          <div class="option-btns">
            ${product.sizes.map((s, i) => `
              <button type="button" class="option-btn ${i === 0 ? 'active' : ''}"
                onclick="selectOption(this, 'size')">${s}</button>
            `).join('')}
          </div>
        </div>
        <div class="pd-option-group">
          <label>Quantity</label>
          <div class="qty-selector">
            <button type="button" class="qty-btn" onclick="changeQty(-1)">-</button>
            <input type="text" class="qty-value" id="pdQty" value="1" readonly>
            <button type="button" class="qty-btn" onclick="changeQty(1)">+</button>
          </div>
        </div>
      </div>
      <div class="pd-actions">
        <button class="btn btn-secondary" onclick="addToCart(${product.id})">
          <i class="fas fa-bag-shopping"></i> Add to Cart
        </button>
        <button class="btn btn-primary" onclick="addToCart(${product.id}); navigateTo('cart')">
          <i class="fas fa-bolt"></i> Buy Now
        </button>
        <button class="btn btn-donate-action" onclick="openBuyDonate(${product.id})">
          <i class="fas fa-heart"></i> Buy & Donate
        </button>
      </div>
    </div>
  `;

  navigateTo('product');
}

function selectOption(btn, type) {
  const group = btn.closest('.option-btns');
  group.querySelectorAll(type === 'color' ? '.color-btn' : '.option-btn')
    .forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function changeQty(delta) {
  productQty = Math.max(1, productQty + delta);
  const qtyEl = document.getElementById('pdQty');
  if (qtyEl) qtyEl.value = productQty;
}

// ========================
// Shopping Cart
// ========================
function addToCart(productId) {
  if (!requireAuth()) return;

  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += productQty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: productQty
    });
  }

  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartCount();
  renderCart();
}

function updateCartItemQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartCount();
  renderCart();
}

function renderCart() {
  const itemsContainer = document.getElementById('cartItems');
  const summaryContainer = document.getElementById('cartSummary');

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-bag-shopping"></i>
        <p>Your cart is empty</p>
        <button class="btn btn-primary" onclick="navigateTo('shop')">
          <i class="fas fa-arrow-left"></i> Continue Shopping
        </button>
      </div>
    `;
    summaryContainer.innerHTML = '';
    return;
  }

  itemsContainer.innerHTML = cart.map(item => {
    const imgContent = item.image
      ? `<img src="${item.image}" alt="${item.name}">`
      : `<i class="fas fa-shirt"></i>`;
    return `
      <div class="cart-item">
        <div class="cart-item-img">${imgContent}</div>
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p class="price">$${item.price.toFixed(2)}</p>
          <div class="cart-item-actions">
            <div class="qty-selector">
              <button type="button" class="qty-btn" onclick="updateCartItemQty(${item.id}, -1)">-</button>
              <input type="text" class="qty-value" value="${item.qty}" readonly>
              <button type="button" class="qty-btn" onclick="updateCartItemQty(${item.id}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
              <i class="fas fa-trash"></i> Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  summaryContainer.innerHTML = `
    <h3>Order Summary</h3>
    <div class="cart-summary-row">
      <span>Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} items)</span>
      <span>$${subtotal.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>$${total.toFixed(2)}</span>
    </div>
    <button class="btn btn-primary btn-full" onclick="navigateTo('checkout'); renderCheckoutSummary()">
      Proceed to Checkout <i class="fas fa-arrow-right"></i>
    </button>
    <button class="btn btn-secondary btn-full" onclick="navigateTo('shop')" style="margin-top: 0.5rem;">
      Continue Shopping
    </button>
  `;
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  }
}

function saveCart() {
  localStorage.setItem('cb_cart', JSON.stringify(cart));
}

// ========================
// Checkout
// ========================
function renderCheckoutSummary() {
  const container = document.getElementById('checkoutSummary');
  if (!container) return;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  container.innerHTML = `
    <h3>Order Review</h3>
    ${cart.map(item => `
      <div class="checkout-item">
        <span>${item.name} x${item.qty}</span>
        <span>$${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `).join('')}
    <div class="cart-summary-row" style="margin-top: 1rem;">
      <span>Subtotal</span>
      <span>$${subtotal.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>$${total.toFixed(2)}</span>
    </div>
  `;

  // Pre-fill user info
  if (currentUser) {
    const nameEl = document.getElementById('checkName');
    const emailEl = document.getElementById('checkEmail');
    const phoneEl = document.getElementById('checkPhone');
    const addrEl = document.getElementById('checkAddress');
    if (nameEl) nameEl.value = currentUser.name || '';
    if (emailEl) emailEl.value = currentUser.email || '';
    if (phoneEl) phoneEl.value = currentUser.phone || '';
    if (addrEl) addrEl.value = currentUser.address || '';
  }
}

function handleCheckout(e) {
  e.preventDefault();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = {
    id: 'ORD-' + Date.now().toString(36).toUpperCase(),
    items: [...cart],
    total: total,
    date: new Date().toISOString(),
    status: 'completed',
    name: document.getElementById('checkName').value,
    email: document.getElementById('checkEmail').value
  };

  orders.push(order);
  localStorage.setItem('cb_orders', JSON.stringify(orders));

  // Clear cart
  cart = [];
  saveCart();
  updateCartCount();

  showToast('Order placed successfully!');
  navigateTo('home');
}

function formatCard(input) {
  let value = input.value.replace(/\D/g, '');
  value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
  input.value = value;
}

function formatExpiry(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length >= 2) {
    value = value.substring(0, 2) + '/' + value.substring(2);
  }
  input.value = value;
}

// ========================
// Buy & Donate
// ========================
function openBuyDonate(productId) {
  if (!requireAuth()) return;

  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  donateProductId = productId;

  const preview = document.getElementById('donateProductPreview');
  const imgContent = product.image
    ? `<img src="${product.image}" alt="${product.name}">`
    : `<i class="fas fa-shirt"></i>`;

  preview.innerHTML = `
    <div class="dpp-img">${imgContent}</div>
    <div class="dpp-info">
      <h3>${product.name}</h3>
      <p class="price">$${product.price.toFixed(2)}</p>
    </div>
  `;

  openModal('donateModal');
}

function confirmBuyAndDonate(e) {
  e.preventDefault();

  const product = PRODUCTS.find(p => p.id === donateProductId);
  if (!product) return;

  const charity = document.getElementById('donateCharity').value;
  const qty = parseInt(document.getElementById('donateQty').value) || 1;
  const message = document.getElementById('donateMessage').value;

  const donation = {
    id: 'DON-' + Date.now().toString(36).toUpperCase(),
    productId: product.id,
    productName: product.name,
    productImage: product.image,
    price: product.price,
    qty: qty,
    charity: charity,
    message: message,
    date: new Date().toISOString(),
    status: 'donated',
    donor: currentUser ? currentUser.name : 'Anonymous'
  };

  donations.push(donation);
  localStorage.setItem('cb_donations', JSON.stringify(donations));

  closeModal('donateModal');
  updateImpactStats();
  renderDonatedItems();
  showToast(`Donated ${qty} x ${product.name} to ${charity}!`);

  // Reset form
  document.getElementById('donateCharity').value = '';
  document.getElementById('donateQty').value = '1';
  document.getElementById('donateMessage').value = '';
}

// ========================
// Donate Clothes Form
// ========================
function handleDonateClothes(e) {
  e.preventDefault();

  if (!requireAuth()) return;

  const clothesDonation = {
    id: 'CD-' + Date.now().toString(36).toUpperCase(),
    type: document.getElementById('clothingType').value,
    size: document.getElementById('clothingSize').value,
    condition: document.getElementById('clothingCondition').value,
    description: document.getElementById('clothingDesc').value,
    date: new Date().toISOString(),
    donor: currentUser ? currentUser.name : 'Anonymous',
    status: 'pending'
  };

  clothesDonations.push(clothesDonation);
  localStorage.setItem('cb_clothes_donations', JSON.stringify(clothesDonations));

  updateImpactStats();
  showToast('Thank you for your donation! We will review it shortly.');

  // Reset form
  e.target.reset();
}

function handleFileSelect(input) {
  const file = input.files[0];
  if (file) {
    const upload = document.getElementById('fileUpload');
    upload.innerHTML = `
      <i class="fas fa-check-circle" style="color: var(--success)"></i>
      <p>${file.name}</p>
      <span>Click to change</span>
    `;
  }
}

// ========================
// Contact Form
// ========================
function handleContact(e) {
  e.preventDefault();
  showToast('Message sent! We will get back to you soon.');
  e.target.reset();
}

// ========================
// Donated Items Display
// ========================
function renderDonatedItems() {
  const container = document.getElementById('donatedItems');
  if (!container) return;

  if (donations.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-hand-holding-heart"></i>
        <p>No donations yet. Be the first to make a difference!</p>
      </div>
    `;
    return;
  }

  const recent = donations.slice(-8).reverse();
  container.innerHTML = recent.map(d => {
    const imgContent = d.productImage
      ? `<img src="${d.productImage}" alt="${d.productName}">`
      : `<i class="fas fa-gift"></i>`;
    return `
      <div class="donated-card">
        <div class="donated-card-img">${imgContent}</div>
        <div class="donated-card-info">
          <h4>${d.productName}</h4>
          <p>Donated by ${d.donor}</p>
          <span class="charity-tag">${d.charity}</span>
        </div>
      </div>
    `;
  }).join('');
}

// ========================
// Impact Stats
// ========================
function updateImpactStats() {
  const totalDonated = donations.reduce((sum, d) => sum + d.qty, 0) + clothesDonations.length;
  const beneficiaries = totalDonated * 2;
  const recycled = Math.round(totalDonated * 0.5);

  animateCounter('statDonated', totalDonated);
  animateCounter('statBeneficiaries', beneficiaries);
  animateCounter('statRecycled', recycled);
}

function animateCounter(id, target) {
  const el = document.getElementById(id);
  if (!el) return;

  let current = 0;
  const step = Math.max(1, Math.floor(target / 30));
  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    el.textContent = current.toLocaleString();
  }, 30);
}

// ========================
// Authentication
// ========================
function requireAuth() {
  if (!currentUser) {
    openModal('authModal');
    return false;
  }
  return true;
}

function handleProfileClick() {
  if (currentUser) {
    navigateTo('profile');
  } else {
    openModal('authModal');
  }
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.add('hidden'));

  if (tab === 'login') {
    document.querySelectorAll('.auth-tab')[0].classList.add('active');
    document.getElementById('loginForm').classList.remove('hidden');
  } else {
    document.querySelectorAll('.auth-tab')[1].classList.add('active');
    document.getElementById('registerForm').classList.remove('hidden');
  }
}

function selectRole(role) {
  selectedRole = role;
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  event.currentTarget.classList.add('active');

  // Toggle role-specific fields
  document.getElementById('individualFields').classList.toggle('hidden', role !== 'individual');
  document.getElementById('donorFields').classList.toggle('hidden', role !== 'donor');
  document.getElementById('charityFields').classList.toggle('hidden', role !== 'charity');

  // Update name label
  const label = document.getElementById('regNameLabel');
  if (role === 'charity') {
    label.textContent = '(Contact Person)';
  } else {
    label.textContent = '';
  }
}

function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  // Check stored users
  const users = JSON.parse(localStorage.getItem('cb_users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    currentUser = user;
    localStorage.setItem('cb_user', JSON.stringify(currentUser));
    closeModal('authModal');
    updateProfileBtn();
    showToast(`Welcome back, ${user.name}!`);
  } else {
    showToast('Invalid email or password. Please try again.');
  }
}

function handleRegister(e) {
  e.preventDefault();

  const user = {
    id: 'USER-' + Date.now().toString(36).toUpperCase(),
    name: document.getElementById('regName').value,
    email: document.getElementById('regEmail').value,
    password: document.getElementById('regPassword').value,
    phone: document.getElementById('regPhone').value,
    role: selectedRole,
    joinDate: new Date().toISOString()
  };

  // Add role-specific data
  if (selectedRole === 'individual') {
    user.address = document.getElementById('regAddress').value;
  } else if (selectedRole === 'donor') {
    user.donationType = document.getElementById('regDonationType').value;
  } else if (selectedRole === 'charity') {
    user.orgName = document.getElementById('regOrgName').value;
    user.orgNumber = document.getElementById('regOrgNumber').value;
    user.orgDesc = document.getElementById('regOrgDesc').value;
  }

  // Store user
  const users = JSON.parse(localStorage.getItem('cb_users')) || [];
  if (users.find(u => u.email === user.email)) {
    showToast('An account with this email already exists.');
    return;
  }
  users.push(user);
  localStorage.setItem('cb_users', JSON.stringify(users));

  currentUser = user;
  localStorage.setItem('cb_user', JSON.stringify(currentUser));

  closeModal('authModal');
  updateProfileBtn();
  showToast(`Welcome to ClotheBridge, ${user.name}!`);
}

function logout() {
  currentUser = null;
  localStorage.removeItem('cb_user');
  updateProfileBtn();
  navigateTo('home');
  showToast('You have been logged out.');
}

function updateProfileBtn() {
  const btn = document.getElementById('profileBtn');
  if (currentUser) {
    btn.innerHTML = `<span style="font-weight:700;font-size:0.85rem;">${currentUser.name.charAt(0).toUpperCase()}</span>`;
    btn.style.background = 'var(--primary)';
    btn.style.color = '#fff';
  } else {
    btn.innerHTML = '<i class="fas fa-user"></i>';
    btn.style.background = '';
    btn.style.color = '';
  }
}

// ========================
// Profile Page
// ========================
function renderProfile() {
  if (!currentUser) return;

  renderProfileHeader();
  renderOverview();
  renderOrders();
  renderDonationsTab();
  renderSettings();
}

function renderProfileHeader() {
  const container = document.getElementById('profileHeader');
  const roleEmoji = { individual: 'fas fa-user', donor: 'fas fa-hand-holding-heart', charity: 'fas fa-building-ngo' };
  const roleLabel = { individual: 'Individual', donor: 'Donor', charity: 'Charity Organization' };

  const userOrders = orders.length;
  const userDonations = donations.length + clothesDonations.length;
  const livesImpacted = donations.reduce((s, d) => s + d.qty, 0) * 2 + clothesDonations.length * 2;

  container.innerHTML = `
    <div class="ph-card">
      <div class="ph-avatar">
        <i class="${roleEmoji[currentUser.role] || 'fas fa-user'}"></i>
      </div>
      <div class="ph-info">
        <h1>${currentUser.name}</h1>
        <p><i class="${roleEmoji[currentUser.role] || 'fas fa-user'}"></i> ${roleLabel[currentUser.role] || 'Member'} &bull; Member since ${new Date(currentUser.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        <div class="ph-stats">
          <div class="ph-stat">
            <strong>${userOrders}</strong>
            <span>Orders</span>
          </div>
          <div class="ph-stat">
            <strong>${userDonations}</strong>
            <span>Donations</span>
          </div>
          <div class="ph-stat">
            <strong>${livesImpacted}</strong>
            <span>Lives Impacted</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function switchProfileTab(tab) {
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.profile-panel').forEach(p => p.classList.remove('active'));

  event.currentTarget.classList.add('active');
  document.getElementById(tab + 'Panel').classList.add('active');
}

function renderOverview() {
  const panel = document.getElementById('overviewPanel');
  const userOrders = orders.length;
  const userDonations = donations.length + clothesDonations.length;
  const totalSpent = orders.reduce((s, o) => s + o.total, 0);

  panel.innerHTML = `
    <div class="overview-stats">
      <div class="ov-stat-card">
        <i class="fas fa-bag-shopping"></i>
        <h3>${userOrders}</h3>
        <p>Total Orders</p>
      </div>
      <div class="ov-stat-card">
        <i class="fas fa-hand-holding-heart"></i>
        <h3>${userDonations}</h3>
        <p>Total Donations</p>
      </div>
      <div class="ov-stat-card">
        <i class="fas fa-dollar-sign"></i>
        <h3>$${totalSpent.toFixed(2)}</h3>
        <p>Total Spent</p>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;">
      <div>
        <h3 style="margin-bottom:1rem;">Recent Orders</h3>
        ${orders.length === 0
          ? '<p style="color:var(--text-light)">No orders yet. <a href="#" onclick="navigateTo(\'shop\')" style="color:var(--primary)">Start shopping!</a></p>'
          : orders.slice(-3).reverse().map(o => `
            <div style="padding:0.75rem;background:var(--bg-alt);border-radius:var(--radius-sm);margin-bottom:0.5rem;">
              <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
                <strong>${o.id}</strong>
                <span class="status-badge completed">Completed</span>
              </div>
              <p style="color:var(--text-light);font-size:0.85rem;">${new Date(o.date).toLocaleDateString()} &bull; $${o.total.toFixed(2)}</p>
            </div>
          `).join('')}
      </div>
      <div>
        <h3 style="margin-bottom:1rem;">Recent Donations</h3>
        ${donations.length === 0 && clothesDonations.length === 0
          ? '<p style="color:var(--text-light)">No donations yet. <a href="#" onclick="navigateTo(\'donate\')" style="color:var(--primary)">Start donating!</a></p>'
          : donations.slice(-3).reverse().map(d => `
            <div style="padding:0.75rem;background:var(--bg-alt);border-radius:var(--radius-sm);margin-bottom:0.5rem;">
              <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
                <strong>${d.productName}</strong>
                <span class="status-badge donated">Donated</span>
              </div>
              <p style="color:var(--text-light);font-size:0.85rem;">${new Date(d.date).toLocaleDateString()} &bull; ${d.charity}</p>
            </div>
          `).join('')}
      </div>
    </div>
  `;
}

function renderOrders() {
  const panel = document.getElementById('ordersPanel');

  if (orders.length === 0) {
    panel.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-bag-shopping"></i>
        <p>No orders yet</p>
        <button class="btn btn-primary" onclick="navigateTo('shop')">Start Shopping</button>
      </div>
    `;
    return;
  }

  panel.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Items</th>
          <th>Total</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${orders.reverse().map(o => `
          <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.items.map(i => i.name).join(', ')}</td>
            <td>$${o.total.toFixed(2)}</td>
            <td>${new Date(o.date).toLocaleDateString()}</td>
            <td><span class="status-badge completed">Completed</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  // Re-reverse to not mutate
  orders.reverse();
}

function renderDonationsTab() {
  const panel = document.getElementById('donationsPanel');
  const allDonations = [
    ...donations.map(d => ({ ...d, type: 'buy-donate' })),
    ...clothesDonations.map(d => ({
      ...d,
      productName: d.type + ' (' + d.size + ')',
      charity: 'ClotheBridge',
      qty: 1,
      type: 'clothes'
    }))
  ];

  if (allDonations.length === 0) {
    panel.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-hand-holding-heart"></i>
        <p>No donations yet</p>
        <button class="btn btn-primary" onclick="navigateTo('donate')">Start Donating</button>
      </div>
    `;
    return;
  }

  panel.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Item</th>
          <th>Charity</th>
          <th>Qty</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${allDonations.reverse().map(d => `
          <tr>
            <td><strong>${d.id}</strong></td>
            <td>${d.productName || d.type}</td>
            <td>${d.charity}</td>
            <td>${d.qty}</td>
            <td>${new Date(d.date).toLocaleDateString()}</td>
            <td><span class="status-badge ${d.status}">${d.status === 'donated' ? 'Donated' : 'Pending'}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function renderSettings() {
  const panel = document.getElementById('settingsPanel');

  panel.innerHTML = `
    <div class="settings-form">
      <h3><i class="fas fa-user-pen"></i> Edit Profile</h3>
      <div class="form-group">
        <label>Full Name</label>
        <input type="text" id="settingsName" value="${currentUser.name}">
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" id="settingsEmail" value="${currentUser.email}">
      </div>
      <div class="form-group">
        <label>Phone</label>
        <input type="tel" id="settingsPhone" value="${currentUser.phone || ''}">
      </div>
      <div class="form-group">
        <label>Address</label>
        <input type="text" id="settingsAddress" value="${currentUser.address || ''}">
      </div>
      <button class="btn btn-primary" onclick="saveSettings()">
        <i class="fas fa-save"></i> Save Changes
      </button>

      <div class="settings-section">
        <h4>Notifications</h4>
        <p>Manage your notification preferences</p>
        <div class="toggle-row">
          <span>Email notifications</span>
          <div class="toggle-switch active" onclick="this.classList.toggle('active')"></div>
        </div>
        <div class="toggle-row">
          <span>Promotion updates</span>
          <div class="toggle-switch" onclick="this.classList.toggle('active')"></div>
        </div>
        <div class="toggle-row">
          <span>Impact reports</span>
          <div class="toggle-switch active" onclick="this.classList.toggle('active')"></div>
        </div>
      </div>

      <div class="settings-section">
        <h4>Privacy & Security</h4>
        <p>Manage your account security</p>
        <button class="btn btn-secondary btn-sm" style="margin-bottom:0.5rem;">Change Password</button>
      </div>

      <div class="settings-section">
        <h4 style="color: var(--danger);">Danger Zone</h4>
        <p>Irreversible actions</p>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="logout()">
            <i class="fas fa-sign-out-alt"></i> Sign Out
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteAccount()">
            <i class="fas fa-trash"></i> Delete Account
          </button>
        </div>
      </div>
    </div>
  `;
}

function saveSettings() {
  currentUser.name = document.getElementById('settingsName').value;
  currentUser.email = document.getElementById('settingsEmail').value;
  currentUser.phone = document.getElementById('settingsPhone').value;
  currentUser.address = document.getElementById('settingsAddress').value;

  localStorage.setItem('cb_user', JSON.stringify(currentUser));

  // Update in users list too
  const users = JSON.parse(localStorage.getItem('cb_users')) || [];
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) {
    users[idx] = currentUser;
    localStorage.setItem('cb_users', JSON.stringify(users));
  }

  updateProfileBtn();
  renderProfileHeader();
  showToast('Profile updated successfully!');
}

function deleteAccount() {
  if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
    const users = JSON.parse(localStorage.getItem('cb_users')) || [];
    const filtered = users.filter(u => u.id !== currentUser.id);
    localStorage.setItem('cb_users', JSON.stringify(filtered));
    logout();
    showToast('Account deleted.');
  }
}

// ========================
// Search
// ========================
function handleSearch(e) {
  if (e.key === 'Enter') {
    const query = e.target.value.toLowerCase().trim();
    if (!query) return;

    navigateTo('shop');

    const container = document.getElementById('shopProducts');
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );

    container.innerHTML = results.length
      ? results.map(p => createProductCard(p)).join('')
      : '<div class="empty-state"><i class="fas fa-search"></i><p>No products found for "' + query + '"</p></div>';

    // Clear filter buttons
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  }
}

// ========================
// Theme Toggle
// ========================
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('cb_theme', next);

  const icon = document.getElementById('themeIcon');
  icon.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function applyTheme() {
  const saved = localStorage.getItem('cb_theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    const icon = document.getElementById('themeIcon');
    icon.className = saved === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// ========================
// Language Toggle (stub)
// ========================
function toggleLang() {
  const label = document.getElementById('langLabel');
  label.textContent = label.textContent === 'EN' ? 'AR' : 'EN';
  showToast('Language toggle is a demo feature.');
}

// ========================
// Mobile Menu
// ========================
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

// ========================
// Modal Helpers
// ========================
function openModal(id) {
  document.getElementById(id).classList.add('show');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

// Close modals on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('show');
  }
});

// ========================
// Toast Notifications
// ========================
function showToast(message) {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toastMessage');
  msg.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}
