import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiArrowRight, FiBox } from "react-icons/fi";
import { FaCoins } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Orders.css";

const Orders = () => {
  const { orders, currency } = useContext(ShopContext);
  const navigate = useNavigate();

  const getStatusProgress = (status) => {
    switch (status) {
      case "Processing": return 25;
      case "Packed": return 50;
      case "Shipped": return 75;
      case "Delivered": return 100;
      default: return 10;
    }
  };

  const formatPrice = (p) => {
    return (p * currency.rate).toLocaleString(undefined, {
      minimumFractionDigits: currency.code === "INR" ? 0 : 2,
      maximumFractionDigits: currency.code === "INR" ? 0 : 2
    });
  };

  return (
    <main className="orders-page">
      <div className="orders-header">
        <h1>My Orders</h1>
        <p>Track and manage your recent purchases</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <FiPackage className="empty-icon" />
          <h2>No orders yet</h2>
          <p>You haven't placed any orders yet. Start shopping to see them here!</p>
          <button className="primary-btn" onClick={() => navigate("/")}>Explore Products</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order, index) => (
            <motion.div 
              key={order.id} 
              className="order-card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="order-top">
                <div className="order-meta">
                  <span className="order-id">#{order.id}</span>
                  <span className="order-date">{order.date}</span>
                </div>
                <div className={`order-status-badge ${order.status.toLowerCase()}`}>{order.status}</div>
              </div>

              <div className="order-tracking">
                <div className="tracking-bar">
                  <motion.div 
                    className="tracking-fill" 
                    initial={{ width: 0 }}
                    animate={{ width: `${getStatusProgress(order.status)}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  ></motion.div>
                </div>
                <div className="tracking-labels">
                  <div className={`track-point ${getStatusProgress(order.status) >= 25 ? 'active' : ''}`}>
                    <FiClock /> <span>Ordered</span>
                  </div>
                  <div className={`track-point ${getStatusProgress(order.status) >= 50 ? 'active' : ''}`}>
                    <FiBox /> <span>Packed</span>
                  </div>
                  <div className={`track-point ${getStatusProgress(order.status) >= 75 ? 'active' : ''}`}>
                    <FiTruck /> <span>Shipped</span>
                  </div>
                  <div className={`track-point ${getStatusProgress(order.status) >= 100 ? 'active' : ''}`}>
                    <FiCheckCircle /> <span>Delivered</span>
                  </div>
                </div>
              </div>

              <div className="order-items">
                {order.items.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="mini-item">
                    <img src={item.image} alt={item.name} />
                    <div className="mini-item-info">
                      <span>{item.name}</span>
                      <p>{item.quantity} x {currency.symbol}{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <span className="more-items">+{order.items.length - 3} more items</span>
                )}
              </div>

              <div className="order-footer">
                <div className="order-total-area">
                  <div className="order-total">
                    <span>Total Paid:</span>
                    <strong>{currency.symbol}{formatPrice(order.total)}</strong>
                  </div>
                  {order.earnedCoins > 0 && (
                    <div className="order-earned-coins">
                      <FaCoins /> <span>+{order.earnedCoins} coins earned</span>
                    </div>
                  )}
                </div>
                <button className="order-details-btn">
                  View Invoice <FiArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Orders;
