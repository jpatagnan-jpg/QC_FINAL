const productStorageKey = 'quickcart-products-v1';
const usersStorageKey = 'quickcart-users-v1';
const sessionStorageKey = 'quickcart-session-v1';
const ordersStorageKey = 'quickcart-orders-v1';
const catalogUpgradeStorageKey = 'quickcart-catalog-upgrade-30-v1';
const catalogCompletionStorageKey = 'quickcart-catalog-upgrade-31-v1';
const catalogPriceUpgradeStorageKey = 'quickcart-product-prices-php-v1';
const categories = ['Electronics', 'Fashion', 'Home & Living', 'Gadgets', 'Groceries', 'Beauty', 'Sports', 'Automotive'];

const demoUsers = [
  { name: 'Casey Customer', email: 'customer@quickcart.com', password: 'Cust@1234', role: 'customer', vouchers: [] },
  { name: 'Sam Staff', email: 'staff@quickcart.com', password: 'Staff@123', role: 'staff', vouchers: [] },
  { name: 'Alex Admin', email: 'admin@quickcart.com', password: 'Admin@123', role: 'admin', vouchers: [] }
];

const defaultProducts = [
  { id: 'earbuds-pro', title: 'SoundPop Pro wireless earbuds with noise cancelling', category: 'Electronics', price: 1499, originalPrice: 2499, rating: 4.9, sold: 1280, city: 'Quezon City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 82 },
  { id: 'canvas-tote', title: 'Everyday canvas tote bag — roomy, sturdy & cute', category: 'Fashion', price: 349, originalPrice: 499, rating: 4.8, sold: 934, city: 'Makati City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 67 },
  { id: 'ceramic-mug', title: 'Cloud Nine handmade ceramic coffee mug', category: 'Home & Living', price: 249, originalPrice: 399, rating: 4.9, sold: 612, city: 'Cebu City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'smart-watch', title: 'Pulse Lite smart watch with wellness tracking', category: 'Gadgets', price: 1299, originalPrice: 1999, rating: 4.7, sold: 2100, city: 'Pasig City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 91 },
  { id: 'honey-jar', title: 'Wildflower raw honey — locally harvested, 350g', category: 'Groceries', price: 299, originalPrice: 379, rating: 4.9, sold: 408, city: 'Davao City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'glow-serum', title: 'Dew Drop vitamin C glow serum, 30ml', category: 'Beauty', price: 499, originalPrice: 699, rating: 4.8, sold: 1760, city: 'Makati City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 74 },
  { id: 'yoga-mat', title: 'Move Easy non-slip yoga mat with carry strap', category: 'Sports', price: 799, originalPrice: 1099, rating: 4.7, sold: 545, city: 'Taguig City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'car-charger', title: 'Dual-port fast car charger with braided cable', category: 'Automotive', price: 349, originalPrice: 499, rating: 4.8, sold: 807, city: 'Quezon City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'desk-lamp', title: 'Little Sun rechargeable touch desk lamp', category: 'Home & Living', price: 699, originalPrice: 999, rating: 4.9, sold: 382, city: 'Caloocan City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 58 },
  { id: 'water-bottle', title: 'Sip Happy insulated stainless water bottle, 600ml', category: 'Sports', price: 499, originalPrice: 699, rating: 4.8, sold: 1422, city: 'Pasig City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'knit-cardigan', title: 'Sunday Soft oversized knit cardigan', category: 'Fashion', price: 899, originalPrice: 1299, rating: 4.7, sold: 293, city: 'Makati City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'phone-stand', title: 'Foldable aluminum phone and tablet stand', category: 'Gadgets', price: 199, originalPrice: 349, rating: 4.8, sold: 2360, city: 'Quezon City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 88 },
  { id: 'face-cleanser', title: 'Kind Skin gentle daily face cleanser, 150ml', category: 'Beauty', price: 299, originalPrice: 449, rating: 4.9, sold: 1160, city: 'Cebu City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'wireless-mouse', title: 'Click Quiet wireless mouse with smooth scroll', category: 'Electronics', price: 449, originalPrice: 699, rating: 4.6, sold: 687, city: 'Taguig City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'snack-box', title: 'Crunch Club mixed roasted nuts snack box, 12 packs', category: 'Groceries', price: 549, originalPrice: 699, rating: 4.8, sold: 321, city: 'Davao City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'car-organizer', title: 'Neat Ride backseat car organizer with tablet pocket', category: 'Automotive', price: 599, originalPrice: 899, rating: 4.7, sold: 219, city: 'Pasig City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'mini-speaker', title: 'Pocket Beat mini Bluetooth speaker, splash resistant', category: 'Electronics', price: 899, originalPrice: 1299, rating: 4.8, sold: 760, city: 'Makati City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'storage-basket', title: 'Soft woven storage basket for a tidy little home', category: 'Home & Living', price: 449, originalPrice: 649, rating: 4.9, sold: 477, city: 'Cebu City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1593085260707-5377ba37f868?auto=format&fit=crop&w=640&q=80', flash: false }
];

const catalogUpgradeProducts = [
  { id: 'cozy-fleece-hoodie', title: 'Cozy Cloud relaxed fleece hoodie', category: 'Fashion', price: 899, originalPrice: 1299, rating: 4.8, sold: 584, city: 'Makati City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 61 },
  { id: 'daytrip-backpack', title: 'Daytrip lightweight everyday backpack', category: 'Fashion', price: 999, originalPrice: 1499, rating: 4.7, sold: 436, city: 'Quezon City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'snap-mini-camera', title: 'Snap Mini instant print camera', category: 'Gadgets', price: 3299, originalPrice: 4499, rating: 4.9, sold: 318, city: 'Pasig City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 53 },
  { id: 'laptop-sleeve', title: 'SoftGuard padded laptop sleeve', category: 'Gadgets', price: 499, originalPrice: 799, rating: 4.8, sold: 529, city: 'Taguig City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'matcha-green-tea', title: 'Matcha Moment premium green tea, 20 sachets', category: 'Groceries', price: 299, originalPrice: 399, rating: 4.9, sold: 693, city: 'Davao City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 46 },
  { id: 'harvest-granola', title: 'Harvest bowl fruit and oat granola mix', category: 'Groceries', price: 349, originalPrice: 499, rating: 4.8, sold: 372, city: 'Cebu City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'silk-touch-lip-care', title: 'Silk Touch nourishing lip care set', category: 'Beauty', price: 199, originalPrice: 299, rating: 4.8, sold: 812, city: 'Makati City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'calm-skin-moisturizer', title: 'Calm Skin daily face moisturizer, 50ml', category: 'Beauty', price: 449, originalPrice: 649, rating: 4.9, sold: 946, city: 'Quezon City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 69 },
  { id: 'swift-run-sneakers', title: 'Swift Run cushioned training sneakers', category: 'Sports', price: 1799, originalPrice: 2499, rating: 4.8, sold: 718, city: 'Pasig City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 77 },
  { id: 'home-strength-dumbbells', title: 'Home Strength neoprene dumbbell pair', category: 'Sports', price: 699, originalPrice: 999, rating: 4.7, sold: 289, city: 'Taguig City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'citydrive-car-care', title: 'CityDrive all-weather car care kit', category: 'Automotive', price: 999, originalPrice: 1499, rating: 4.8, sold: 241, city: 'Quezon City', badge: 'Mall', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=640&q=80', flash: false },
  { id: 'road-ready-tire-kit', title: 'Road Ready compact tire inflator kit', category: 'Automotive', price: 1799, originalPrice: 2499, rating: 4.7, sold: 197, city: 'Makati City', badge: 'Preferred', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=640&q=80', flash: true, flashSold: 38 }
];

const catalogCompletionProduct = {
  id: 'keyclick-wireless-keyboard',
  title: 'KeyClick slim wireless keyboard with quiet keys',
  category: 'Electronics',
  price: 999,
  originalPrice: 1499,
  rating: 4.8,
  sold: 431,
  city: 'Quezon City',
  badge: 'Mall',
  image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=640&q=80',
  flash: true,
  flashSold: 57
};

defaultProducts.push(...catalogUpgradeProducts, catalogCompletionProduct);

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch (error) {
    console.warn(`QUICKCART could not read ${key}.`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`QUICKCART could not save ${key}.`, error);
    showToast('Your browser could not save this change on this device.');
    return false;
  }
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function safeImageURL(value, title) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch (error) {
    if (value) console.warn('QUICKCART ignored an invalid product image URL.', error);
  }
  return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=640&q=80';
}

function isValidImageURL(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch (error) {
    return false;
  }
}

function loadProducts() {
  const saved = readStorage(productStorageKey, null);
  if (!Array.isArray(saved)) return defaultProducts.map((product) => ({ ...product, stock: 50 }));
  let loadedProducts = saved.filter((product) => {
    return product && /^[a-z0-9-]+$/.test(product.id) && typeof product.title === 'string' &&
      categories.includes(product.category) && Number.isFinite(product.price) && product.price > 0 &&
      Number.isFinite(product.originalPrice) && product.originalPrice > 0 &&
      Number.isInteger(product.stock) && product.stock >= 0;
  });
  try {
    if (localStorage.getItem(catalogUpgradeStorageKey) !== 'done') {
      const savedIds = new Set(loadedProducts.map((product) => product.id));
      const additions = catalogUpgradeProducts
        .filter((product) => !savedIds.has(product.id))
        .map((product) => ({ ...product, stock: 50 }));
      loadedProducts = [...loadedProducts, ...additions];
      localStorage.setItem(productStorageKey, JSON.stringify(loadedProducts));
      localStorage.setItem(catalogUpgradeStorageKey, 'done');
    }
    if (localStorage.getItem(catalogCompletionStorageKey) !== 'done') {
      if (!loadedProducts.some((product) => product.id === catalogCompletionProduct.id)) {
        loadedProducts = [...loadedProducts, { ...catalogCompletionProduct, stock: 50 }];
        localStorage.setItem(productStorageKey, JSON.stringify(loadedProducts));
      }
      localStorage.setItem(catalogCompletionStorageKey, 'done');
    }
    if (localStorage.getItem(catalogPriceUpgradeStorageKey) !== 'done') {
      const currentPrices = new Map(defaultProducts.map((product) => [
        product.id,
        { price: product.price, originalPrice: product.originalPrice }
      ]));
      let pricesChanged = false;
      loadedProducts = loadedProducts.map((product) => {
        const prices = currentPrices.get(product.id);
        if (!prices) return product;
        if (product.price !== prices.price || product.originalPrice !== prices.originalPrice) {
          pricesChanged = true;
        }
        return { ...product, ...prices };
      });
      if (pricesChanged) localStorage.setItem(productStorageKey, JSON.stringify(loadedProducts));
      localStorage.setItem(catalogPriceUpgradeStorageKey, 'done');
    }
  } catch (error) {
    console.warn('QUICKCART could not upgrade the saved catalog.', error);
  }
  return loadedProducts.map((product) => {
    const seedProduct = defaultProducts.find((entry) => entry.id === product.id);
    const categoryPhoto = seedProduct || defaultProducts.find((entry) => entry.category === product.category);
    const storedImage = typeof product.image === 'string' ? product.image : '';
    const image = !isValidImageURL(storedImage) || storedImage.includes('placehold.co') ? categoryPhoto?.image || '' : storedImage;
    return {
    ...product,
    title: product.title.slice(0, 100),
    image: safeImageURL(image, product.title),
    badge: product.badge === 'Mall' ? 'Mall' : 'Preferred',
    rating: Number.isFinite(product.rating) ? product.rating : 4.8,
    sold: Number.isFinite(product.sold) ? product.sold : 0,
    city: typeof product.city === 'string' ? product.city.slice(0, 40) : 'Manila',
    stock: Math.max(0, product.stock),
    flash: Boolean(product.flash),
    flashSold: Math.max(0, Math.min(100, Number(product.flashSold) || 0))
  };
  });
}

function loadUsers() {
  const saved = readStorage(usersStorageKey, null);
  const storedUsers = Array.isArray(saved) ? saved.filter((user) => {
    return user && typeof user.name === 'string' && typeof user.email === 'string' &&
      typeof user.password === 'string' && ['customer', 'staff', 'admin'].includes(user.role);
  }) : [];
  demoUsers.forEach((demoUser) => {
    if (!storedUsers.some((user) => user.email.toLowerCase() === demoUser.email)) storedUsers.push({ ...demoUser });
  });
  return storedUsers.map((user) => ({
    ...user,
    email: user.email.toLowerCase(),
    vouchers: Array.isArray(user.vouchers) ? user.vouchers.filter((code) => code === 'QUICK10') : []
  }));
}

function loadOrders() {
  const saved = readStorage(ordersStorageKey, []);
  if (!Array.isArray(saved)) return [];
  return saved.filter((order) => {
    return order && typeof order.id === 'string' &&
      typeof order.email === 'string' && typeof order.customerName === 'string' &&
      ['Pending', 'Packed', 'Shipped', 'Delivered'].includes(order.status) &&
      Array.isArray(order.items) && Number.isFinite(order.total) && order.total >= 0;
  }).map((order) => ({
    ...order,
    items: order.items.filter((item) => item && typeof item.title === 'string' &&
      Number.isInteger(item.quantity) && item.quantity > 0 && Number.isFinite(item.price) && item.price >= 0)
      .map((item) => {
        const title = item.title.slice(0, 100);
        const product = products.find((entry) => entry.id === item.id);
        const savedImage = typeof item.image === 'string' && !item.image.includes('placehold.co') ? item.image : '';
        return {
          ...item,
          title,
          image: safeImageURL(savedImage || product?.image || '', title)
        };
      }),
    paymentStatus: order.paymentStatus === 'unpaid' ? 'unpaid' : 'paid',
    rating: Number.isInteger(order.rating) && order.rating >= 1 && order.rating <= 5 ? order.rating : null,
    total: Math.round(order.total * 100) / 100,
    createdAt: Number.isNaN(new Date(order.createdAt).getTime()) ? new Date().toISOString() : order.createdAt
  }));
}

let products = loadProducts();
let users = loadUsers();
let orders = loadOrders();

let activeEmail = readStorage(sessionStorageKey, '');
let currentUser = users.find((user) => user.email === activeEmail) || null;
if (!currentUser && activeEmail) {
  activeEmail = '';
  writeStorage(sessionStorageKey, '');
}

let loginGateActive = !currentUser;
let selectedLoginRole = 'customer';
let selectedCategory = 'All';
let sortMode = 'featured';
let selectedPurchaseTab = 'all';
let dashboardOpen = false;
let editingProductId = '';
let cart = loadCartFor(currentUser);
let promoApplied = loadPromoFor(currentUser);
let toastTimeout;
let productDetailsReturnFocus = null;

const productGrid = document.querySelector('#product-grid');
const flashGrid = document.querySelector('#flash-products');
const searchInput = document.querySelector('#search-input');
const categoryList = document.querySelector('#category-list');
const productModal = document.querySelector('#product-modal');
const productBackdrop = document.querySelector('#product-backdrop');
const productDetailContent = document.querySelector('#product-detail-content');
const loginBackgroundVideo = document.querySelector('#login-background-video');
const loginVideoToggle = document.querySelector('#login-video-toggle');
const loginVideoClips = [
  'assets/login-clips/hobbycraft.mp4',
  'assets/login-clips/shopping-mall.mp4',
  'assets/login-clips/laptop-shopper.mp4',
  'assets/login-clips/storage-bins.mp4',
  'assets/login-clips/knuckle-roller.mp4',
  'assets/login-clips/shot-dispenser.mp4',
  'assets/login-clips/packing-order.mp4'
];
let loginVideoClipIndex = 0;
const emptyState = document.querySelector('#empty-state');
const activeFilter = document.querySelector('#active-filter');
const cartDrawer = document.querySelector('#cart-drawer');
const drawerBackdrop = document.querySelector('#drawer-backdrop');
const cartItemsElement = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const toast = document.querySelector('#toast');

function cartKey(user) {
  return `quickcart-cart-${user ? encodeURIComponent(user.email) : 'guest'}`;
}

function promoKey(user) {
  return `quickcart-promo-${user ? encodeURIComponent(user.email) : 'guest'}`;
}

function loadCartFor(user) {
  const saved = readStorage(cartKey(user), []);
  if (!Array.isArray(saved)) return [];
  return saved.filter((item) => item && products.some((product) => product.id === item.id) &&
    Number.isInteger(item.quantity) && item.quantity > 0)
    .map((item) => ({ id: item.id, quantity: Math.min(item.quantity, 99) }));
}

function loadPromoFor(user) {
  try {
    return localStorage.getItem(promoKey(user)) === 'QUICK10';
  } catch (error) {
    console.warn('QUICKCART could not read the saved voucher.', error);
    return false;
  }
}

function saveCart() {
  writeStorage(cartKey(currentUser), cart);
}

function saveUsers() {
  return writeStorage(usersStorageKey, users);
}

function saveOrders() {
  return writeStorage(ordersStorageKey, orders);
}

function saveProducts() {
  return writeStorage(productStorageKey, products);
}

function savePromo() {
  try {
    if (promoApplied) localStorage.setItem(promoKey(currentUser), 'QUICK10');
    else localStorage.removeItem(promoKey(currentUser));
  } catch (error) {
    console.warn('QUICKCART could not save the voucher.', error);
    showToast('Your browser could not save the voucher on this device.');
  }
}

function formatPrice(value) {
  return `₱${Number(value || 0).toFixed(2)}`;
}

function discountPercent(product) {
  return product.originalPrice > 0 ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
}

function formatSold(value) {
  return value >= 1000 ? `${(value / 1000).toFixed(1)}k` : String(value);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderProductCard(product) {
  const badgeClass = product.badge.toLowerCase();
  const actionLabel = currentUser?.role === 'customer'
    ? (product.stock > 0 ? 'Add to cart' : 'Out of stock')
    : currentUser ? 'Customer access only' : 'Sign in to add';
  const disabled = (currentUser && currentUser.role !== 'customer') || product.stock <= 0;
  return `
    <article class="product-card" data-product-id="${escapeHTML(product.id)}">
      <div class="product-image-wrap">
        <button class="product-image-action" type="button" data-product-details="${escapeHTML(product.id)}" aria-label="View details for ${escapeHTML(product.title)}">
          <img class="product-image" src="${escapeHTML(product.image)}" alt="" aria-hidden="true" loading="lazy" width="360" height="360">
        </button>
        <span class="product-badge ${badgeClass}">${escapeHTML(product.badge)}</span>
        <span class="product-discount"><strong>${discountPercent(product)}%</strong> OFF</span>
      </div>
      <div class="product-info">
        <h3 class="product-title"><button class="product-title-button" type="button" data-product-details="${escapeHTML(product.id)}">${escapeHTML(product.title)}</button></h3>
        <div class="product-price-row">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="product-old-price">${formatPrice(product.originalPrice)}</span>
        </div>
        <div class="product-meta">
          <span class="product-rating">★ <span>${Number(product.rating).toFixed(1)}</span></span>
          <span>${formatSold(product.sold)} sold</span>
          <span class="product-city">${escapeHTML(product.city)}</span>
        </div>
        <button class="add-cart-button" type="button" data-add-to-cart="${escapeHTML(product.id)}" ${disabled ? 'disabled' : ''}>${actionLabel}</button>
      </div>
    </article>`;
}

function openProductDetails(productId, trigger) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) {
    showToast('That item is no longer available.');
    return;
  }
  const actionLabel = currentUser?.role === 'customer'
    ? (product.stock > 0 ? 'Add to cart' : 'Out of stock')
    : currentUser ? 'Customer access only' : 'Sign in to add';
  const disabled = (currentUser && currentUser.role !== 'customer') || product.stock <= 0;
  productDetailsReturnFocus = trigger || null;
  productDetailContent.innerHTML = `
    <div class="product-detail-layout">
      <div class="product-detail-image-wrap">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.title)}" width="560" height="560">
        <span class="product-badge ${product.badge.toLowerCase()}">${escapeHTML(product.badge)}</span>
        <span class="product-discount"><strong>${discountPercent(product)}%</strong> OFF</span>
      </div>
      <div class="product-detail-copy">
        <span class="section-kicker">${escapeHTML(product.category)}</span>
        <h2 id="product-detail-title">${escapeHTML(product.title)}</h2>
        <div class="product-detail-price">
          <strong>${formatPrice(product.price)}</strong>
          <del>${formatPrice(product.originalPrice)}</del>
        </div>
        <div class="product-detail-rating">★ ${Number(product.rating).toFixed(1)} <span>· ${formatSold(product.sold)} sold · ${escapeHTML(product.city)}</span></div>
        <p class="product-detail-stock">${product.stock > 0 ? `${product.stock} in stock` : 'Currently out of stock'}</p>
        <button class="product-detail-cart" type="button" data-product-detail-cart="${escapeHTML(product.id)}" ${disabled ? 'disabled' : ''}>${actionLabel}</button>
        <p class="product-detail-note">Quality finds, ready to make your day a little better.</p>
      </div>
    </div>`;
  productModal.hidden = false;
  productBackdrop.hidden = false;
  document.body.classList.add('no-scroll');
  productModal.querySelector('[data-close-product]').focus();
}

function closeProductDetails() {
  productModal.hidden = true;
  productBackdrop.hidden = true;
  document.body.classList.remove('no-scroll');
  if (productDetailsReturnFocus && productDetailsReturnFocus.isConnected) productDetailsReturnFocus.focus();
  productDetailsReturnFocus = null;
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let matches = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const searchable = `${product.title} ${product.category} ${product.badge} ${product.city}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  if (sortMode === 'price-low') matches.sort((a, b) => a.price - b.price);
  if (sortMode === 'price-high') matches.sort((a, b) => b.price - a.price);
  if (sortMode === 'rating') matches.sort((a, b) => b.rating - a.rating);

  productGrid.innerHTML = matches.map(renderProductCard).join('');
  emptyState.hidden = matches.length > 0;
  const description = selectedCategory === 'All' ? 'all lovely finds' : selectedCategory;
  activeFilter.textContent = query
    ? `${matches.length} ${matches.length === 1 ? 'find' : 'finds'} for “${searchInput.value.trim()}”${selectedCategory === 'All' ? '' : ` in ${selectedCategory}`}`
    : `Showing ${description}`;
}

function renderFlashDeals() {
  const flashProducts = products.filter((product) => product.flash && product.stock > 0);
  flashGrid.innerHTML = flashProducts.map((product) => `
    <article class="flash-card" data-product-id="${escapeHTML(product.id)}">
      <div class="flash-image-wrap">
        <button class="flash-image-action" type="button" data-product-details="${escapeHTML(product.id)}" aria-label="View details for ${escapeHTML(product.title)}">
          <img src="${escapeHTML(product.image)}" alt="" aria-hidden="true" loading="lazy" width="160" height="160">
        </button>
        <span class="sale-ribbon">-${discountPercent(product)}%</span>
      </div>
      <div class="flash-info">
        <button class="flash-name" type="button" data-product-details="${escapeHTML(product.id)}">${escapeHTML(product.title)}</button>
        <strong class="flash-price">${formatPrice(product.price)}</strong>
        <div class="flash-progress" aria-label="${product.flashSold}% sold"><span style="width:${product.flashSold}%"></span></div>
        <span class="flash-sold">${Math.round(product.flashSold * 10)}+ sold</span>
      </div>
    </article>`).join('');
}

function cartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function cartSubtotal() {
  return cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const quantity = cartQuantity();
  const subtotal = cartSubtotal();
  const discount = promoApplied ? Math.round(subtotal * 10) / 100 : 0;
  const total = subtotal - discount;
  document.querySelector('#cart-count').textContent = quantity > 99 ? '99+' : String(quantity);
  document.querySelector('#drawer-item-count').textContent = `(${quantity})`;
  document.querySelector('#cart-subtotal').textContent = formatPrice(subtotal);
  document.querySelector('#cart-discount').textContent = `−${formatPrice(discount)}`;
  document.querySelector('#cart-total').textContent = formatPrice(total);
  document.querySelector('#discount-row').hidden = !promoApplied;
  const placeOrderButton = document.querySelector('#checkout-button');
  placeOrderButton.disabled = quantity === 0;
  placeOrderButton.innerHTML = 'Place order <span aria-hidden="true">→</span>';
  cartEmpty.classList.toggle('visible', quantity === 0);
  cartItemsElement.hidden = quantity === 0;
  cartItemsElement.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return '';
    return `
      <article class="cart-line">
        <img src="${escapeHTML(product.image)}" alt="" width="65" height="65">
        <div class="cart-line-info">
          <p class="cart-line-title">${escapeHTML(product.title)}</p>
          <strong class="cart-line-price">${formatPrice(product.price)}</strong>
          <div class="quantity-control" aria-label="Quantity for ${escapeHTML(product.title)}">
            <button type="button" data-quantity="-1" data-product-id="${escapeHTML(product.id)}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="1" data-product-id="${escapeHTML(product.id)}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-line-end">
          <strong class="cart-line-total">${formatPrice(product.price * item.quantity)}</strong>
          <button class="remove-item" type="button" data-remove-item="${escapeHTML(product.id)}">Remove</button>
        </div>
      </article>`;
  }).join('');

  const promoMessage = document.querySelector('#promo-message');
  if (promoApplied) {
    document.querySelector('#promo-input').value = 'QUICK10';
    promoMessage.textContent = 'Lovely! 10% off has been applied.';
    promoMessage.className = 'promo-message success';
  } else if (promoMessage.classList.contains('success')) {
    promoMessage.textContent = '';
    promoMessage.className = 'promo-message';
  }
}

function setCategory(category) {
  selectedCategory = category;
  let activeButton = null;
  categoryList.querySelectorAll('.category-chip').forEach((button) => {
    const active = button.dataset.category === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    if (active) activeButton = button;
  });
  if (activeButton) activeButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  renderProducts();
}

function renderAccountMenu() {
  const trigger = document.querySelector('#account-trigger');
  const menu = document.querySelector('#account-menu');
  const avatar = document.querySelector('#account-avatar');
  if (!currentUser) {
    document.querySelector('#account-name').textContent = 'Sign in';
    document.querySelector('#account-role').textContent = 'Welcome to QUICKCART';
    avatar.textContent = 'Q';
    menu.innerHTML = `
      <div class="account-menu-heading"><strong>Welcome to QUICKCART</strong><span>Sign in to shop and save.</span></div>
      <button type="button" data-account-action="login">Sign in</button>
      <button type="button" data-account-action="register">Create an account</button>`;
  } else {
    const displayRole = currentUser.role[0].toUpperCase() + currentUser.role.slice(1);
    document.querySelector('#account-name').textContent = currentUser.name;
    document.querySelector('#account-role').textContent = displayRole;
    avatar.textContent = currentUser.name.trim().charAt(0).toUpperCase() || 'Q';
    const portalText = currentUser.role === 'customer' ? 'My purchases' : `Open ${displayRole} portal`;
    const portalAction = currentUser.role === 'customer' ? 'orders' : 'dashboard';
    menu.innerHTML = `
      <div class="account-menu-heading">
        <strong>${escapeHTML(currentUser.name)}</strong>
        <span>${escapeHTML(currentUser.email)} · <b class="role-pill">${displayRole}</b></span>
      </div>
      <button type="button" data-account-action="${portalAction}">${portalText}</button>
      <button type="button" data-account-action="vouchers">My vouchers</button>
      <button type="button" class="menu-logout" data-account-action="logout">Sign out</button>`;
  }
  trigger.setAttribute('aria-expanded', String(!menu.hidden));
}

function renderPortalBanner() {
  const banner = document.querySelector('#portal-banner');
  const visible = Boolean(currentUser && ['staff', 'admin'].includes(currentUser.role));
  banner.hidden = !visible;
  if (!visible) return;
  const isAdmin = currentUser.role === 'admin';
  document.querySelector('#portal-banner-title').textContent = isAdmin ? 'Your Admin Dashboard is ready' : 'Your Staff Portal is ready';
  document.querySelector('#portal-banner-description').textContent = isAdmin
    ? 'Manage products, users, orders, and store performance.'
    : 'Update stock, manage flash deals, and pack customer orders.';
  document.querySelector('#portal-open').innerHTML = `${isAdmin ? 'Open admin dashboard' : 'Open staff portal'} <span aria-hidden="true">→</span>`;
}

function renderHeader() {
  renderAccountMenu();
  renderPortalBanner();
  document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
    button.disabled = Boolean(currentUser && currentUser.role !== 'customer');
  });
}

function statusClass(status) {
  return status.toLowerCase();
}

function renderOrderCards(orderList, staffView) {
  if (!orderList.length) return '<p class="admin-empty">No orders here yet.</p>';
  return orderList.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((order) => {
    const nextStatus = order.status === 'Pending' ? 'Packed' : order.status === 'Packed' ? 'Shipped' : '';
    const lineSummary = order.items.map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      const savedImage = typeof item.image === 'string' && !item.image.includes('placehold.co') ? item.image : '';
      const image = safeImageURL(savedImage || product?.image || '', item.title);
      return `
        <div class="order-line-item">
          <img src="${escapeHTML(image)}" alt="" aria-hidden="true" loading="lazy" width="52" height="52">
          <div class="order-line-copy">
            <strong>${escapeHTML(item.title)}</strong>
            <span>Qty ${item.quantity} · ${formatPrice(item.price)} each</span>
          </div>
          <b>${formatPrice(item.price * item.quantity)}</b>
        </div>`;
    }).join('');
    const customerLabel = staffView ? `<span>Customer: ${escapeHTML(order.customerName)} · ${escapeHTML(order.email)}</span>` : '';
    let action = '';
    if (staffView && nextStatus && order.paymentStatus === 'paid') {
      action = `<button class="small-action" type="button" data-order-next="${escapeHTML(order.id)}">Mark ${nextStatus.toLowerCase()}</button>`;
    } else if (!staffView && order.status === 'Pending' && order.paymentStatus === 'unpaid') {
      action = `<button class="small-action order-action" type="button" data-order-pay="${escapeHTML(order.id)}">Pay now</button>`;
    } else if (!staffView && order.status === 'Shipped') {
      action = `<button class="small-action order-action" type="button" data-order-received="${escapeHTML(order.id)}">Confirm received</button>`;
    } else if (!staffView && order.status === 'Delivered' && !order.rating) {
      action = `<div class="order-rating" role="group" aria-label="Rate this order">${[1, 2, 3, 4, 5].map((rating) =>
        `<button type="button" data-order-rate="${escapeHTML(order.id)}" data-rating="${rating}" aria-label="Rate ${rating} stars">★</button>`
      ).join('')}</div>`;
    } else if (!staffView && order.rating) {
      action = `<span class="rated-label">Rated ${order.rating} ★</span>`;
    }
    return `
      <article class="order-card">
        <div class="order-card-head">
          <strong>Order ${escapeHTML(order.id)}</strong>
          <span class="status-pill ${statusClass(order.status)}">${order.status === 'Pending' && order.paymentStatus === 'unpaid' && !staffView ? 'To pay' : escapeHTML(order.status)}</span>
        </div>
        <div class="order-card-lines">${lineSummary}</div>
        <div class="order-card-foot">${customerLabel}<strong>${formatPrice(order.total)}</strong><span>${new Date(order.createdAt).toLocaleDateString()}</span>${action}</div>
      </article>`;
  }).join('');
}

function renderCustomerDashboard() {
  const customerOrders = orders.filter((order) => order.email === currentUser.email);
  const purchaseTabs = [
    { id: 'all', label: 'All', matches: () => true },
    { id: 'to-pay', label: 'To pay', matches: (order) => order.status === 'Pending' && order.paymentStatus === 'unpaid' },
    { id: 'to-ship', label: 'To ship', matches: (order) => order.paymentStatus === 'paid' && ['Pending', 'Packed'].includes(order.status) },
    { id: 'to-receive', label: 'To receive', matches: (order) => order.status === 'Shipped' },
    { id: 'to-rate', label: 'To rate', matches: (order) => order.status === 'Delivered' && !order.rating }
  ];
  const visibleOrders = customerOrders.filter((order) => purchaseTabs.find((tab) => tab.id === selectedPurchaseTab).matches(order));
  const tabsMarkup = purchaseTabs.map((tab) => {
    const count = customerOrders.filter(tab.matches).length;
    return `<button class="purchase-tab${selectedPurchaseTab === tab.id ? ' active' : ''}" type="button" data-purchase-tab="${tab.id}" aria-pressed="${selectedPurchaseTab === tab.id}">
      ${tab.label}<span>${count}</span>
    </button>`;
  }).join('');
  return `
    <div class="dashboard-head">
      <div><span class="section-kicker">YOUR QUICKCART ACCOUNT</span><h2>My purchases</h2><p>Hi ${escapeHTML(currentUser.name)}, here's where your good finds are headed.</p></div>
      <button class="dashboard-close" type="button" data-close-dashboard aria-label="Close purchases">×</button>
    </div>
    <nav class="purchase-tabs" aria-label="Filter my purchases">${tabsMarkup}</nav>
    <div class="dashboard-section purchase-orders">${renderOrderCards(visibleOrders, false)}</div>
    <div class="dashboard-section"><h3>Vouchers</h3>${renderVoucherCard(currentUser)}</div>`;
}

function renderVoucherCard(user) {
  const claimed = user.vouchers.includes('QUICK10');
  return `
    <div class="voucher-claim-card">
      <div><strong>QUICK10 · 10% off</strong><span>Take 10% off your next QUICKCART order.</span></div>
      <button type="button" data-claim-voucher ${claimed ? 'disabled' : ''}>${claimed ? 'Claimed' : 'Claim voucher'}</button>
    </div>`;
}

function renderStaffDashboard() {
  const inventoryRows = products.length ? products.map((product) => `
    <tr data-inventory-row="${escapeHTML(product.id)}">
      <td class="table-product">${escapeHTML(product.title)}<span class="table-subtext">${escapeHTML(product.category)} · ${formatPrice(product.price)}</span></td>
      <td><input type="number" min="0" max="99999" value="${product.stock}" aria-label="Stock for ${escapeHTML(product.title)}"></td>
      <td><span class="status-pill ${product.flash ? 'packed' : ''}">${product.flash ? 'On' : 'Off'}</span></td>
      <td><div class="table-actions"><button class="stock-save" type="button" data-save-stock="${escapeHTML(product.id)}">Save stock</button><button type="button" data-toggle-flash="${escapeHTML(product.id)}">${product.flash ? 'Turn off deal' : 'Turn on deal'}</button></div></td>
    </tr>`).join('') : '<tr><td class="admin-empty" colspan="4">No products in inventory.</td></tr>';
  const staffOrders = orders.filter((order) => order.paymentStatus === 'paid' && ['Pending', 'Packed'].includes(order.status));
  return `
    <div class="dashboard-head">
      <div><span class="section-kicker">QUICKCART TEAM · STAFF</span><h2>Staff Portal</h2><p>Inventory updates and order fulfillment. Product prices and user roles are admin-managed.</p></div>
      <button class="dashboard-close" type="button" data-close-dashboard aria-label="Close staff portal">×</button>
    </div>
    <div class="dashboard-stats">
      <div class="dashboard-stat"><span>Products to manage</span><strong>${products.length}</strong></div>
      <div class="dashboard-stat"><span>Orders to fulfill</span><strong>${staffOrders.length}</strong></div>
      <div class="dashboard-stat"><span>Low stock (5 or fewer)</span><strong>${products.filter((product) => product.stock <= 5).length}</strong></div>
    </div>
    <section class="dashboard-section"><h3>Inventory</h3>
      <div class="dashboard-table-wrap"><table class="dashboard-table">
        <thead><tr><th>Product</th><th>Stock</th><th>Flash deal</th><th>Actions</th></tr></thead>
        <tbody>${inventoryRows}</tbody>
      </table></div>
    </section>
    <section class="dashboard-section"><h3>Orders to fulfill</h3>${renderOrderCards(staffOrders, true)}</section>`;
}

function renderAdminDashboard() {
  const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const activeCutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const activeUsers = users.filter((user) => {
    const lastActive = new Date(user.lastActiveAt || 0).getTime();
    return Number.isFinite(lastActive) && lastActive >= activeCutoff;
  }).length;
  const productRows = products.length ? products.map((product) => `
    <tr>
      <td class="table-product">${escapeHTML(product.title)}<span class="table-subtext">${escapeHTML(product.category)} · Stock ${product.stock}</span></td>
      <td>${formatPrice(product.price)}</td><td>${escapeHTML(product.badge)}</td>
      <td><div class="table-actions"><button type="button" data-edit-product="${escapeHTML(product.id)}">Edit</button><button class="danger-action" type="button" data-delete-product="${escapeHTML(product.id)}">Delete</button></div></td>
    </tr>`).join('') : '<tr><td class="admin-empty" colspan="4">No products yet. Add your first product above.</td></tr>';
  const userRows = users.map((user) => `
    <tr>
      <td class="table-product">${escapeHTML(user.name)}<span class="table-subtext">${escapeHTML(user.email)}</span></td>
      <td><span class="role-pill">${escapeHTML(user.role)}</span></td>
      <td><select data-user-role="${escapeHTML(user.email)}" aria-label="Role for ${escapeHTML(user.email)}" ${user.email === currentUser.email ? 'disabled' : ''}>
        <option value="customer" ${user.role === 'customer' ? 'selected' : ''}>Customer</option>
        <option value="staff" ${user.role === 'staff' ? 'selected' : ''}>Staff</option>
        <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
      </select></td>
    </tr>`).join('');
  const categoryOptions = categories.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join('');
  return `
    <div class="dashboard-head">
      <div><span class="section-kicker">QUICKCART CONTROL ROOM</span><h2>Admin Dashboard</h2><p>Store overview, product catalog, accounts, and order activity.</p></div>
      <button class="dashboard-close" type="button" data-close-dashboard aria-label="Close admin dashboard">×</button>
    </div>
    <div class="dashboard-stats">
      <div class="dashboard-stat"><span>Total revenue</span><strong>${formatPrice(revenue)}</strong></div>
      <div class="dashboard-stat"><span>Total orders</span><strong>${orders.length}</strong></div>
      <div class="dashboard-stat"><span>Active users (30 days)</span><strong>${activeUsers}</strong></div>
    </div>
    <section class="dashboard-section"><h3>${editingProductId ? 'Edit product' : 'Add a product'}</h3>
      <form class="admin-product-form" id="admin-product-form">
        <input type="hidden" name="id" value="${escapeHTML(editingProductId)}">
        <label class="span-two">Product name<input name="title" required maxlength="100" placeholder="Product title"></label>
        <label>Category<select name="category" required>${categoryOptions}</select></label>
        <label>Seller badge<select name="badge"><option>Preferred</option><option>Mall</option></select></label>
        <label>Price (₱)<input name="price" type="number" min="0.01" step="0.01" required></label>
        <label>Original price (₱)<input name="originalPrice" type="number" min="0.01" step="0.01" required></label>
        <label>Stock<input name="stock" type="number" min="0" step="1" value="25" required></label>
        <label>Seller city<input name="city" maxlength="40" value="Manila" required></label>
        <label class="span-two">Product photo URL <input name="image" type="url" placeholder="Paste a direct image link" required></label>
        <div class="admin-product-form-actions">
          ${editingProductId ? '<button type="button" data-cancel-edit>Cancel edit</button>' : ''}
          <button type="submit">${editingProductId ? 'Save product' : 'Add product'}</button>
        </div>
      </form>
    </section>
    <section class="dashboard-section"><h3>Product catalog</h3><div class="dashboard-table-wrap"><table class="dashboard-table">
      <thead><tr><th>Product</th><th>Price</th><th>Badge</th><th>Actions</th></tr></thead><tbody>${productRows}</tbody>
    </table></div></section>
    <section class="dashboard-section"><h3>User &amp; role management</h3><div class="dashboard-table-wrap"><table class="dashboard-table">
      <thead><tr><th>Account</th><th>Current role</th><th>Change role</th></tr></thead><tbody>${userRows}</tbody>
    </table></div></section>
    <section class="dashboard-section"><h3>Recent orders</h3>${renderOrderCards(orders.slice(-8), true)}</section>`;
}

function renderDashboard() {
  const dashboard = document.querySelector('#role-dashboard');
  dashboard.hidden = !dashboardOpen || !currentUser;
  if (!dashboardOpen || !currentUser) return;
  const content = document.querySelector('#dashboard-content');
  if (currentUser.role === 'customer') content.innerHTML = renderCustomerDashboard();
  else if (currentUser.role === 'staff') content.innerHTML = renderStaffDashboard();
  else content.innerHTML = renderAdminDashboard();
}

function refreshApp() {
  renderProducts();
  renderFlashDeals();
  renderCart();
  renderHeader();
  renderDashboard();
}

function showDashboard() {
  if (!currentUser) return openAuth('login');
  dashboardOpen = true;
  renderDashboard();
  document.querySelector('#role-dashboard').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hideDashboard() {
  dashboardOpen = false;
  renderDashboard();
}

function addToCart(productId) {
  if (!currentUser || currentUser.role !== 'customer') {
    showToast(currentUser ? 'Shopping cart is available to customer accounts.' : 'Sign in with a customer account to add items.');
    if (!currentUser) openAuth('login');
    return false;
  }
  const product = products.find((entry) => entry.id === productId);
  if (!product || product.stock <= 0) {
    showToast('That item is currently out of stock.');
    return false;
  }
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    if (existing.quantity >= product.stock) {
      showToast('You have reached the available stock for this item.');
      return false;
    }
    existing.quantity = Math.min(existing.quantity + 1, 99);
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart();
  renderCart();
  showToast(`${product.title} added to your cart.`);
  return true;
}

function changeQuantity(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  const product = products.find((entry) => entry.id === productId);
  if (!item || !product) return;
  if (delta > 0 && item.quantity >= product.stock) {
    showToast('You have reached the available stock for this item.');
    return;
  }
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== productId);
  saveCart();
  renderCart();
}

function openCart() {
  if (!currentUser || currentUser.role !== 'customer') {
    showToast(currentUser ? 'The shopping cart is available to customer accounts.' : 'Sign in with a customer account to open your cart.');
    if (!currentUser) openAuth('login');
    return;
  }
  cartDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  document.querySelector('#drawer-close').focus();
}

function closeCart() {
  cartDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function placeOrder() {
  if (!currentUser || currentUser.role !== 'customer') {
    showToast('Sign in with a customer account to place an order.');
    return;
  }
  if (!cart.length) return;
  for (const item of cart) {
    const product = products.find((entry) => entry.id === item.id);
    if (!product || product.stock < item.quantity) {
      showToast(`${product ? product.title : 'An item'} no longer has enough stock.`);
      return;
    }
  }
  const subtotal = cartSubtotal();
  const discount = promoApplied ? Math.round(subtotal * 10) / 100 : 0;
  const order = {
    id: `QC-${Date.now().toString(36).toUpperCase()}`,
    email: currentUser.email,
    customerName: currentUser.name,
    items: cart.map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      return { id: product.id, title: product.title, image: product.image, quantity: item.quantity, price: product.price };
    }),
    subtotal,
    discount,
    total: subtotal - discount,
    status: 'Pending',
    paymentStatus: 'unpaid',
    rating: null,
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  cart.forEach((item) => {
    const product = products.find((entry) => entry.id === item.id);
    product.stock -= item.quantity;
    product.sold += item.quantity;
  });
  const ordersSaved = saveOrders();
  const productsSaved = saveProducts();
  if (!ordersSaved || !productsSaved) {
    orders = orders.filter((entry) => entry.id !== order.id);
    cart.forEach((item) => {
      const product = products.find((entry) => entry.id === item.id);
      if (product) {
        product.stock += item.quantity;
        product.sold -= item.quantity;
      }
    });
    saveOrders();
    saveProducts();
    return;
  }
  cart = [];
  promoApplied = false;
  saveCart();
  savePromo();
  closeCart();
  refreshApp();
  showToast(`Order ${order.id} placed. You can track it in My purchases.`);
}

function updateLoginVideoToggle() {
  const playing = !loginBackgroundVideo.paused;
  loginVideoToggle.textContent = playing ? 'Pause video' : 'Play video';
  loginVideoToggle.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} the login background video`);
  loginVideoToggle.setAttribute('aria-pressed', String(playing));
}

function startLoginBackgroundVideo() {
  if (!loginGateActive) return;
  loginBackgroundVideo.play().catch((error) => {
    updateLoginVideoToggle();
    console.warn('QUICKCART could not play the login background video; the poster image will remain visible.', error);
  });
}

function advanceLoginBackgroundVideo() {
  loginVideoClipIndex = (loginVideoClipIndex + 1) % loginVideoClips.length;
  loginBackgroundVideo.src = loginVideoClips[loginVideoClipIndex];
  loginBackgroundVideo.load();
  startLoginBackgroundVideo();
}

function openAuth(view) {
  const modal = document.querySelector('#auth-modal');
  modal.hidden = false;
  document.querySelector('#auth-backdrop').hidden = false;
  document.body.classList.add('no-scroll');
  setAuthView(view || 'login');
  const focusTarget = modal.querySelector(`[data-auth-form="${view || 'login'}"] input`);
  if (focusTarget) focusTarget.focus();
  startLoginBackgroundVideo();
}

function closeAuth() {
  if (loginGateActive && !currentUser) {
    setAuthFeedback('Sign in or create an account to continue.', false);
    return;
  }
  document.querySelector('#auth-modal').hidden = true;
  document.querySelector('#auth-backdrop').hidden = true;
  document.body.classList.remove('no-scroll');
  document.body.classList.remove('auth-gate');
  loginBackgroundVideo.pause();
  document.querySelector('#auth-feedback').textContent = '';
}

function setAuthFeedback(message, success) {
  const feedback = document.querySelector('#auth-feedback');
  feedback.textContent = message;
  feedback.classList.toggle('success', Boolean(success));
}

function setAuthView(view) {
  document.querySelectorAll('[data-auth-view]').forEach((button) => {
    const active = button.dataset.authView === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('[data-auth-form]').forEach((form) => {
    form.hidden = form.dataset.authForm !== view;
  });
  const isLogin = view === 'login';
  document.querySelector('#login-role-tabs').hidden = !isLogin;
  document.querySelector('#login-role-copy').hidden = !isLogin;
  if (view === 'register') setLoginRole('customer');
  const titles = { register: 'Join QUICKCART', reset: 'Reset your password' };
  document.querySelector('#auth-title').textContent = isLogin
    ? `${selectedLoginRole[0].toUpperCase()}${selectedLoginRole.slice(1)} sign in`
    : titles[view] || 'Customer sign in';
  if (isLogin) setLoginRole(selectedLoginRole);
  setAuthFeedback('', false);
}

function setLoginRole(role) {
  if (!['customer', 'staff', 'admin'].includes(role)) return;
  selectedLoginRole = role;
  const label = `${role[0].toUpperCase()}${role.slice(1)}`;
  document.querySelectorAll('[data-login-role]').forEach((button) => {
    const active = button.dataset.loginRole === role;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  document.querySelector('#auth-title').textContent = `${label} sign in`;
  document.querySelector('#login-role-copy').textContent = `Sign in with your ${label} account.`;
  document.querySelector('#login-submit').innerHTML = `Sign in as ${label} <span aria-hidden="true">→</span>`;
  setAuthFeedback('', false);
}

function passwordRules(password) {
  return {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9\s]/.test(password)
  };
}

function updatePasswordForm(view) {
  const form = document.querySelector(`#${view}-form`);
  const password = form.elements.password.value;
  const confirmation = form.elements.confirm.value;
  const rules = passwordRules(password);
  const checklist = document.querySelector(`#${view}-checklist`);
  checklist.querySelectorAll('[data-password-rule]').forEach((item) => {
    item.classList.toggle('valid', rules[item.dataset.passwordRule]);
  });
  const matches = Boolean(confirmation) && password === confirmation;
  const matchHint = document.querySelector(`#${view}-match`);
  matchHint.textContent = confirmation ? (matches ? 'Passwords match.' : 'Passwords do not match yet.') : '';
  matchHint.classList.toggle('match', matches);
  const validPassword = Object.values(rules).every(Boolean);
  document.querySelector(`#${view}-submit`).disabled = !(validPassword && matches);
}

function saveSession(user) {
  currentUser = user;
  loginGateActive = false;
  activeEmail = user.email;
  user.lastActiveAt = new Date().toISOString();
  saveUsers();
  writeStorage(sessionStorageKey, activeEmail);
  cart = loadCartFor(currentUser);
  promoApplied = loadPromoFor(currentUser);
  dashboardOpen = false;
  refreshApp();
}

function login(email, password, expectedRole) {
  const user = users.find((entry) => entry.email === email.trim().toLowerCase() && entry.password === password);
  if (!user) {
    setAuthFeedback('That email and password combination did not match.', false);
    return false;
  }
  if (user.role !== (expectedRole || selectedLoginRole)) {
    setAuthFeedback('These credentials do not match the selected account type. Choose the correct role and try again.', false);
    return false;
  }
  saveSession(user);
  closeAuth();
  showToast(`Welcome back, ${user.name}!`);
  return true;
}

function openVoucherModal() {
  if (!currentUser) {
    openAuth('login');
    setAuthFeedback('Sign in or create a customer account to claim vouchers.', false);
    return;
  }
  if (currentUser.role !== 'customer') {
    showToast('Vouchers are available to customer accounts.');
    return;
  }
  renderVoucherModal();
  document.querySelector('#voucher-modal').hidden = false;
  document.querySelector('#voucher-backdrop').hidden = false;
  document.body.classList.add('no-scroll');
}

function renderVoucherModal() {
  document.querySelector('#voucher-content').innerHTML = renderVoucherCard(currentUser);
}

function closeVoucherModal() {
  document.querySelector('#voucher-modal').hidden = true;
  document.querySelector('#voucher-backdrop').hidden = true;
  document.body.classList.remove('no-scroll');
}

function claimVoucher() {
  if (!currentUser || currentUser.role !== 'customer') return;
  if (!currentUser.vouchers.includes('QUICK10')) {
    currentUser.vouchers.push('QUICK10');
    saveUsers();
  }
  renderVoucherModal();
  if (dashboardOpen) renderDashboard();
  showToast('QUICK10 is in your vouchers. Enjoy 10% off!');
}

function generateProductId(title) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 42);
  return `${slug || 'quickcart-product'}-${Date.now().toString(36)}`;
}

function resetProductForm() {
  editingProductId = '';
  renderDashboard();
}

function advanceOrder(orderId) {
  if (!currentUser || !['staff', 'admin'].includes(currentUser.role)) return;
  const order = orders.find((entry) => entry.id === orderId);
  if (!order) return;
  if (order.paymentStatus !== 'paid') {
    showToast('This order is waiting for customer payment.');
    return;
  }
  if (order.status === 'Pending') order.status = 'Packed';
  else if (order.status === 'Packed') order.status = 'Shipped';
  else return;
  saveOrders();
  renderDashboard();
  showToast(`Order ${order.id} marked ${order.status.toLowerCase()}.`);
}

function payForOrder(orderId) {
  if (!currentUser || currentUser.role !== 'customer') return;
  const order = orders.find((entry) => entry.id === orderId && entry.email === currentUser.email);
  if (!order || order.status !== 'Pending' || order.paymentStatus !== 'unpaid') return;
  order.paymentStatus = 'paid';
  if (!saveOrders()) {
    order.paymentStatus = 'unpaid';
    return;
  }
  selectedPurchaseTab = 'to-ship';
  renderDashboard();
  showToast(`Payment complete for order ${order.id}.`);
}

function confirmOrderReceived(orderId) {
  if (!currentUser || currentUser.role !== 'customer') return;
  const order = orders.find((entry) => entry.id === orderId && entry.email === currentUser.email);
  if (!order || order.status !== 'Shipped') return;
  order.status = 'Delivered';
  if (!saveOrders()) {
    order.status = 'Shipped';
    return;
  }
  selectedPurchaseTab = 'to-rate';
  renderDashboard();
  showToast('Order received. Leave a rating when you are ready!');
}

function rateOrder(orderId, rating) {
  if (!currentUser || currentUser.role !== 'customer' || !Number.isInteger(rating) || rating < 1 || rating > 5) return;
  const order = orders.find((entry) => entry.id === orderId && entry.email === currentUser.email);
  if (!order || order.status !== 'Delivered' || order.rating) return;
  order.rating = rating;
  if (!saveOrders()) {
    order.rating = null;
    return;
  }
  renderDashboard();
  showToast(`Thanks for rating your order ${rating} out of 5 stars.`);
}

function handleAdminProductSubmit(form) {
  if (!currentUser || currentUser.role !== 'admin') return;
  const data = new FormData(form);
  const title = String(data.get('title')).trim();
  const category = String(data.get('category'));
  const price = Number(data.get('price'));
  const originalPrice = Number(data.get('originalPrice'));
  const stock = Number(data.get('stock'));
  const city = String(data.get('city')).trim();
  const imageURL = String(data.get('image') || '').trim();
  if (!title || !categories.includes(category) || !Number.isFinite(price) || price <= 0 ||
      !Number.isFinite(originalPrice) || originalPrice <= 0 || !Number.isInteger(stock) || stock < 0 ||
      !city || !isValidImageURL(imageURL)) {
    showToast('Check the product details and try again.');
    return;
  }
  const id = String(data.get('id') || '');
  const existing = products.find((product) => product.id === id);
  const image = safeImageURL(imageURL, title);
  if (existing) {
    Object.assign(existing, {
      title, category, price, originalPrice, stock, city, image,
      badge: String(data.get('badge')) === 'Mall' ? 'Mall' : 'Preferred'
    });
  } else {
    products.push({
      id: generateProductId(title), title, category, price, originalPrice, stock, city, image,
      badge: String(data.get('badge')) === 'Mall' ? 'Mall' : 'Preferred',
      rating: 5, sold: 0, flash: false, flashSold: 0
    });
  }
  if (saveProducts()) {
    editingProductId = '';
    refreshApp();
    showToast(existing ? 'Product details updated.' : 'Product added to the storefront.');
  }
}

function enterProductEdit(productId) {
  if (!currentUser || currentUser.role !== 'admin') return;
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;
  editingProductId = product.id;
  renderDashboard();
  const form = document.querySelector('#admin-product-form');
  form.elements.id.value = product.id;
  form.elements.title.value = product.title;
  form.elements.category.value = product.category;
  form.elements.badge.value = product.badge;
  form.elements.price.value = product.price;
  form.elements.originalPrice.value = product.originalPrice;
  form.elements.stock.value = product.stock;
  form.elements.city.value = product.city;
  form.elements.image.value = product.image;
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function registerUser(form) {
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim().toLowerCase();
  const password = String(data.get('password'));
  const confirmation = String(data.get('confirm'));
  const validRules = Object.values(passwordRules(password)).every(Boolean);
  if (!name || !email || !validRules || password !== confirmation) {
    setAuthFeedback('Complete every password step and make sure the passwords match.', false);
    return;
  }
  if (users.some((user) => user.email === email)) {
    setAuthFeedback('An account with that email already exists. Please sign in.', false);
    return;
  }
  const user = { name, email, password, role: 'customer', vouchers: [] };
  users.push(user);
  if (!saveUsers()) {
    users = users.filter((entry) => entry.email !== email);
    return;
  }
  saveSession(user);
  closeAuth();
  showToast(`Welcome to QUICKCART, ${user.name}!`);
}

function resetUserPassword(form) {
  const data = new FormData(form);
  const email = String(data.get('email')).trim().toLowerCase();
  const password = String(data.get('password'));
  const confirmation = String(data.get('confirm'));
  const user = users.find((entry) => entry.email === email);
  if (!user) {
    setAuthFeedback('We could not find an account with that email.', false);
    return;
  }
  if (!Object.values(passwordRules(password)).every(Boolean) || password !== confirmation) {
    setAuthFeedback('Complete every password step and make sure the passwords match.', false);
    return;
  }
  const oldPassword = user.password;
  user.password = password;
  if (!saveUsers()) {
    user.password = oldPassword;
    return;
  }
  form.reset();
  setAuthView('login');
  setAuthFeedback('Password updated. Sign in with your new password.', true);
}

function renderSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];
  document.querySelector('#hero-eyebrow').textContent = slide.eyebrow;
  document.querySelector('#hero-title').innerHTML = slide.title;
  document.querySelector('#hero-description').textContent = slide.description;
  document.querySelector('#hero-art .hero-product').textContent = slide.emoji;
  document.querySelector('#hero-art .hero-discount').innerHTML = `UP TO<br><strong>${slide.discount}</strong><br>OFF`;
  heroMain.style.background = slide.background;
  document.querySelectorAll('.slider-dot').forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === currentSlide);
    dot.setAttribute('aria-current', dotIndex === currentSlide ? 'true' : 'false');
  });
}

function startSlider() {
  window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => renderSlide(currentSlide + 1), 5500);
}

function updateCountdown() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const remaining = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
  const hours = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');
  document.querySelector('#countdown').innerHTML = `<span>${hours}</span><i>:</i><span>${minutes}</span><i>:</i><span>${seconds}</span>`;
}

const slides = [
  { eyebrow: 'THE BIG WEEKEND SALE', title: 'A little treat.<br>A lot of savings.', description: 'Make room for the things you love, for less.', emoji: '🛍️', discount: '70%', background: 'linear-gradient(115deg, #f46643 1%, #ed4d2d 56%, #f47a53 100%)' },
  { eyebrow: 'YOUR EVERYDAY, UPGRADED', title: 'Good finds.<br>Better little prices.', description: 'Meet the everyday favorites worth finding.', emoji: '🎧', discount: '50%', background: 'linear-gradient(115deg, #ef7754 1%, #e85035 56%, #f59a63 100%)' },
  { eyebrow: 'A LITTLE JOY, DELIVERED', title: 'Cart full of joy.<br>On its way.', description: 'Fresh picks for you, with a little extra off.', emoji: '🎁', discount: '60%', background: 'linear-gradient(115deg, #ec684e 1%, #e94d36 56%, #f49b5c 100%)' }
];
let currentSlide = 0;
let slideTimer;
const heroMain = document.querySelector('#hero-main');

document.querySelector('#slider-dots').innerHTML = slides.map((slide, index) =>
  `<button class="slider-dot${index === 0 ? ' active' : ''}" type="button" aria-label="Show promotion ${index + 1}" aria-current="${index === 0 ? 'true' : 'false'}"></button>`
).join('');

document.querySelector('#slider-prev').addEventListener('click', () => {
  renderSlide(currentSlide - 1);
  startSlider();
});
document.querySelector('#slider-next').addEventListener('click', () => {
  renderSlide(currentSlide + 1);
  startSlider();
});
document.querySelector('#slider-dots').addEventListener('click', (event) => {
  const dot = event.target.closest('.slider-dot');
  if (!dot) return;
  renderSlide(Array.from(event.currentTarget.children).indexOf(dot));
  startSlider();
});
heroMain.addEventListener('mouseenter', () => window.clearInterval(slideTimer));
heroMain.addEventListener('mouseleave', startSlider);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) window.clearInterval(slideTimer);
  else startSlider();
});

document.querySelector('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  renderProducts();
  document.querySelector('#discover').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
searchInput.addEventListener('input', renderProducts);
document.querySelectorAll('.trending-searches button').forEach((button) => {
  button.addEventListener('click', () => {
    searchInput.value = button.dataset.search;
    renderProducts();
    document.querySelector('#discover').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
categoryList.addEventListener('click', (event) => {
  const button = event.target.closest('.category-chip[data-category]');
  if (button) {
    setCategory(button.dataset.category);
    document.querySelector('#discover').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
document.querySelectorAll('.side-promo[data-category]').forEach((promo) => {
  promo.addEventListener('click', (event) => {
    event.preventDefault();
    setCategory(promo.dataset.category);
    document.querySelector('#discover').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
document.querySelector('#sort-select').addEventListener('change', (event) => {
  sortMode = event.target.value;
  renderProducts();
});
productGrid.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add-to-cart]');
  if (addButton) {
    addToCart(addButton.dataset.addToCart);
    return;
  }
  const card = event.target.closest('.product-card[data-product-id]');
  if (card) openProductDetails(card.dataset.productId, event.target.closest('[data-product-details]'));
});
flashGrid.addEventListener('click', (event) => {
  const card = event.target.closest('.flash-card[data-product-id]');
  if (card) openProductDetails(card.dataset.productId, event.target.closest('[data-product-details]'));
});
productModal.addEventListener('click', (event) => {
  const closeButton = event.target.closest('[data-close-product]');
  const addButton = event.target.closest('[data-product-detail-cart]');
  if (closeButton) closeProductDetails();
  if (!addButton) return;
  const productId = addButton.dataset.productDetailCart;
  if (!currentUser) {
    closeProductDetails();
    addToCart(productId);
  } else if (addToCart(productId)) {
    closeProductDetails();
  }
});
productBackdrop.addEventListener('click', closeProductDetails);

document.querySelector('#cart-trigger').addEventListener('click', openCart);
document.querySelector('#drawer-close').addEventListener('click', closeCart);
drawerBackdrop.addEventListener('click', closeCart);
document.querySelector('#continue-shopping').addEventListener('click', closeCart);
cartItemsElement.addEventListener('click', (event) => {
  const quantityButton = event.target.closest('[data-quantity]');
  const removeButton = event.target.closest('[data-remove-item]');
  if (quantityButton) changeQuantity(quantityButton.dataset.productId, Number(quantityButton.dataset.quantity));
  if (removeButton) {
    cart = cart.filter((item) => item.id !== removeButton.dataset.removeItem);
    saveCart();
    renderCart();
  }
});
document.querySelector('#promo-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#promo-input');
  const message = document.querySelector('#promo-message');
  const normalized = input.value.trim().toUpperCase();
  if (normalized === 'QUICK10') {
    promoApplied = true;
    savePromo();
    renderCart();
  } else {
    promoApplied = false;
    savePromo();
    renderCart();
    message.textContent = normalized ? 'That code didn’t work. Try QUICK10.' : 'Enter a promo code to apply a discount.';
    message.className = 'promo-message error';
  }
});
document.querySelector('#checkout-button').addEventListener('click', placeOrder);

document.querySelector('#account-trigger').addEventListener('click', () => {
  const menu = document.querySelector('#account-menu');
  menu.hidden = !menu.hidden;
  document.querySelector('#account-trigger').setAttribute('aria-expanded', String(!menu.hidden));
});
document.querySelector('#account-menu').addEventListener('click', (event) => {
  const button = event.target.closest('[data-account-action]');
  if (!button) return;
  const action = button.dataset.accountAction;
  document.querySelector('#account-menu').hidden = true;
  if (action === 'login' || action === 'register') openAuth(action);
  if (action === 'orders' || action === 'dashboard') showDashboard();
  if (action === 'vouchers') openVoucherModal();
  if (action === 'logout') {
    currentUser = null;
    loginGateActive = true;
    activeEmail = '';
    writeStorage(sessionStorageKey, '');
    cart = [];
    promoApplied = false;
    dashboardOpen = false;
    document.body.classList.add('auth-gate');
    document.querySelector('#login-form').reset();
    setLoginRole('customer');
    refreshApp();
    openAuth('login');
    setAuthFeedback('You are signed out. Sign in or create an account to continue.', true);
  }
});
document.querySelector('#portal-open').addEventListener('click', showDashboard);
document.querySelector('#role-dashboard').addEventListener('click', (event) => {
  const purchaseTab = event.target.closest('[data-purchase-tab]');
  const payButton = event.target.closest('[data-order-pay]');
  const receivedButton = event.target.closest('[data-order-received]');
  const ratingButton = event.target.closest('[data-order-rate]');
  const closeButton = event.target.closest('[data-close-dashboard]');
  const claimButton = event.target.closest('[data-claim-voucher]');
  const orderButton = event.target.closest('[data-order-next]');
  const saveStockButton = event.target.closest('[data-save-stock]');
  const flashButton = event.target.closest('[data-toggle-flash]');
  const editButton = event.target.closest('[data-edit-product]');
  const deleteButton = event.target.closest('[data-delete-product]');
  const cancelEditButton = event.target.closest('[data-cancel-edit]');
  if (purchaseTab) {
    selectedPurchaseTab = purchaseTab.dataset.purchaseTab;
    renderDashboard();
    return;
  }
  if (payButton) {
    payForOrder(payButton.dataset.orderPay);
    return;
  }
  if (receivedButton) {
    confirmOrderReceived(receivedButton.dataset.orderReceived);
    return;
  }
  if (ratingButton) {
    rateOrder(ratingButton.dataset.orderRate, Number(ratingButton.dataset.rating));
    return;
  }
  if (closeButton) hideDashboard();
  if (claimButton) claimVoucher();
  if (orderButton) advanceOrder(orderButton.dataset.orderNext);
  if (saveStockButton && currentUser?.role === 'staff') {
    const product = products.find((entry) => entry.id === saveStockButton.dataset.saveStock);
    const input = saveStockButton.closest('tr').querySelector('input[type="number"]');
    const stock = Number(input.value);
    if (!product || !Number.isInteger(stock) || stock < 0) {
      showToast('Enter a valid whole-number stock count.');
      return;
    }
    product.stock = stock;
    if (saveProducts()) {
      refreshApp();
      showToast('Inventory count saved.');
    }
  }
  if (flashButton && currentUser?.role === 'staff') {
    const product = products.find((entry) => entry.id === flashButton.dataset.toggleFlash);
    if (!product) return;
    product.flash = !product.flash;
    if (product.flash && !product.flashSold) product.flashSold = 35;
    if (saveProducts()) {
      refreshApp();
      showToast(`Flash deal ${product.flash ? 'enabled' : 'disabled'}.`);
    }
  }
  if (editButton) enterProductEdit(editButton.dataset.editProduct);
  if (deleteButton && currentUser?.role === 'admin') {
    const product = products.find((entry) => entry.id === deleteButton.dataset.deleteProduct);
    if (!product) return;
    if (!window.confirm(`Delete "${product.title}" from the storefront?`)) return;
    products = products.filter((entry) => entry.id !== product.id);
    cart = cart.filter((item) => item.id !== product.id);
    if (saveProducts()) {
      saveCart();
      refreshApp();
      showToast('Product removed from the storefront.');
    }
  }
  if (cancelEditButton) resetProductForm();
});
document.querySelector('#role-dashboard').addEventListener('submit', (event) => {
  if (event.target.matches('#admin-product-form')) {
    event.preventDefault();
    handleAdminProductSubmit(event.target);
  }
});
document.querySelector('#role-dashboard').addEventListener('change', (event) => {
  const roleSelect = event.target.closest('[data-user-role]');
  if (!roleSelect || currentUser?.role !== 'admin') return;
  const user = users.find((entry) => entry.email === roleSelect.dataset.userRole);
  if (!user || user.email === currentUser.email || !['customer', 'staff', 'admin'].includes(roleSelect.value)) return;
  const previousRole = user.role;
  user.role = roleSelect.value;
  if (saveUsers()) {
    renderDashboard();
    showToast(`${user.name}'s role changed from ${previousRole} to ${user.role}.`);
  } else {
    user.role = previousRole;
    renderDashboard();
  }
});

document.querySelector('#auth-backdrop').addEventListener('click', closeAuth);
document.querySelector('#voucher-backdrop').addEventListener('click', closeVoucherModal);
document.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', () => {
    closeAuth();
    closeVoucherModal();
  });
});
document.querySelectorAll('[data-auth-view]').forEach((button) => {
  button.addEventListener('click', () => setAuthView(button.dataset.authView));
});
document.querySelectorAll('[data-login-role]').forEach((button) => {
  button.addEventListener('click', () => setLoginRole(button.dataset.loginRole));
});
document.querySelector('#login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  login(event.currentTarget.elements.email.value, event.currentTarget.elements.password.value, selectedLoginRole);
});
loginVideoToggle.addEventListener('click', () => {
  if (loginBackgroundVideo.paused) startLoginBackgroundVideo();
  else loginBackgroundVideo.pause();
});
loginBackgroundVideo.addEventListener('play', updateLoginVideoToggle);
loginBackgroundVideo.addEventListener('pause', updateLoginVideoToggle);
loginBackgroundVideo.addEventListener('ended', advanceLoginBackgroundVideo);
document.querySelector('#register-form').addEventListener('input', () => updatePasswordForm('register'));
document.querySelector('#register-form').addEventListener('submit', (event) => {
  event.preventDefault();
  registerUser(event.currentTarget);
});
document.querySelector('#reset-form').addEventListener('input', () => updatePasswordForm('reset'));
document.querySelector('#reset-form').addEventListener('submit', (event) => {
  event.preventDefault();
  resetUserPassword(event.currentTarget);
});
document.querySelectorAll('[data-toggle-password]').forEach((button) => {
  button.addEventListener('click', () => {
    const input = button.closest('.password-input').querySelector('input');
    const shouldShow = input.type === 'password';
    input.type = shouldShow ? 'text' : 'password';
    button.textContent = shouldShow ? 'Hide' : 'Show';
    button.setAttribute('aria-label', shouldShow ? 'Hide password' : 'Show password');
  });
});
document.querySelectorAll('[data-demo-login]').forEach((button) => {
  button.addEventListener('click', () => {
    const role = button.dataset.demoLogin;
    const demoUser = demoUsers.find((user) => user.role === role);
    if (!demoUser) return;
    setLoginRole(role);
    const form = document.querySelector('#login-form');
    form.elements.email.value = demoUser.email;
    form.elements.password.value = demoUser.password;
    setAuthFeedback(`${role[0].toUpperCase()}${role.slice(1)} demo credentials filled. Press Sign in to continue.`, true);
  });
});
document.querySelectorAll('[data-open-vouchers]').forEach((button) => {
  button.addEventListener('click', openVoucherModal);
});
document.querySelectorAll('[data-mall-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    searchInput.value = 'Mall';
    setCategory('All');
    document.querySelector('#discover').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
document.querySelector('#voucher-modal').addEventListener('click', (event) => {
  if (event.target.closest('[data-claim-voucher]')) claimVoucher();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!document.querySelector('#auth-modal').hidden) closeAuth();
  if (!document.querySelector('#voucher-modal').hidden) closeVoucherModal();
  if (!productModal.hidden) closeProductDetails();
  if (cartDrawer.classList.contains('open')) closeCart();
  document.querySelector('#account-menu').hidden = true;
});

function initialize() {
  loginGateActive = !currentUser;
  document.body.classList.toggle('auth-gate', loginGateActive);
  if (currentUser && currentUser.role !== 'customer') {
    cart = [];
    promoApplied = false;
  }
  renderSlide(0);
  document.querySelector('#register-form').elements.password.addEventListener('input', () => updatePasswordForm('register'));
  document.querySelector('#register-form').elements.confirm.addEventListener('input', () => updatePasswordForm('register'));
  document.querySelector('#reset-form').elements.password.addEventListener('input', () => updatePasswordForm('reset'));
  document.querySelector('#reset-form').elements.confirm.addEventListener('input', () => updatePasswordForm('reset'));
  document.querySelector('#role-dashboard').hidden = true;
  refreshApp();
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  startSlider();
  if (loginGateActive) openAuth('login');
}

initialize();
