import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiX, FiCheck, FiShoppingCart, FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./ComparisonPage.css";

const ComparisonPage = () => {
  const { compareList, removeFromCompare, addToCart, currency } = useContext(ShopContext);
  const navigate = useNavigate();

  const formatPrice = (p) => {
    return (p * currency.rate).toLocaleString(undefined, {
      minimumFractionDigits: currency.code === "INR" ? 0 : 2,
      maximumFractionDigits: currency.code === "INR" ? 0 : 2
    });
  };

  if (compareList.length === 0) {
    return (
      <div className="empty-comparison">
        <FiArrowLeft className="back-icon" onClick={() => navigate("/")} />
        <h2>Your comparison list is empty</h2>
        <p>Go back to the shop and add some products to compare!</p>
        <button className="primary-btn" onClick={() => navigate("/")}>Go to Shop</button>
      </div>
    );
  }

  const features = [
    { label: "Price", key: "price", format: (v) => `${currency.symbol}${formatPrice(v)}` },
    { label: "Category", key: "category" },
    { label: "Rating", key: "rating", format: (v) => `${v || 4.5} ⭐` },
    { label: "Description", key: "description" },
    { label: "Stock Status", key: "stock", format: (v) => v > 0 ? "In Stock" : "Out of Stock" },
    { label: "Free Delivery", key: "freeDelivery", format: () => <FiCheck color="#10b981" /> }
  ];

  return (
    <motion.main 
      className="comparison-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="comparison-header">
        <button className="back-link" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>
        <h1>Compare Products</h1>
      </div>

      <div className="comparison-table-wrapper">
        <table className="comparison-table">
          <thead>
            <tr>
              <th className="feature-col">Feature</th>
              {compareList.map(product => (
                <th key={product.id} className="product-col">
                  <div className="product-header-card">
                    <button className="remove-btn" onClick={() => removeFromCompare(product.id)}><FiX /></button>
                    <img src={product.image} alt={product.name} />
                    <h3>{product.name}</h3>
                    <button className="add-to-cart-sm" onClick={() => addToCart(product)}>
                      <FiShoppingCart /> Add
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map(feature => (
              <tr key={feature.label}>
                <td className="feature-label">{feature.label}</td>
                {compareList.map(product => (
                  <td key={product.id}>
                    {feature.format ? feature.format(product[feature.key]) : product[feature.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.main>
  );
};

export default ComparisonPage;
