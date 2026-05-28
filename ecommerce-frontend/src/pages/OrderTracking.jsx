import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiPackage, FiTruck, FiCheckCircle, FiClock } from "react-icons/fi";
import { motion } from "framer-motion";
import "./OrderTracking.css";

const OrderTracking = () => {
  const { orders, getOrderTracking } = useContext(ShopContext);

  const getStatusIcon = (status) => {
    switch(status) {
      case "delivered": return <FiCheckCircle className="icon-delivered" />;
      case "in-transit": return <FiTruck className="icon-transit" />;
      case "processing": return <FiClock className="icon-processing" />;
      default: return <FiPackage className="icon-pending" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "delivered": return "delivered";
      case "in-transit": return "transit";
      case "processing": return "processing";
      default: return "pending";
    }
  };

  const timelineSteps = ["Order Placed", "Processing", "Shipped", "In Transit", "Delivered"];

  return (
    <div className="order-tracking-page">
      <div className="tracking-header">
        <h1><FiPackage /> Order Tracking</h1>
        <p>Track your orders in real-time</p>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <FiPackage size={64} />
          <h2>No Orders Yet</h2>
          <p>When you place an order, you'll be able to track it here.</p>
        </div>
      ) : (
        <motion.div 
          className="orders-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {orders.map((order, index) => {
            const tracking = getOrderTracking(order.id);
            const currentStep = timelineSteps.indexOf(
              tracking.status.charAt(0).toUpperCase() + tracking.status.slice(1)
            );

            return (
              <motion.div 
                key={order.id}
                className="order-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order.id}</h3>
                    <p className="order-date">Placed on {order.date}</p>
                  </div>
                  <div className={`order-status ${getStatusColor(tracking.status)}`}>
                    {getStatusIcon(tracking.status)}
                    <span>{tracking.status || order.status}</span>
                  </div>
                </div>

                <div className="order-items">
                  <h4>Items ({order.items.length})</h4>
                  <div className="items-grid">
                    {order.items.map(item => (
                      <div key={item.id} className="item-mini">
                        <img src={item.image} alt={item.name} />
                        <p className="item-name">{item.name}</p>
                        <p className="item-qty">x{item.quantity}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-timeline">
                  <h4>Delivery Timeline</h4>
                  <div className="timeline">
                    {timelineSteps.map((step, idx) => (
                      <div 
                        key={idx}
                        className={`timeline-step ${idx <= currentStep ? "active" : ""}`}
                      >
                        <div className="timeline-dot"></div>
                        <div className="timeline-label">{step}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-details">
                  <div className="detail-row">
                    <span>Subtotal</span>
                    <span>₹{order.items.reduce((sum, item) => sum + (item.salePrice || item.price) * item.quantity, 0)}</span>
                  </div>
                  <div className="detail-row">
                    <span>Shipping</span>
                    <span className="free">FREE</span>
                  </div>
                  <div className="detail-row total">
                    <span>Total Amount</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>

                {tracking.trackingId && (
                  <div className="tracking-info">
                    <label>Tracking ID:</label>
                    <code>{tracking.trackingId}</code>
                  </div>
                )}

                {tracking.estimatedDelivery && (
                  <div className="estimated-delivery">
                    <label>Estimated Delivery:</label>
                    <span>{tracking.estimatedDelivery}</span>
                  </div>
                )}

                {order.shippingInfo && (
                  <div className="shipping-address">
                    <h4>Shipping To</h4>
                    <p>{order.shippingInfo.name}</p>
                    <p>{order.shippingInfo.address}</p>
                    <p>{order.shippingInfo.city}, {order.shippingInfo.state} {order.shippingInfo.zip}</p>
                    <p>{order.shippingInfo.phone}</p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default OrderTracking;
