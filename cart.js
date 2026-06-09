let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

function renderCart() {
  if (cart.length === 0) {
    container.innerHTML = "<h2>Cart is empty</h2>";
    totalEl.innerText = "";
    return;
  }

  let total = 0;

  container.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    total += product.price * item.qty;

    return `
      <div class="cart-item">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>

        <button onclick="changeQty(${item.id}, -1)">-</button>
        ${item.qty}
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;
  }).join("");

  totalEl.innerText = "Total: ₹" + total;
}

function changeQty(id, change) {
  const index = cart.findIndex(i => i.id === id);

  if (index !== -1) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();