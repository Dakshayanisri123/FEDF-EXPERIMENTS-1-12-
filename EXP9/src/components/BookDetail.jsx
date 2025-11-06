import React from "react";

function BookDetail({ book }) {
  return (
    <div className="book-detail">
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Description:</strong> {book.description}</p>
      <p><strong>Rating:</strong> ⭐ {book.rating}/5</p>
    </div>
  );
}

export default BookDetail;
