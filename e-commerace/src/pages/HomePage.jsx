import React, { useState } from "react";
import "./HomePage.css";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero/Hero";

function HomePage({ favorites, toggleFavorite }) {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const products = [
    {
      id: 1,
      image: "https://i.postimg.cc/d0DHcFMP/Screenshot-2025-11-25-013735.png",
      category: "Hotel ",
      title: "Hotel System Site",
      description:
        "A modern single-hotel presentation website built with React, CSS and TailwindCSS. Includes elegant UI sections for rooms, amenities, gallery and contact. Backend powered by Node.js, Express.js and MongoDB for dynamic content management.",
      price: 700,
      badge: "Best",
    },
    {
      id: 2,
      image: "https://i.postimg.cc/52QYhKPn/Screenshot-2025-11-25-223116.png",
      category: "Hotel Reserv",
      title: "Hotel Reservation Sytem Site",
      description:
        "A modern hotel reservation platform built with React. Users can browse, filter, and book rooms. Includes an admin panel for managing hotels and rooms. Backend is powered by Node.js, Express.js, and MongoDB for real-time data interaction.",
      price: 3500,
      badge: "New",
    },
    {
      id: 3,
      image: "https://i.postimg.cc/VLfQxPdK/Screenshot-2025-11-29-222138.png",
      category: "Cinema",
      title: "Cinema Site",
      description:
        "A modern and interactive movie browsing application built with React. Users can explore trending titles, search movies, and view detailed information.This site Front en stucture using HTML,Tailwind/Css,JavaScript",
      price: 350,
      badge: "Popular",
    },
  ];

  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div>
      <Hero />

      <div className="products-grid">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            {...item}
            addToCart={addToCart}
            toggleFavorite={toggleFavorite}
            isFavorite={favorites.some((p) => p.id === item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
