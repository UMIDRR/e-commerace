import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { FaInstagram, FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* BRAND */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img 
              src="https://i.ibb.co/v6YXv5p7/photo-2025-09-23-23-07-27.jpg"
              alt="CodeRise Logo"
              className="footer-logo-img"
            />
          </div>

          <h3 className="footer-title">CodeRise</h3>
          <p className="footer-desc">
            Premium web templates & digital products for developers.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Links</h4>
          
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* SOCIAL */}
        <div className="footer-social">
          <h4>Follow us</h4>
          <div className="social-icons">
            
            <a 
              href="https://instagram.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon"
            >
              <FaInstagram />
            </a>

            <a 
              href="https://twitter.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon"
            >
              <FaTwitter />
            </a>

            <a 
              href="https://github.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon"
            >
              <FaGithub />
            </a>

            <a 
              href="https://linkedin.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon"
            >
              <FaLinkedin />
            </a>

          </div>
        </div>

      </div>

      <p className="footer-copy">© 2025 CodeRise. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
