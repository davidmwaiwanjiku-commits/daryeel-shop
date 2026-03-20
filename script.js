// ================================
// David Store JS
// ================================

let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== FETCH PRODUCTS =====
fetch("products.json") // make sure this path is correct
  .then(res => res.json())
  .then(data => {
    allProducts = data;

    // Main page
    if(document.getElementById("products")) renderProducts('all');

    // Product page
    if(document.getElementById("product-details")) loadProductPage();

    // Cart page
    if(document.getElementById("cart-items")) loadCartPage();

    updateCartCount();
  });

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all') {
  const container = document.getElementById("products");
  if(!container) return;

  let list = allProducts;
  if(filter !== 'all') list = allProducts.filter(p => p.category === filter);

  let output = '';
  list.forEach(p => {
    output += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>KES ${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
        <button onclick="openProduct(${p.id})">View</button>
      </div>
    `;
  });

  container.innerHTML = output;
}

// ===== FILTER PRODUCTS =====
function filterProducts(category) {
  renderProducts(category);
}

// ===== SEARCH PRODUCTS =====
function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const suggestions = allProducts.filter(p => p.name.toLowerCase().includes(input));
  let sugHTML = "";
  suggestions.forEach(p => {
    sugHTML += `<div onclick="openProduct(${p.id})">${p.name}</div>`;
  });
  document.getElementById("suggestions").innerHTML = sugHTML;
}

// ===== OPEN PRODUCT PAGE =====
function openProduct(id) {
  const product = allProducts.find(p => p.id === id);
  if(!product) return;
  localStorage.setItem("selectedProduct", JSON.stringify(product));
  window.location.href = "product.html";
}

// ===== LOAD PRODUCT PAGE =====
function loadProductPage() {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));
  if(!product) return;

  document.getElementById("product-details").innerHTML = `
    <img src="${product.image}" id="main-image" class="main-image">
    <div class="gallery"></div>
    <h2>${product.name}</h2>
    <p class="price">KES ${product.price}</p>
    <p><b>Category:</b> ${product.category}</p>
    <p>${product.description || ''}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
    <a id="whatsapp-buy" class="whatsapp-btn">💬 Order on WhatsApp</a>
    <a href="cart.html" class="view-cart-btn">🛍 View Cart</a>
  `;

  const message = `Hi, I want to order ${product.name} for KES ${product.price}`;
  document.getElementById("whatsapp-buy").href =
    "https://wa.me/254759225519?text=" + encodeURIComponent(message);

  loadRelatedProducts(product);
}

// ===== RELATED PRODUCTS =====
function loadRelatedProducts(product) {
  const container = document.getElementById("related-products");
  if(!container) return;

  let related = allProducts.filter(p => p.category === product.category && p.id !== product.id);
  related.sort(() => 0.5 - Math.random());
  related = related.slice(0, 4);

  let output = '';
  related.forEach(p => {
    output += `
      <div class="related-card" onclick="openProduct(${p.id})">
        <img src="${p.image}">
        <h4>${p.name}</h4>
        <p class="related-price">KES ${p.price}</p>
      </div>
    `;
  });

  container.innerHTML = output || 'No related products';
}

// ===== ADD TO CART =====
function addToCart(id) {
  const product = allProducts.find(p => p.id === id);
  if(!product) return;

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${product.name} added to cart`);
}

// ===== CART COUNT =====
function updateCartCount() {
  const count = cart.length;
  const cartCounter = document.getElementById("cart-count");
  if(cartCounter) cartCounter.innerText = count;
}

// ===== LOAD CART PAGE =====
function loadCartPage() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  let output = '';
  let total = 0;

  cartItems.forEach((item,index) => {
    output += `
      <div class="cart-item">
        <img src="${item.image}" class="cart-img">
        <h3>${item.name}</h3>
        <p>KES ${item.price}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
    total += Number(item.price);
  });

  document.getElementById("cart-items").innerHTML = output;
  document.getElementById("total").innerText = "Total: KES " + total;

  let message = "Hello I want to order:\n";
  cartItems.forEach(item => message += `${item.name} - KES ${item.price}\n`);
  message += `\nTotal: KES ${total}`;
  document.getElementById("checkout").href =
    "https://wa.me/254759225519?text=" + encodeURIComponent(message);
}

// ===== REMOVE CART ITEM =====
function removeItem(index) {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cartItems));
  cart = cartItems;
  loadCartPage();
  updateCartCount();
  showToast(`Item removed from cart`);
}

// ===== ADMIN PAGE =====
function addProduct() {
  const product = {
    id: Date.now(),
    name: document.getElementById("name").value,
    price: document.getElementById("price").value,
    category: document.getElementById("category").value,
    image: document.getElementById("image").value,
    description: document.getElementById("description").value
  };
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.push(product);
  localStorage.setItem("products", JSON.stringify(products));
  showToast(`${product.name} added to store`);
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
  let toast = document.getElementById("toast");
  if(!toast){
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.style.display = "block";
  toast.style.opacity = 1;
  setTimeout(() => {
    toast.style.opacity = 0;
    setTimeout(() => { toast.style.display = "none"; }, 300);
  }, 2000);
}

// ===== INITIALIZE =====
updateCartCount();
if(document.getElementById("product-details")) loadProductPage();
if(document.getElementById("cart-items")) loadCartPage();
function showToast(message) {
  let toast = document.getElementById("toast");
  if(!toast){
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}