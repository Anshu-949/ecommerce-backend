import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiX, FiRefreshCw } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./ComparisonTray.css";

const ComparisonTray = () => {
  const { compareList, removeFromCompare } = useContext(ShopContext);
  const navigate = useNavigate();

  if (compareList.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="comparison-tray"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
      >
        <div className="tray-content">
          <div className="tray-info">
            <h4>Compare Products ({compareList.length}/3)</h4>
            <p>Select up to 3 products to compare side-by-side</p>
          </div>
          
          <div className="tray-items">
            {compareList.map(product => (
              <div key={product.id} className="tray-item">
                <img src={product.image} alt={product.name} />
                <span>{product.name.substring(0, 15)}...</span>
                <button onClick={() => removeFromCompare(product.id)} className="remove-item">
                  <FiX />
                </button>
              </div>
            ))}
          </div>

          <div className="tray-actions">
            <button 
              className="compare-now-btn" 
              onClick={() => navigate("/compare")}
              disabled={compareList.length < 2}
            >
              <FiRefreshCw /> {compareList.length < 2 ? "Add More" : "Compare Now"}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComparisonTray;
