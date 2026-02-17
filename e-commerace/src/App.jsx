import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import FavoritesPanel from "./components/Favorites/FavoritesPanel";

function App() {
  const [favorites, setFavorites] = useState([]);
  const [isFavOpen, setIsFavOpen] = useState(false);

  // ----- FAVORITE ADD/REMOVE -----
  const toggleFavorite = (product) => {
    const exists = favorites.find((item) => item.id === product.id);

    if (exists) {
      setFavorites(favorites.filter((item) => item.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  return (
    <>
      {/* HEADER */}
      <Header openFavorites={() => setIsFavOpen(true)} />

      {/* ROUTES */}
      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <HomePage
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />

        {/* CART */}
        <Route path="/cart" element={<CartPage />} />

        {/* LOGIN */}
        <Route path="/login" element={<LoginPage />} />

        {/* FOOTER LINKS PAGES (placeholder) */}
        <Route path="/products" element={<h1>Products Page</h1>} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} />
      </Routes>

      {/* FAVORITES PANEL */}
      <FavoritesPanel
        isOpen={isFavOpen}
        closePanel={() => setIsFavOpen(false)}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default App;
