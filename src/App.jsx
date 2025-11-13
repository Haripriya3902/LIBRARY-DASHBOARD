import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import AddBookPage from "./pages/AddBookPage";
import ViewBooksPage from "./pages/ViewBooksPage";
import Logout from "./pages/Logout";
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
 const [books, setBooks] = useState([
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", year: 1988 },
  { id: 2, title: "Atomic Habits", author: "James Clear", category: "Non-Fiction", year: 2018 },
  { id: 3, title: "Harry Potter", author: "J.K. Rowling", category: "Fantasy", year: 1997 },
  { id: 4, title: "The Psychology of Money", author: "Morgan Housel", category: "Non-Fiction", year: 2020 },
  { id: 5, title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", year: 1988 },
  { id: 6, title: "Steve Jobs", author: "Walter Isaacson", category: "Biography", year: 2011 },
  { id: 7, title: "Sherlock Holmes", author: "Arthur Conan Doyle", category: "Mystery", year: 1892 },
]);


  const navigate = useNavigate();

  // ✅ Handle Login
  const handleLogin = (email, password) => {
    if (email === "rasakatlaharipriya@gmail.com" && password === "Haripriya@3902") {
      setIsLoggedIn(true);
      navigate("/home");
    } else {
      alert(" You may have entered the wrong email address or password or your account might be locked.");
    }
  };

  // ✅ Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/");
  };

  // ✅ Add/Delete Books
  const addBook = (newBook) => setBooks([...books, newBook]);
  const deleteBook = (id) => setBooks(books.filter((book) => book.id !== id));

  return (
    <>
      {/* ✅ Wrap everything in a fragment to avoid JSX adjacent error */}
      <Routes>
        <Route path="/" element={<SignIn onLogin={handleLogin} />} />
        <Route
          path="/home"
          element={
            isLoggedIn ? (
              <Home books={books} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/add-book"
          element={
            isLoggedIn ? <AddBookPage onAddBook={addBook} /> : <Navigate to="/" replace />
          }
        />
        <Route
          path="/view-books"
          element={
            isLoggedIn ? (
              <ViewBooksPage books={books} onDeleteBook={deleteBook} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route 
          path="/signup" 
          element={
          <Signup />} 
          />

        <Route
          path="/logout"
          element={
            isLoggedIn ? <Logout onLogout={handleLogout} /> : <Navigate to="/" replace />
          }
        />
        {/* ✅ Forgot password route goes INSIDE Routes */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </>
  );
}

export default App;
