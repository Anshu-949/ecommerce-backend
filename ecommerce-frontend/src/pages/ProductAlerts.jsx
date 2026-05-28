import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiBell, FiX, FiPlus } from "react-icons/fi";
import { motion } from "framer-motion";
import "./ProductAlerts.css";

const ProductAlerts = () => {
  const { productAlerts, removeProductAlert, setProductAlert, products } = useContext(ShopContext);

  const alertTypes = {
    "back-in-stock": "Back in Stock",
    "price-drop": "Price Drop",
    "sale-start": "Sale Starting"
  };

  return (
    <div className="product-alerts-page">
      <div className="alerts-header">
        <h1><FiBell /> Product Alerts</h1>
        <p>Get notified about your favorite products</p>
      </div>

      {productAlerts.length === 0 ? (
        <div className="no-alerts">
          <FiBell size={64} />
          <h2>No Alerts Set</h2>
          <p>Set alerts for products to get notified about price drops, stock updates, and sales.</p>
        </div>
      ) : (
        <motion.div 
          className="alerts-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {productAlerts.map((alert) => (
            <motion.div 
              key={alert.id}
              className={`alert-card alert-${alert.alertType}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="alert-badge">{alertTypes[alert.alertType]}</div>
              <h3>{alert.productName}</h3>
              <p className="alert-date">Set on: {alert.createdAt}</p>
              <p className="alert-status">{alert.active ? "Active" : "Inactive"}</p>
              <button 
                className="remove-alert-btn"
                onClick={() => removeProductAlert(alert.id)}
              >
                <FiX /> Remove Alert
              </button>
            </motion.div>
          ))}
        </motion.div>
      )}

      <div className="alerts-info">
        <h2>How Alerts Work</h2>
        <ul>
          <li><strong>Back in Stock:</strong> Get notified when out-of-stock items are available again</li>
          <li><strong>Price Drop:</strong> Receive alerts when prices decrease on your favorite items</li>
          <li><strong>Sale Starting:</strong> Know when flash sales and special offers begin</li>
        </ul>
      </div>
    </div>
  );
};

export default ProductAlerts;
