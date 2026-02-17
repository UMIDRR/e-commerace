import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";

function Header({ openFavorites }) {
  return (
    <header className="header">

      <Link to="/" className="header-left">
        <div className="logo">
          <img
            src="https://i.ibb.co/v6YXv5p7/photo-2025-09-23-23-07-27.jpg"
            alt="CodeRise Logo"
            className="logo-img"
          />
        </div>
        <span className="brand-name">CodeRise</span>
      </Link>

      <div className="header-right">
        <Link to="/login"><FaUser className="icon" /></Link>

        <button className="icon-btn" onClick={openFavorites}>
          <FaHeart className="icon" />
        </button>

        <Link to="/cart"><FaShoppingCart className="icon" /></Link>
      </div>

    </header>
  );
}


export default Header;
