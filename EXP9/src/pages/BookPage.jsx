import React from "react";
import { useParams, Link } from "react-router-dom";
import books from "../data/books.json";
import BookDetail from "../components/BookDetail";

function BookPage() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="not-found">
        <h2>Book not found!</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="book-detail-page">
      <BookDetail book={book} />
      <Link to="/" className="back-link">
        ⬅ Back to Home
      </Link>
    </div>
  );
}

export default BookPage;
