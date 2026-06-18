/* =========================================
   CART LOGIC
   This single file is loaded by BOTH pages.
   Functions check "does the element I need
   exist on this page?" before doing their
   work, so the same file safely does nothing
   on the page it doesn't apply to.

   The cart itself is stored in the browser's
   localStorage, which is just a small storage
   box built into the browser that keeps data
   even after you close or reload the page.
   That's how the homepage and cart page can
   "talk" to each other.
========================================= */

/* =========================================
   CART LOGIC
   This single file is loaded by BOTH pages.
   Functions check "does the element I need
   exist on this page?" before doing their
   work, so the same file safely does nothing
   on the page it doesn't apply to.

   The cart itself is stored in the browser's
   localStorage, which is just a small storage
   box built into the browser that keeps data
   even after you close or reload the page.
   That's how the homepage and cart page can
   "talk" to each other.
========================================= */

const CART_KEY = "myShopCart";

/* ---- Basic cart storage helpers ---- */

function getCart() {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
  // cart looks like: [{ id: 1, qty: 2 }, { id: 3, qty: 1 }]
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
  updateCartBadge();
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  renderCartPage();
  updateCartBadge();
}

function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart(cart);
  renderCartPage();
  updateCartBadge();
}

/* ---- Cart icon badge (shown on both pages) ---- */

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;

  const totalItems = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? "inline-flex" : "none";
}

/* ---- Homepage: build the product grid ---- */

function renderProductGrid() {
  const grid = document.getElementById("product-grid");
  if (!grid) return; // we're not on the homepage, do nothing

  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <button class="add-btn" data-id="${product.id}">Add to Cart</button>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-id"), 10);
      addToCart(id);

      // quick visual feedback on the button itself
      const originalText = btn.textContent;
      btn.textContent = "Added ✓";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 700);
    });
  });
}

/* ---- Cart page: list items + totals ---- */

function renderCartPage() {
  const container = document.getElementById("cart-items");
  if (!container) return; // we're not on the cart page, do nothing

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-msg">Your cart is empty. <a href="index.html">Continue shopping</a>.</p>`;
  } else {
    container.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return "";
      return `
        <div class="cart-row">
          <div class="cart-row-image">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="cart-row-info">
            <h4>${product.name}</h4>
            <p>${product.description}</p>
            <p class="unit-price">$${product.price.toFixed(2)} each</p>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" data-action="decrease" data-id="${product.id}">-</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
          </div>
          <div class="line-total">$${(product.price * item.qty).toFixed(2)}</div>
          <button class="remove-btn" data-id="${product.id}" aria-label="Remove item">✕</button>
        </div>
      `;
    }).join("");

    container.querySelectorAll(".qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"), 10);
        const delta = btn.getAttribute("data-action") === "increase" ? 1 : -1;
        changeQty(id, delta);
      });
    });

    container.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        removeFromCart(parseInt(btn.getAttribute("data-id"), 10));
      });
    });
  }

  updateSummary();
}

function updateSummary() {
  const subtotalEl = document.getElementById("summary-subtotal");
  if (!subtotalEl) return; // we're not on the cart page

  const cart = getCart();
  let subtotal = 0;
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (product) subtotal += product.price * item.qty;
  });

  const shipping = subtotal > 0 ? 5.00 : 0; // flat shipping fee, just for demonstration
  const total = subtotal + shipping;

  document.getElementById("summary-subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("summary-shipping").textContent = `$${shipping.toFixed(2)}`;
  document.getElementById("summary-total").textContent = `$${total.toFixed(2)}`;

  const payBtn = document.getElementById("pay-now-btn");
  if (payBtn) payBtn.disabled = cart.length === 0;
}

/* ---- Pay Now button (cart page only) ---- */

function setUpPayNow() {
  const payBtn = document.getElementById("pay-now-btn");
  if (!payBtn) return;

  payBtn.addEventListener("click", () => {
    if (getCart().length === 0) return;
    alert("Thank you! Your payment was successful.");
    saveCart([]);
    renderCartPage();
    updateCartBadge();
  });
}

/* ---- Run everything once the page has loaded ---- */

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();   // both pages
  renderProductGrid(); // only does something on index.html
  renderCartPage();     // only does something on cart.html
  setUpPayNow();         // only does something on cart.html
});