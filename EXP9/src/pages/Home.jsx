import React, { useState, useEffect } from "react";
import BookCard from "../components/BookCard";
import booksData from "../data/books.json";

function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    // Simulate API fetch
    setBooks(booksData);
  }, []);

  return (
    <div className="home-container">
      <h2>Available Books</h2>
      <div className="book-list">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;
