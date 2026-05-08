let cart = JSON.parse(localStorage.getItem('iphone_cart') || '[]');


function saveCart() {
  localStorage.setItem('iphone_cart', JSON.stringify(cart));
}


function addToCart(btn) {
  const product = btn.closest('.product');
  const name    = product.dataset.name;
  const price   = parseInt(product.dataset.price, 10);
  const img     = product.dataset.img;


  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, img, qty: 1 });
  }

  saveCart();
  updateBadge();
  renderCart();
  showToast(name + ' добавлен в корзину');


  btn.textContent = '✓ ДОБАВЛЕНО';
  btn.style.backgroundColor = '#28a745';
  setTimeout(() => {
    btn.textContent = 'КУПИТЬ';
    btn.style.backgroundColor = '';
  }, 1500);
}


function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
  saveCart();
  updateBadge();
  renderCart();
}


function changeQty(name, delta) {
  const item = cart.find(i => i.name === name);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    removeItem(name);
    return;
  }

  saveCart();
  updateBadge();
  renderCart();
}


function clearCart() {
  cart = [];
  saveCart();
  updateBadge();
  renderCart();
}



function updateBadge() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('cartBadge');

  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? 'flex' : 'none';
}


function renderCart() {
  const container = document.getElementById('cartItems');
  const footer    = document.getElementById('cartFooter');
  const totalEl   = document.getElementById('cartTotal');


  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Корзина пуста</p>';
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';


  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">${formatPrice(item.price)} ₽</p>
        <div class="qty-controls">
          <button onclick="changeQty('${item.name}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty('${item.name}', 1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeItem('${item.name}')">✕</button>
    </div>
  `).join('');


  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  totalEl.textContent = formatPrice(total);
}



function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}



function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function formatPrice(n) {
  return n.toLocaleString('ru-RU');
}


updateBadge();
renderCart();
