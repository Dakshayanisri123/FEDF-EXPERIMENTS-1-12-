import { getCart, getTotal, removeFromCart } from "./cart.js";

export function updateCartUI() {
  const cartContainer = document.getElementById("cart");
  const cartItems = getCart();
  cartContainer.innerHTML = "";

  if (cartItems.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  cartItems.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${item.title} (x${item.quantity}) - ₹${item.price * item.quantity}</span>
      <button data-title="${item.title}">Remove</button>
    `;
    div.querySelector("button").addEventListener("click", () => {
      removeFromCart(item.title);
      updateCartUI();
    });
    cartContainer.appendChild(div);
  });

  const total = document.createElement("h3");
  total.textContent = `Total: ₹${getTotal()}`;
  cartContainer.appendChild(total);
}
