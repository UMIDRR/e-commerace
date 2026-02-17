import React from "react";
import "./FavoritesPanel.css";
import { FaHeart, FaTimes } from "react-icons/fa";

function FavoritesPanel({ isOpen, closePanel, favorites, toggleFavorite }) {
  return (
    <>
      <div
        className={`overlay ${isOpen ? "show" : ""}`}
        onClick={closePanel}
      ></div>

      <div className={`favorites-panel ${isOpen ? "open" : ""}`}>
        
        {/* Panel Header */}
        <div className="panel-header">
          <h2>Seçilmişlər</h2>
          <button className="close-btn" onClick={closePanel}>
            <FaTimes size={20} />
          </button>
        </div>

        {favorites.length === 0 && (
          <p className="empty-text">Favorit məhsul yoxdur ❤️</p>
        )}

        <div className="favorites-list">
          {favorites.map((item) => (
            <div className="fav-item" key={item.id}>
              <div>
                <h3>{item.title}</h3>
                <p>${item.price}</p>
              </div>

              <button
                className="remove-fav-btn"
                onClick={() => toggleFavorite(item)}
              >
                <FaHeart color="red" size={18} />
              </button>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default FavoritesPanel;
