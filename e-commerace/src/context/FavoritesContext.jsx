import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // ---- FAVORITE ƏLAVƏ ET ----
  const addToFavorites = (product) => {
    const exist = favorites.find((item) => item.id === product.id);

    if (!exist) {
      setFavorites([...favorites, product]);
    }
  };

  // ---- FAVORITEDƏN SİL ----
  const removeFromFavorites = (id) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
  };

  // ---- FAVORITEDƏ VAR? ----
  const isFavorite = (id) => {
    return favorites.some((item) => item.id === id);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
