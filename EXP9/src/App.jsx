import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import BookPage from "./pages/BookPage.jsx";

function App() {
  return (
    <Router>
      <div className="app-container">
        <h1 className="app-title">📚 Book Explorer</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book/:id" element={<BookPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
