const container = document.getElementById("product-details");

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

const product = products.find(p => p.id === id);

if (!product) {
  container.innerHTML = "<h2>Product not found</h2>";
}

let qty = 1;

function render() {
  container.innerHTML = `
    <div class="product-container">
      <img src="${product.image}" />
      <div>
        <h2>${product.name}</h2>
        <p>₹${product.price}</p>

        <div>
          <button onclick="changeQty(-1)">-</button>
          <span id="qty">${qty}</span>
          <button onclick="changeQty(1)">+</button>
        </div>

        <button onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `;
}

function changeQty(change) {
  qty = Math.max(1, qty + change);
  document.getElementById("qty").innerText = qty;
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let item = cart.find(i => i.id === id);

  if (item) {
    item.qty += qty;
  } else {
    cart.push({ id, qty });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

render();