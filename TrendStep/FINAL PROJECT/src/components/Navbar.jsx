import React from "react";
import "./Navbar.css";

const Navbar = ({ cartCount, handleNavClick }) => {
  return (
    <nav className="navbar">
      {/* 🔰 Logo */}
      <div className="nav-logo" onClick={() => handleNavClick("home")}>
        TrendStep
      </div>

      {/* 🔗 Navigation Links */}
      <ul className="nav-links">
        <li>
          <a href="#" onClick={(e) => handleNavClick("home", e)}>Home</a>
        </li>

        <li>
          <a href="#" onClick={(e) => handleNavClick("shop", e)}>Shop</a>
        </li>

        <li>
          {/* 🛒 Cart link with live count */}
          <a href="#" onClick={(e) => handleNavClick("cart", e)} className="cart-link">
            🛒 Cart
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </a>
        </li>

        <li>
          <a href="#" onClick={(e) => handleNavClick("contact", e)}>Contact</a>
        </li>

        <li>
          <a href="#" onClick={(e) => handleNavClick("login", e)}>Login</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
