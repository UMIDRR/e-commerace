import React from "react";
import "./ProductCard.css";
import { FaHeart } from "react-icons/fa";

function ProductCard({
  id,
  image,
  category,
  title,
  description,
  price,
  badge,
  addToCart,       // <-- əlavə etdik
  toggleFavorite,  // optional
  isFavorite,      // optional
}) {
  const handleAddToCart = () => {
    if (addToCart) {
      addToCart({ id, title, price, image, category });
    }
  };

  const handleToggleFavorite = () => {
    if (toggleFavorite) {
      toggleFavorite({ id, title, price, image, category });
    }
  };

  return (
    <div className="product-card">
      {/* Ürək ikonu (sol yuxarı) */}
      <button
        type="button"
        className="favorite-btn"
        onClick={handleToggleFavorite}
      >
        <FaHeart color={isFavorite ? "red" : "#bbb"} size={18} />
      </button>

      {/* Şəkil + badge */}
      <div
        className="product-image"
        style={{ backgroundImage: `url(${image})` }}
      >
        {badge && (
          <span className={`product-badge ${badge.toLowerCase()}`}>
            {badge}
          </span>
        )}
      </div>

      {/* Məhsul məlumatları */}
      <div className="product-info">
        <div className="product-category">{category}</div>
        <h3 className="product-title">{title}</h3>
        <p className="product-desk">{description}</p>

        <div className="product-footer">
          <span className="price">${price}</span>

          <button
            type="button"
            className="add-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
