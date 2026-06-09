const container = document.getElementById("products");
const search = document.getElementById("search");
const range = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

let filteredProducts = [...products];

// 🔥 Render products (optimized)
function displayProducts(items) {
  container.innerHTML = items.map(p => `
    <div class="card" onclick="goToProduct(${p.id})">
      <img src="${p.image}" loading="lazy" />
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="event.stopPropagation(); addToCart(${p.id})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

// 🔍 Filter logic (combined)
function filterProducts() {
  const text = search.value.toLowerCase();
  const maxPrice = parseInt(range.value);

  filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(text) &&
    p.price <= maxPrice
  );

  displayProducts(filteredProducts);
}

// 🎯 Event listeners
search.addEventListener("input", filterProducts);

range.addEventListener("input", () => {
  priceValue.innerText = range.value;
  filterProducts();
});

// 🔗 Navigation
function goToProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

// 🛒 CART SYSTEM (optimized)
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const index = cart.findIndex(i => i.id === id);

  if (index !== -1) {
    cart[index].qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// 🔢 Cart Count
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce((sum, item) => sum + item.qty, 0);

  document.getElementById("cart-count").innerText = total;
}

// 🚀 Init
displayProducts(products);
updateCartCount();