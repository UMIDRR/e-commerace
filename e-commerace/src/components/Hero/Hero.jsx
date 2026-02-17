import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title">
          Premium Sites <br /> Buy and grow your business 
        </h1>

        <p className="hero-subtitle">
          Discover professional sites carefully crafted for developers & designers.
        </p>

        <button className="hero-btn">Explore Products</button>
      </div>
    </section>
  );
}

export default Hero;
