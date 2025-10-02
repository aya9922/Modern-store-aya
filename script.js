// قائمة المنتجات
const products = [
  { id: 1, title: 'iPhone 17 Pro', price: 1800, desc: 'Innovative design for superior performance and long battery life.', img: 'assets/images/iphone_17pro.jpg' , rating: 7.9 },
  { id: 2, title: 'iPhone Air', price: 1000, desc: 'The thinnest iPhone ever.', img: 'assets/images/iphone_air.jpg' , rating: 7.2 },
  { id: 3, title: 'iPhone 17', price: 900, desc: 'Even more durable.', img: 'assets/images/iphone_17__ck7zzemcw37m_large_2x.jpg' , rating: 6.8 },
  { id: 4, title: 'iPhone 16', price: 700, desc: 'Amazing performance.', img: 'assets/images/iphone_16__drr03yfz644m_large_2x.jpg' , rating: 5.9 },
  { id: 5, title: 'iPhone 16e', price: 650, desc: 'Whatever you like.', img: 'assets/images/iphone_16e__dar81seif0cy_large_2x.jpg' , rating: 5.3 },
  { id: 6, title: 'iPhone 16', price: 750, desc: 'Including price.', img: 'assets/images/iphone16-digitalmat-gallery-3-202409.jpg' }

];

// عناصر الواجهة
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('search');

// تحميل السلة من التخزين المحلي
let cart = JSON.parse(localStorage.getItem('ms_cart') || '[]');

// حفظ السلة
function saveCart() {
  localStorage.setItem('ms_cart', JSON.stringify(cart));
  renderCart();
}

// عرض المنتجات
function renderProducts(list) {
  productsGrid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <div class="price">${p.price.toFixed(2)} $</div>
      <div class="actions">
        <button class="btn ghost view">عرض</button>
        <button class="btn primary add" data-id="${p.id}">أضف</button>
      </div>
    `;
    card.querySelector('.add').addEventListener('click', (e) => {
      const id = +e.currentTarget.dataset.id;
      addToCart(id, 1);
      e.currentTarget.classList.add('pulse');
      setTimeout(() => e.currentTarget.classList.remove('pulse'), 400);
    });
    card.querySelector('.view').addEventListener('click', () => openModal(p));
    productsGrid.appendChild(card);
  });
}

// إضافة إلى السلة
function addToCart(id, qty = 1) {
  const item = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: item.id, title: item.title, price: item.price, img: item.img, qty: qty });
  }
  saveCart();
  cartBtn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 300 });
}

// عرض السلة
function renderCart() {
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p style="color:var(--muted)">السلة فارغة</p>';
    cartCount.textContent = '0';
    cartTotal.textContent = '0.00 $';
    return;
  }
  let total = 0;
  cart.forEach(ci => {
    total += ci.price * ci.qty;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${ci.img}" alt="${ci.title}" />
      <div class="meta">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${ci.title}</strong>
          <button class="remove" data-id="${ci.id}">✖</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;margin-top:6px">
          <input class="qty" data-id="${ci.id}" type="number" min="1" value="${ci.qty}" style="width:64px;padding:6px;border-radius:6px;border:1px solid #e6e9ef" />
          <div style="margin-left:auto">${(ci.price * ci.qty).toFixed(2)} $</div>
        </div>
      </div>
    `;
    el.querySelector('.remove').addEventListener('click', (e) => {
      removeFromCart(+e.currentTarget.dataset.id);
    });
    el.querySelector('.qty').addEventListener('change', (e) => {
      const id = +e.currentTarget.dataset.id;
      const v = Math.max(1, +e.currentTarget.value);
      const it = cart.find(x => x.id === id);
      if (it) {
        it.qty = v;
        saveCart();
      }
    });
    cartItemsContainer.appendChild(el);
  });
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
  cartTotal.textContent = total.toFixed(2) + ' $';
}

// إزالة من السلة
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
}

// فتح/إغلاق السلة
cartBtn.addEventListener('click', () => {
  cartSidebar.classList.add('open');
  cartSidebar.setAttribute('aria-hidden', 'false');
});
closeCart.addEventListener('click', () => {
  cartSidebar.classList.remove('open');
  cartSidebar.setAttribute('aria-hidden', 'true');
});

// الدفع الوهمي
document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (!localStorage.getItem("ms_logged")) {
    alert("يرجى تسجيل الدخول أولاً لإتمام عملية الشراء.");
    window.location.href = "login.html";
    return;
  }
  if (cart.length === 0) {
    alert("السلة فارغة!");
    return;
  }
  alert("تمّت المحاكاة: سيتم إرسال رابط التحميل/الدفع (وهمي) — شكراً!");
  cart = [];
  saveCart();
  cartSidebar.classList.remove("open");
});

// عرض المنتجات والسلة عند التحميل
renderProducts(products);
renderCart();

// فلترة المنتجات
searchInput.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) renderProducts(products);
  else renderProducts(products.filter(p => (p.title + ' ' + p.desc).toLowerCase().includes(q)));
});

// منطق المودال
const modal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalImg = document.getElementById('modalImg');
const modalQty = document.getElementById('modalQty');
const modalAdd = document.getElementById('modalAdd');
const closeModalBtn = document.getElementById('closeModal');

function openModal(p) {
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = p.price.toFixed(2) + ' $';
  modalImg.src = p.img;
  modalQty.value = 1;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  modalAdd.onclick = () => {
    addToCart(p.id, Math.max(1, +modalQty.value));
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  };
}
closeModalBtn.addEventListener('click', () => {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }
});

// تبديل الثيم
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('ms_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
const savedTheme = localStorage.getItem('ms_theme');
if (savedTheme === 'dark') document.body.classList.add('dark');

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navBar = document.querySelector('.nav-bar');
if (hamburger && navBar) {
  hamburger.addEventListener('click', () => {
    const open = navBar.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // close nav when a link is clicked
  navBar.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navBar.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // close when clicking outside
  document.addEventListener('click', (e) => {
    if (!navBar.contains(e.target) && !hamburger.contains(e.target)) {
      navBar.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

