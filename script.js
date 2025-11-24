// Product data
const products = [
  {
    id: 1,
    name: "Smart Watch",
    price: 120,
    img: "https://via.placeholder.com/400",
    desc: "A modern smartwatch with heart-rate monitor, GPS, sleep tracker, notifications and long battery life."
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 80,
    img: "https://via.placeholder.com/400",
    desc: "High-quality wireless headphones with noise cancellation, premium bass and 30h battery life."
  },
  {
    id: 3,
    name: "Gaming Keyboard",
    price: 60,
    img: "https://via.placeholder.com/400",
    desc: "RGB backlit mechanical keyboard with blue switches, ergonomic wrist support and fast response."
  }
];

// Update navbar cart badge
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById("cartCount").innerText = count || "";
}

// Add item to cart
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id == id);

  const existing = cart.find(item => item.id == id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  alert("Item added to cart!");
}

// Load product details
function loadProductDetails() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = products.find(p => p.id == id);

  if (!product) return;

  document.getElementById("productDetails").innerHTML = `
    <div class="col-md-6">
      <img src="${product.img}" class="img-fluid rounded-4 shadow-lg">
    </div>
    <div class="col-md-6">
      <h2 class="fw-bold">${product.name}</h2>
      <h4 class="text-success">$${product.price}</h4>
      <p class="mt-3 text-muted">${product.desc}</p>
      <button onclick="addToCart(${product.id})" class="btn btn-primary rounded-pill px-4 mt-3">
        Add to Cart
      </button>
    </div>
  `;
}

// Load cart items
function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML = "<p class='text-center fw-bold fs-4 mt-3'>Your cart is empty.</p>";
    return;
  }

  container.innerHTML = cart
    .map(
      (item, index) => `
      <div class="card mb-4 shadow-lg border-0 rounded-4 cart-item">

        <div class="row g-0 align-items-center p-3">

          <div class="col-md-3 text-center">
            <img src="${item.img}" class="img-fluid rounded-4 shadow-sm cart-item-img">
          </div>

          <div class="col-md-4">
            <h4 class="fw-bold">${item.name}</h4>
            <p class="text-muted small">${item.desc}</p>
            <p class="fw-bold text-primary">$${item.price}</p>
          </div>

          <div class="col-md-2 text-center">
            <p class="fw-bold mb-2">Quantity</p>
            <button class="btn btn-sm btn-dark rounded-circle" onclick="changeQty(${index}, -1)">–</button>
            <span class="mx-2 fw-bold">${item.quantity}</span>
            <button class="btn btn-sm btn-dark rounded-circle" onclick="changeQty(${index}, 1)">+</button>
          </div>

          <div class="col-md-3 text-end">
            <p class="fw-bold text-success">Subtotal: $${item.price * item.quantity}</p>
          </div>

        </div>
      </div>
    `
    )
    .join("");

  updateTotals();
}

function changeQty(index, value) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart[index].quantity += value;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartBadge();
}

function updateTotals() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  document.getElementById("cartTotal").innerText = total;
}

function clearCart() {
  localStorage.removeItem("cart");
  updateCartBadge();
  window.location.href = "index.html";
}

// Auto-run functions
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();

  if (location.pathname.includes("product.html")) loadProductDetails();
  if (location.pathname.includes("cart.html")) loadCart();
});
