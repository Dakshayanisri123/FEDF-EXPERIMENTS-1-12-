import { loadBooks, displayBooks } from "./bookList.js";
import { addToCart } from "./cart.js";
import { updateCartUI } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  const books = loadBooks();

  displayBooks(books, (book) => {
    addToCart(book);
    updateCartUI();
  });

  updateCartUI();
});
