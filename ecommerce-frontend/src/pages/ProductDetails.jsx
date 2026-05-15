import { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FiHeart, FiShoppingCart, FiArrowLeft, FiStar, FiTruck, FiShield, FiRotateCcw, FiUsers, FiInfo } from "react-icons/fi";
import { motion } from "framer-motion";
import ReviewSection from "../components/ReviewSection";
import ProductCard from "../components/ProductCard";
import FlashSaleTimer from "../components/FlashSaleTimer";
import ThreeSixtyViewer from "../components/ThreeSixtyViewer";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist, trackCategory, currency, getRecommendations, updateQuestProgress } = useContext(ShopContext);
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [mainImage, setMainImage] = useState("");
  const [zoomStyle, setZoomStyle] = useState({ display: "none" });
  const [viewers, setViewers] = useState(Math.floor(Math.random() * 20) + 5);
  const [is3DMode, setIs3DMode] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.image);
      trackCategory(foundProduct.category);
      updateQuestProgress("view");
    }
    
    // Simulate changing viewers
    const interval = setInterval(() => {
      setViewers(prev => Math.max(1, prev + (Math.random() > 0.5 ? 1 : -1)));
    }, 5000);
    return () => clearInterval(interval);
  }, [id, products, trackCategory]);

  if (!product) return <div className="loading">Loading product details...</div>;

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const discount = product.salePrice ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0;

  const formatPrice = (p) => {
    return (p * currency.rate).toLocaleString(undefined, {
      minimumFractionDigits: currency.code === "INR" ? 0 : 2,
      maximumFractionDigits: currency.code === "INR" ? 0 : 2
    });
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${mainImage})`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none" });
  };

  const recommendedProducts = getRecommendations().filter(p => p.id !== product.id);
  const thumbnails = [product.image, product.image, product.image];

  return (
    <motion.div 
      className="product-details-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft /> Back to Shop
      </button>

      <div className="product-details-grid">
        {/* Left: Image Gallery */}
        <div className="product-gallery">
          <div className="thumbnails-sidebar">
            {thumbnails.map((thumb, i) => (
              <div 
                key={i} 
                className={`thumb-item ${mainImage === thumb ? 'active' : ''}`}
                onClick={() => setMainImage(thumb)}
              >
                <img src={thumb} alt="" />
              </div>
            ))}
          </div>
          <div 
            className="main-image-wrapper"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {is3DMode ? (
              <ThreeSixtyViewer image={mainImage} />
            ) : (
              <>
                <img src={mainImage} alt={product.name} />
                <div className="zoom-overlay" style={zoomStyle}></div>
              </>
            )}
            
            <button 
              className={`pdp-3d-toggle ${is3DMode ? 'active' : ''}`}
              onClick={() => setIs3DMode(!is3DMode)}
            >
              {is3DMode ? "Exit 3D" : "View in 3D"}
            </button>

            {product.isFlashSale && <span className="pdp-flash-badge">FLASH SALE</span>}
          </div>
        </div>

        {/* Right: Info & Actions */}
        <div className="product-info-panel">
          <div className="pdp-status-bar">
            <div className="pdp-viewers">
              <FiUsers /> <span>{viewers} people viewing this now</span>
            </div>
            {product.isFlashSale && <FlashSaleTimer durationHours={5} />}
            {product.stock < 10 && (
              <div className="pdp-low-stock">
                <FiInfo /> <span>Only {product.stock || 5} left in stock!</span>
              </div>
            )}
          </div>

          <span className="pdp-category">{product.category}</span>
          <h1 className="pdp-name">{product.name}</h1>
          
          <div className="pdp-rating">
            <div className="pdp-stars">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} fill={i < Math.floor(product.rating || 4.5) ? "#fbbf24" : "none"} stroke="#fbbf24" />
              ))}
            </div>
            <span className="pdp-rating-text">{product.rating || 4.5} ({product.reviews?.length || product.reviewCount || 120} reviews)</span>
          </div>

          <div className="pdp-price-section">
            {product.salePrice ? (
              <>
                <div className="pdp-current-price">
                  <span className="price-label">Price:</span>
                  <span className="price-val">{currency.symbol}{formatPrice(product.salePrice)}</span>
                  <span className="pdp-discount">-{discount}% OFF</span>
                </div>
                <div className="pdp-mrp">MRP: <span>{currency.symbol}{formatPrice(product.price)}</span></div>
              </>
            ) : (
              <div className="pdp-current-price">
                <span className="price-val">{currency.symbol}{formatPrice(product.price)}</span>
              </div>
            )}
          </div>

          <div className="pdp-rewards-hint">
            <FiStar fill="#fbbf24" stroke="#fbbf24" />
            <span>Earn <strong>{Math.floor(product.price * 0.05)} ShopMart Coins</strong> on this purchase!</span>
          </div>

          <p className="pdp-description">{product.description}</p>

          <div className="pdp-video-reviews">
            <h3>Video Reviews</h3>
            <div className="video-placeholder">
              <div className="play-btn">▶</div>
              <span>Watch what customers say</span>
            </div>
          </div>

          {/* Size Selector for Fashion */}
          {product.category === "Fashion" && (
            <div className="pdp-sizes">
              <h3>Select Size</h3>
              <div className="size-options">
                {["S", "M", "L", "XL"].map(size => (
                  <button 
                    key={size} 
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pdp-actions">
            <button className="pdp-add-btn" onClick={() => addToCart(product)}>
              <FiShoppingCart /> Add to Cart
            </button>
            <button className={`pdp-wishlist-btn ${isWishlisted ? 'active' : ''}`} onClick={() => toggleWishlist(product)}>
              <FiHeart fill={isWishlisted ? "#ef4444" : "none"} />
            </button>
          </div>

          <div className="pdp-features">
            <div className="feature-item">
              <FiTruck />
              <div>
                <h4>Free Delivery</h4>
                <p>On orders above {currency.symbol}{formatPrice(999)}</p>
              </div>
            </div>
            <div className="feature-item">
              <FiShield />
              <div>
                <h4>1 Year Warranty</h4>
                <p>Genuine brand products</p>
              </div>
            </div>
            <div className="feature-item">
              <FiRotateCcw />
              <div>
                <h4>7 Days Return</h4>
                <p>Easy returns & exchanges</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pdp-bottom-sections">
        <ReviewSection productId={product.id} reviews={product.reviews || []} />
        
        {recommendedProducts.length > 0 && (
          <div className="pdp-recommendations">
            <h2>Recommended for You</h2>
            <div className="pdp-recommendations-grid">
              {recommendedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductDetails;
