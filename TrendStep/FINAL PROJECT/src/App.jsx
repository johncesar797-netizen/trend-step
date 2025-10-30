import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Product from "./components/Product";
import Cart from "./components/Cart";
import Login from "./components/login";
import Order from "./components/Order";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [cartItems, setCartItems] = useState([]);

  // 🧭 Handle Navbar Navigation
  const handleNavClick = (section, e) => {
    if (e) e.preventDefault();
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🛒 Add Item to Cart
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // 🗑 Remove Item from Cart
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // 🧮 Total Items for Navbar badge
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // 🧭 Hide navbar on contact section (optional)
  const showNavbar = activeSection !== "contact";

  return (
    <div className="app-container">
      {showNavbar && (
        <Navbar cartCount={cartCount} handleNavClick={handleNavClick} />
      )}

      {/* === 🏠 Home Section === */}
      {activeSection === "home" && (
        <section className="hero">
          <div className="hero-text">
            <h1>TrendStep</h1>
            <p>Step into style — explore our premium branded shoes.</p>
            <h2>Elevate Your Every Step</h2>
            <p>
              Discover our latest collection of high-performance, stylish
              footwear.
            </p>
            <button onClick={() => handleNavClick("shop")}>Shop Now</button>
          </div>
        </section>
      )}

      {/* === 🛍️ Shop Section === */}
      {(activeSection === "shop" || activeSection === "products") && (
        <section className="products-section">
          <Product addToCart={addToCart} />
        </section>
      )}

      {/* === 🛒 Cart Section === */}
      {activeSection === "cart" && (
        <section className="cart-section">
          <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
        </section>
      )}

      {/* === 📞 Contact Section === */}
      {activeSection === "contact" && (
        <section className="contact-section">
          <div className="contact-overlay">
            <h2>Contact Us</h2>
            <p>
              <strong>Email:</strong> support@trendstep.com
            </p>
            <p>
              <strong>Phone:</strong> +1 (555) 123-4567
            </p>
            <p>
              <strong>Address:</strong> 123 TrendStep Lane, Fashion City, NY 10001
            </p>
            <p>
              <strong>Business Hours:</strong> Mon - Fri: 9 AM – 6 PM
            </p>
            <p>
              <strong>Website:</strong>{" "}
              <a
                href="https://trendstep.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.trendstep.com
              </a>
            </p>
            <button onClick={() => handleNavClick("home")}>Back to Home</button>
          </div>
        </section>
      )}

      {/* === 🔐 Login Section === */}
      {activeSection === "login" && (
        <section className="login-section">
          <Login />
        </section>
      )}

      {/* === 📦 Order Section === */}
      {activeSection === "order" && (
        <section className="order-section">
          <Order />
        </section>
      )}
    </div>
  );
}

export default App;
