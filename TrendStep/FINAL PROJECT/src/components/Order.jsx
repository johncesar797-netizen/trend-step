import React from "react";
import "./Order.css";

const OrdersPage = ({ orders }) => {
  if (!orders || orders.length === 0) {
    return (
      <div className="orders-empty">
        <h2>No orders yet 🛍️</h2>
        <p>Place your first order from the Shop!</p>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h2>Your Orders</h2>
      <div className="orders-grid">
        {orders.map((order, index) => (
          <div className="order-card" key={index}>
            <img src={order.product.src} alt={order.product.description} />
            <h3>{order.product.description}</h3>
            <p><b>Size:</b> {order.size}</p>
            <p><b>Price:</b> ₹{order.product.price}</p>
            <p><b>Payment:</b> {order.paymentMethod}</p>
            <p><b>City:</b> {order.formData.city}</p>
            <p className="status">✅ Confirmed</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
