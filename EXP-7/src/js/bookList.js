import books from "../data/books.json";

export function loadBooks() {
  return books;
}

export function displayBooks(books, addToCartCallback) {
  const container = document.getElementById("book-list");
  container.innerHTML = "";

  books.forEach((book, index) => {
    const bookDiv = document.createElement("div");
    bookDiv.classList.add("book");

    bookDiv.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Price:</strong> ₹${book.price}</p>
      <p><strong>Status:</strong> ${book.availability}</p>
      <button ${book.availability === "Out of Stock" ? "disabled" : ""} data-index="${index}">
        Add to Cart
      </button>
    `;

    const btn = bookDiv.querySelector("button");
    btn.addEventListener("click", () => addToCartCallback(book));
    container.appendChild(bookDiv);
  });
}
