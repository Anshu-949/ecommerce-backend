import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./OrderConfirmation.css";

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  useEffect(() => {
    if (!order) {
      navigate("/");
    }
  }, [order, navigate]);

  if (!order) return null;

  return (
    <main className="confirmation-page">
      <div className="confirmation-card">
        <FaCheckCircle className="success-icon" />
        <h1>Thank You for Your Order!</h1>
        <p>Your order has been placed successfully and is being processed.</p>
        
        <div className="order-details">
          <div className="detail-row">
            <span>Order Number:</span>
            <strong>{order.id}</strong>
          </div>
          <div className="detail-row">
            <span>Date:</span>
            <strong>{order.date}</strong>
          </div>
          <div className="detail-row">
            <span>Total Amount:</span>
            <strong>₹{order.total.toLocaleString()}</strong>
          </div>
          <div className="detail-row">
            <span>Shipping To:</span>
            <strong>{order.shippingInfo.name}, {order.shippingInfo.city}</strong>
          </div>
        </div>

        <button className="primary-btn continue-shopping-btn" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>
    </main>
  );
};

export default OrderConfirmation;
