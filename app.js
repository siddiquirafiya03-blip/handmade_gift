// ===== Product Data =====
const products = [
  {
    id: 1,
    title: 'Colorful Wooden Crate',
    price: 29.99,
    originalPrice: 39.99,
    tags: ['handmade', 'wood', 'sale'],
    img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600',
    desc: 'Hand-painted wooden storage crate with vibrant colors',
    rating: 4.8,
    reviews: 124,
    stock: 8
  },
  {
    id: 2,
    title: 'Painted Pallet Shelf',
    price: 45.00,
    tags: ['handmade', 'wood', 'new'],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    desc: 'Rustic wall-mounted pallet shelf with natural finish',
    rating: 4.9,
    reviews: 89,
    stock: 15
  },
  {
    id: 3,
    title: 'Rustic Coffee Table',
    price: 89.99,
    tags: ['limited', 'wood', 'bestseller'],
    img: 'https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=600',
    desc: 'Reclaimed pallet coffee table with industrial charm',
    rating: 5.0,
    reviews: 203,
    stock: 3
  },
  {
    id: 4,
    title: 'Mini Plant Stand',
    price: 19.99,
    tags: ['handmade', 'bamboo'],
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600',
    desc: 'Compact bamboo stand perfect for indoor plants',
    rating: 4.6,
    reviews: 67,
    stock: 22
  },
  {
    id: 5,
    title: 'Abstract Canvas Art',
    price: 34.99,
    originalPrice: 44.99,
    tags: ['art', 'sale'],
    img: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600',
    desc: 'Modern abstract canvas print with warm tones',
    rating: 4.7,
    reviews: 156,
    stock: 12
  },
  {
    id: 6,
    title: 'Handmade Pottery Vase',
    price: 39.99,
    tags: ['ceramic', 'handmade', 'new'],
    img: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600',
    desc: 'Artisan glazed ceramic vase with unique patterns',
    rating: 4.9,
    reviews: 178,
    stock: 6
  },
  {
    id: 7,
    title: 'Folk Art Painting',
    price: 24.99,
    tags: ['art', 'handmade'],
    img: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600',
    desc: 'Traditional folk art painting on canvas',
    rating: 4.5,
    reviews: 91,
    stock: 18
  },
  {
    id: 8,
    title: 'Typography Wall Art',
    price: 14.99,
    tags: ['art'],
    img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600',
    desc: 'Minimalist typographic poster print',
    rating: 4.3,
    reviews: 143,
    stock: 45
  },
  {
    id: 9,
    title: 'Bamboo Storage Basket',
    price: 34.99,
    tags: ['bamboo', 'sustainable'],
    img: 'https://images.unsplash.com/photo-1527515545081-5db817172677?w=600',
    desc: 'Handwoven bamboo basket with handles',
    rating: 4.8,
    reviews: 112,
    stock: 14
  },
  {
    id: 10,
    title: 'Terracotta Planter Set',
    price: 27.99,
    tags: ['ceramic', 'sustainable'],
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600',
    desc: 'Set of 3 handmade terracotta planters',
    rating: 4.6,
    reviews: 88,
    stock: 20
  },
  {
    id: 11,
    title: 'Wood Carved Sculpture',
    price: 59.99,
    tags: ['wood', 'limited', 'handmade'],
    img: 'https://images.unsplash.com/photo-1549298241-f81a5b85f9e4?w=600',
    desc: 'Intricate hand-carved wooden figurine',
    rating: 5.0,
    reviews: 76,
    stock: 4
  },
  {
    id: 12,
    title: 'Shell Mosaic Art',
    price: 22.99,
    tags: ['art', 'sustainable'],
    img: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?w=600',
    desc: 'Decorative wall art made from natural shells',
    rating: 4.4,
    reviews: 54,
    stock: 16
  }
];

// ===== State Management =====
let cart = [];
let wishlist = [];
let currentProduct = null;
let modalQty = 1;

// ===== DOM Elements =====
const productGrid = document.getElementById('productGrid');
const resultCount = document.getElementById('resultCount');
const modal = document.getElementById('modal');
const cartDrawer = document.getElementById('cartDrawer');
const cartBtn = document.getElementById('cartBtn');
const cartBtnMobile = document.getElementById('cartBtnMobile');
const closeCartBtn = document.getElementById('closeCart');
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistBtnMobile = document.getElementById('wishlistBtnMobile');
const backToTop = document.getElementById('backToTop');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');
const applyFiltersBtn = document.getElementById('applyFilters');
const clearFiltersBtn = document.getElementById('clearFilters');
const newsletterForm = document.getElementById('newsletterForm');

// ===== Initialization =====
window.addEventListener('DOMContentLoaded', () => {
  renderProducts(products);
  initAnnouncementRotation();
  initScrollEffects();
  initSocialProof();
  initStatCounters();
  updateCartBadge();
  updateWishlistBadge();
});

// ===== Announcement Bar Rotation =====
function initAnnouncementRotation() {
  const items = document.querySelectorAll('.announcement-item');
  let current = 0;
  
  setInterval(() => {
    items[current].classList.remove('active');
    current = (current + 1) % items.length;
    items[current].classList.add('active');
  }, 4000);
}

// ===== Scroll Effects =====
function initScrollEffects() {
  let lastScroll = 0;
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
     
    // Navbar scroll effect
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Back to top button
    if (currentScroll > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
    
    lastScroll = currentScroll;
  });
  
  // Back to top click
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== Social Proof Notifications =====
function initSocialProof() {
  const names = ['Priya from Delhi', 'Rahul from Mumbai', 'Sneha from Pune', 'Arjun from Chennai', 'Maya from Bangalore'];
  const actions = ['just purchased a handmade item', 'added pottery to cart', 'bought a wall art piece'];
  
  function showProof() {
    const socialProof = document.getElementById('socialProof');
    const name = names[Math.floor(Math.random() * names.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    
    document.getElementById('socialProofName').textContent = name;
    document.getElementById('socialProofAction').textContent = action;
    
    socialProof.classList.add('show');
    
    setTimeout(() => {
      socialProof.classList.remove('show');
    }, 5000);
  }
  
  // Show first proof after 3 seconds
  setTimeout(showProof, 3000);
  
  // Show random proofs every 15-25 seconds
  setInterval(() => {
    if (Math.random() > 0.5) {
      showProof();
    }
  }, 20000);
}

// ===== Stat Counter Animation =====
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.dataset.target);
          animateCounter(stat, target);
        });
      }
    });
  });
  
  statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
  const duration = 2000;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target >= 100 && target < 1000 ? target : target.toLocaleString() + (target >= 1000 ? '+' : '');
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, duration / steps);
}

// ===== Product Rendering =====
function renderProducts(productsToRender) {
  productGrid.innerHTML = '';
  
  if (productsToRender.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
        <i class="fa-solid fa-box-open" style="font-size: 4rem; color: var(--border); margin-bottom: 1rem;"></i>
        <h3 style="color: var(--text-light);">No products found</h3>
        <p style="color: var(--text-light);">Try adjusting your filters</p>
      </div>
    `;
    resultCount.textContent = '0';
    return;
  }
  
  productsToRender.forEach(product => {
    const card = createProductCard(product);
    productGrid.appendChild(card);
  });
  
  resultCount.textContent = productsToRender.length;
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  
  const badges = [];
  if (product.tags.includes('new')) badges.push('<span class="product-badge badge-new">New</span>');
  if (product.tags.includes('sale')) badges.push('<span class="product-badge badge-sale">Sale</span>');
  if (product.tags.includes('limited')) badges.push('<span class="product-badge badge-limited">Limited</span>');
  
  const stars = generateStars(product.rating);
  const isInWishlist = wishlist.some(item => item.id === product.id);
  
  card.innerHTML = `
    <div class="product-image-wrapper">
      <img src="${product.img}" alt="${product.title}" loading="lazy">
      ${badges.length > 0 ? `<div class="product-badges">${badges.join('')}</div>` : ''}
      <button class="wishlist-btn-card ${isInWishlist ? 'active' : ''}" onclick="toggleWishlistFromCard(event, ${product.id})">
        <i class="fa-${isInWishlist ? 'solid' : 'regular'} fa-heart"></i>
      </button>
      <div class="product-actions-overlay">
        <button class="quick-action-btn" onclick="openModal(${product.id})">
          <i class="fa-solid fa-eye"></i> Quick View
        </button>
        <button class="quick-action-btn" onclick="addToCart(${product.id}, 1)">
          <i class="fa-solid fa-cart-plus"></i> Add
        </button>
      </div>
    </div>
    <div class="product-card-body">
      <h3 class="product-title">${product.title}</h3>
      <p class="product-desc">${product.desc}</p>
      <div class="product-rating">
        <div class="stars">${stars}</div>
        <span class="rating-text">${product.rating} (${product.reviews})</span>
      </div>
      <div class="product-footer">
        <div class="price-group">
          <div class="current-price">₹${product.price.toFixed(2)}</div>
          ${product.originalPrice ? `<div class="original-price">₹${product.originalPrice.toFixed(2)}</div>` : ''}
        </div>
        <span class="stock-badge ${product.stock <= 5 ? 'stock-low' : 'stock-available'}">
          ${product.stock <= 5 ? `Only ${product.stock} left!` : 'In Stock'}
        </span>
      </div>
    </div>
  `;
  
  return card;
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fa-solid fa-star"></i>';
  }
  
  if (hasHalfStar) {
    stars += '<i class="fa-solid fa-star-half-stroke"></i>';
  }
  
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="fa-regular fa-star"></i>';
  }
  
  return stars;
}

// ===== Filtering and Sorting =====
applyFiltersBtn.addEventListener('click', applyFilters);
clearFiltersBtn.addEventListener('click', clearFilters);
searchBtn.addEventListener('click', applyFilters);
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') applyFilters();
});
sortSelect.addEventListener('change', applyFilters);

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const min = parseFloat(document.getElementById('minPrice').value) || 0;
  const max = parseFloat(document.getElementById('maxPrice').value) || Infinity;
  
  const checkedFilters = Array.from(document.querySelectorAll('[data-filter]:checked'))
    .map(cb => cb.dataset.filter);
  
  const checkedMaterials = Array.from(document.querySelectorAll('[data-material]:checked'))
    .map(cb => cb.dataset.material);
  
  const checkedRatings = Array.from(document.querySelectorAll('[data-rating]:checked'))
    .map(cb => parseFloat(cb.dataset.rating));
  
  let filtered = products.filter(product => {
    // Search filter
    if (query && !product.title.toLowerCase().includes(query) && !product.desc.toLowerCase().includes(query)) {
      return false;
    }
    
    // Price filter
    if (product.price < min || product.price > max) {
      return false;
    }
    
    // Tag filters
    if (checkedFilters.length > 0) {
      const hasTag = checkedFilters.some(filter => product.tags.includes(filter));
      if (!hasTag) return false;
    }
    
    // Material filters
    if (checkedMaterials.length > 0) {
      const hasMaterial = checkedMaterials.some(material => product.tags.includes(material));
      if (!hasMaterial) return false;
    }
    
    // Rating filters
    if (checkedRatings.length > 0) {
      const maxRating = Math.max(...checkedRatings);
      if (product.rating < maxRating) return false;
    }
    
    return true;
  });
  
  // Sorting
  const sortValue = sortSelect.value;
  switch (sortValue) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'new':
      filtered.sort((a, b) => b.id - a.id);
      break;
    default: // popular
      filtered.sort((a, b) => b.reviews - a.reviews);
  }
  
  renderProducts(filtered);
  
  // Smooth scroll to products
  if (window.innerWidth <= 768) {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }
}

function clearFilters() {
  document.querySelectorAll('.sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.getElementById('minPrice').value = '';
  document.getElementById('maxPrice').value = '';
  searchInput.value = '';
  sortSelect.value = 'popular';
  renderProducts(products);
}

// ===== Search Suggestions =====
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  const suggestions = document.getElementById('searchSuggestions');
  
  if (query.length < 2) {
    suggestions.classList.remove('active');
    return;
  }
  
  const matches = products.filter(p => 
    p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query)
  ).slice(0, 5);
  
  if (matches.length > 0) {
    suggestions.innerHTML = matches.map(p => `
      <div class="suggestion-item" onclick="selectSuggestion(${p.id})">
        <img src="${p.img}" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;">
        <div>
          <div style="font-weight: 600; font-size: 0.9rem;">${p.title}</div>
          <div style="color: var(--text-light); font-size: 0.8rem;">₹${p.price.toFixed(2)}</div>
        </div>
      </div>
    `).join('');
    suggestions.classList.add('active');
  } else {
    suggestions.classList.remove('active');
  }
});

function selectSuggestion(id) {
  openModal(id);
  document.getElementById('searchSuggestions').classList.remove('active');
  searchInput.value = '';
}

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.searchbar')) {
    document.getElementById('searchSuggestions').classList.remove('active');
  }
});

// ===== Modal =====
function openModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  currentProduct = product;
  modalQty = 1;
  
  const badges = [];
  if (product.tags.includes('new')) badges.push('<span class="product-badge badge-new">New</span>');
  if (product.tags.includes('sale')) badges.push('<span class="product-badge badge-sale">Sale</span>');
  if (product.tags.includes('limited')) badges.push('<span class="product-badge badge-limited">Limited</span>');
  
  document.getElementById('modalImg').src = product.img;
  document.getElementById('modalTitle').textContent = product.title;
  document.getElementById('modalDesc').textContent = product.desc;
  document.getElementById('modalPrice').textContent = `₹${product.price.toFixed(2)}`;
  
  if (product.originalPrice) {
    document.getElementById('modalOriginalPrice').textContent = `₹${product.originalPrice.toFixed(2)}`;
    document.getElementById('modalOriginalPrice').style.display = 'inline';
  } else {
    document.getElementById('modalOriginalPrice').style.display = 'none';
  }
  
  const stockBadge = document.getElementById('modalStock');
  if (product.stock <= 5) {
    stockBadge.textContent = `Only ${product.stock} left!`;
    stockBadge.className = 'stock-badge stock-low';
  } else {
    stockBadge.textContent = 'In Stock';
    stockBadge.className = 'stock-badge stock-available';
  }
  
  document.getElementById('modalBadges').innerHTML = badges.join('');
  document.getElementById('modalRating').innerHTML = `
    <div class="stars">${generateStars(product.rating)}</div>
    <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
  `;
  
  document.getElementById('modalQty').value = modalQty;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
  currentProduct = null;
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  if (currentProduct && modalQty > currentProduct.stock) {
    modalQty = currentProduct.stock;
  }
  document.getElementById('modalQty').value = modalQty;
}

document.getElementById('modalAddCart').addEventListener('click', () => {
  if (currentProduct) {
    addToCart(currentProduct.id, modalQty);
    closeModal();
  }
});

// Close modal on escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCartDrawer();
  }
});

// ===== Wishlist =====
function toggleWishlist(event) {
  event.stopPropagation();
  if (currentProduct) {
    toggleWishlistItem(currentProduct.id);
  }
}

function toggleWishlistFromCard(event, id) {
  event.stopPropagation();
  toggleWishlistItem(id);
  // Re-render to update button state
  applyFilters();
}

function toggleWishlistItem(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  const index = wishlist.findIndex(item => item.id === id);
  
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'error');
  } else {
    wishlist.push(product);
    showToast('Added to wishlist!', 'success');
  }
  
  updateWishlistBadge();
}

function updateWishlistBadge() {
  const count = wishlist.length;
  document.getElementById('wishlistCount').textContent = count;
  document.getElementById('wishlistCount').style.display = count > 0 ? 'flex' : 'none';
}

wishlistBtn.addEventListener('click', () => {
  if (wishlist.length === 0) {
    showToast('Your wishlist is empty', 'error');
  } else {
    showToast(`You have ${wishlist.length} item(s) in your wishlist`, 'success');
  }
});

wishlistBtnMobile.addEventListener('click', (e) => {
  e.preventDefault();
  wishlistBtn.click();
});

// ===== Cart =====
function addToCart(id, quantity = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === id);
  
  if (existingItem) {
    const newQty = existingItem.qty + quantity;
    if (newQty > product.stock) {
      showToast(`Only ${product.stock} available in stock`, 'error');
      existingItem.qty = product.stock;
    } else {
      existingItem.qty = newQty;
      showToast('Cart updated!', 'success');
    }
  } else {
    if (quantity > product.stock) {
      showToast(`Only ${product.stock} available in stock`, 'error');
      quantity = product.stock;
    }
    cart.push({ ...product, qty: quantity });
    showToast('Added to cart!', 'success');
  }
  
  updateCart();
  openCartDrawer();
}

function updateCart() {
  updateCartBadge();
  renderCartItems();
  updateCartSummary();
  updateShippingProgress();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartCount').style.display = count > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  const cartItemsEl = document.getElementById('cartItems');
  
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart">
        <i class="fa-solid fa-cart-shopping"></i>
        <h3>Your cart is empty</h3>
        <p>Add some items to get started</p>
      </div>
    `;
    return;
  }
  
  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.title}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">₹${item.price.toFixed(2)}</div>
        <div class="cart-item-actions">
          <button class="cart-qty-btn" onclick="changeCartQty(${item.id}, -1)">
            <i class="fa-solid fa-minus"></i>
          </button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="cart-qty-btn" onclick="changeCartQty(${item.id}, 1)">
            <i class="fa-solid fa-plus"></i>
          </button>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  
  const product = products.find(p => p.id === id);
  const newQty = item.qty + delta;
  
  if (newQty <= 0) {
    removeFromCart(id);
    return;
  }
  
  if (newQty > product.stock) {
    showToast(`Only ${product.stock} available in stock`, 'error');
    return;
  }
  
  item.qty = newQty;
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
  showToast('Item removed from cart', 'error');
}

function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal >= 2000 ? 0 : 150;
  const total = subtotal + shipping;
  
  document.getElementById('cartSubtotal').textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`;
  document.getElementById('cartTotal').textContent = `₹${total.toFixed(2)}`;
}

function updateShippingProgress() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const threshold = 2000;
  const progress = Math.min((subtotal / threshold) * 100, 100);
  
  const progressFill = document.getElementById('shippingProgress');
  const shippingMessage = document.getElementById('shippingMessage');
  
  progressFill.style.width = `${progress}%`;
  
  if (subtotal >= threshold) {
    shippingMessage.innerHTML = '<i class="fa-solid fa-check"></i> You qualify for free shipping!';
    shippingMessage.style.color = 'var(--success)';
  } else {
    const remaining = threshold - subtotal;
    shippingMessage.innerHTML = `Add ₹${remaining.toFixed(2)} more for free shipping!`;
    shippingMessage.style.color = 'var(--text)';
  }
}

function openCartDrawer() {
  cartDrawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  cartDrawer.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCartDrawer);
cartBtnMobile.addEventListener('click', (e) => {
  e.preventDefault();
  openCartDrawer();
});
closeCartBtn.addEventListener('click', closeCartDrawer);

document.getElementById('continueShopping').addEventListener('click', () => {
  closeCartDrawer();
  scrollToProducts();
});

// ===== Promo Code =====
let appliedPromo = null;

document.getElementById('applyPromo').addEventListener('click', () => {
  const promoInput = document.getElementById('promoCode');
  const code = promoInput.value.trim().toUpperCase();
  
  const validCodes = {
    'SAVE10': 0.10,
    'WELCOME': 0.15,
    'HANDMADE20': 0.20
  };
  
  if (validCodes[code]) {
    appliedPromo = { code, discount: validCodes[code] };
    showToast(`Promo code applied! ${(validCodes[code] * 100)}% off`, 'success');
    updateCartWithPromo();
    promoInput.value = '';
  } else {
    showToast('Invalid promo code', 'error');
  }
});

function updateCartWithPromo() {
  if (!appliedPromo) return;
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discount = subtotal * appliedPromo.discount;
  const shipping = subtotal >= 2000 ? 0 : 150;
  const total = subtotal - discount + shipping;
  
  document.getElementById('discountRow').style.display = 'flex';
  document.getElementById('cartDiscount').textContent = `-₹${discount.toFixed(2)}`;
  document.getElementById('cartTotal').textContent = `₹${total.toFixed(2)}`;
}

// ===== Checkout =====
function checkout() {
  if (cart.length === 0) {
    showToast('Your cart is empty', 'error');
    return;
  }
  
  showToast('Proceeding to checkout...', 'success');
  setTimeout(() => {
    alert('Checkout feature would redirect to payment gateway. This is a demo.');
  }, 1000);
}

// ===== Newsletter =====
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    
    if (email && email.includes('@')) {
      showToast('Thank you for subscribing!', 'success');
      newsletterForm.reset();
    } else {
      showToast('Please enter a valid email', 'error');
    }
  });
}

// ===== Toast Notifications =====
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const toastIcon = toast.querySelector('.toast-icon');
  const toastMessage = toast.querySelector('.toast-message');
  
  toast.className = `toast ${type}`;
  toastMessage.textContent = message;
  
  if (type === 'success') {
    toastIcon.className = 'toast-icon fa-solid fa-circle-check';
  } else {
    toastIcon.className = 'toast-icon fa-solid fa-circle-exclamation';
  }
  
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ===== Utility Functions =====
function scrollToProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ===== Category Click Handlers =====
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', () => {
    const category = card.dataset.category;
    // Filter products by category (you can expand this logic)
    showToast(`Showing ${category} products`, 'success');
    scrollToProducts();
  });
});

// ===== View Toggle =====
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const view = btn.dataset.view;
    if (view === 'list') {
      productGrid.style.gridTemplateColumns = '1fr';
    } else {
      productGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(280px, 1fr))';
    }
  });
});

// ===== Mobile Menu =====
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  alert('Mobile menu would open a slide-out navigation. This is a demo.');
});

// ===== Smooth Scroll for All Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    };
  });
});

// End of app.js  
