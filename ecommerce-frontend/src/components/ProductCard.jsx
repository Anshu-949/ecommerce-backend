import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaStar, FaExchangeAlt, FaCoins } from "react-icons/fa";
import { ShopContext } from "../context/ShopContext";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  const { 
    addToCart, toggleWishlist, wishlist, trackCategory, 
    currency, compareList, addToCompare, removeFromCompare 
  } = useContext(ShopContext);
  
  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const isCompared = compareList.some((item) => item.id === product.id);

  const formatPrice = (p) => {
    return (p * currency.rate).toLocaleString(undefined, {
      minimumFractionDigits: currency.code === "INR" ? 0 : 2,
      maximumFractionDigits: currency.code === "INR" ? 0 : 2
    });
  };

  const discount = product.salePrice 
    ? Math.round(((product.price - product.salePrice) / product.price) * 100) 
    : 0;

  const earnedCoins = Math.floor(product.price * 0.05);

  return (
    <motion.div 
      className="product-card" 
      onMouseEnter={() => trackCategory(product.category)}
      whileHover={{ y: -10 }}
      layout
    >
      <div className="card-top-badges">
        {product.isFlashSale && <span className="flash-badge">FLASH SALE</span>}
        {discount > 0 && <span className="discount-badge">-{discount}%</span>}
      </div>

      <div className="card-actions-overlay">
        <button 
          className={`compare-check-btn ${isCompared ? 'active' : ''}`} 
          onClick={(e) => {
            e.preventDefault();
            isCompared ? removeFromCompare(product.id) : addToCompare(product);
          }}
          title="Add to Compare"
        >
          <FaExchangeAlt />
        </button>
      </div>
      
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="img-container">
          <img src={product.image} alt={product.name} />
        </div>
      </Link>

      <div className="product-info">
        <div className="info-top-row">
          <span className="product-category">{product.category}</span>
          <div className="coins-reward">
            <FaCoins /> <span>Earn {earnedCoins}</span>
          </div>
        </div>
        
        <h3 className="product-name">{product.name}</h3>
        
        <div className="rating-row">
          <div className="stars">
            <FaStar className="star-icon" />
            <span>{product.rating || "4.5"}</span>
          </div>
          <span className="reviews">({product.reviewCount || "120"} reviews)</span>
        </div>

        <div className="price-row">
          {product.salePrice ? (
            <>
              <span className="sale-price">{currency.symbol}{formatPrice(product.salePrice)}</span>
              <span className="original-price">{currency.symbol}{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="main-price">{currency.symbol}{formatPrice(product.price)}</span>
          )}
        </div>

        <div className="product-actions">
          <button className="add-btn" onClick={() => addToCart(product)}>Add to Cart</button>
          <button onClick={() => toggleWishlist(product)} className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}>
            {isWishlisted ? <FaHeart color="#ef4444" /> : <FaRegHeart />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
