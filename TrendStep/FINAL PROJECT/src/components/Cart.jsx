import React from 'react';
import './Cart.css'; // You can define styles here

const Cart = ({ cartItems, removeFromCart }) => {
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.src} alt={item.description} className="cart-item-image" />
            <div className="cart-item-details">
              <p className="cart-item-desc">{item.description}</p>
              <p className="cart-item-price">Price: ₹{item.price}</p>
              <p className="cart-item-qty">Quantity: {item.quantity}</p>

              {/* ✅ Unique Remove from Cart Button */}
              <button
                className="remove-from-cart-btn"
                onClick={() => removeFromCart(item.id)}
              >
                🗑 Remove from Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      <h3>Total: ₹{totalPrice}</h3>
    </div>
  );
};

export default Cart;
