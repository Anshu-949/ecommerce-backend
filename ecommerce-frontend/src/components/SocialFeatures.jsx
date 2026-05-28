import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiHeart, FiShare2, FiStar, FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";
import "./SocialFeatures.css";

const SocialFeatures = ({ productId, product }) => {
  const { toggleLikeProduct, followBrand, shareProduct, socialFeatures, addToast } = useContext(ShopContext);

  const isLiked = socialFeatures.likedProducts?.includes(productId);
  const isBrandFollowed = socialFeatures.followedBrands?.includes(product?.brand);

  const handleShare = (platform) => {
    const shareData = shareProduct(productId, platform);
    if (navigator.share && platform === "native") {
      navigator.share({
        title: product?.name,
        text: shareData.text,
        url: shareData.url
      }).catch(err => console.log("Share cancelled"));
    } else {
      navigator.clipboard.writeText(shareData.url);
    }
  };

  const platforms = [
    { name: "Facebook", icon: "f", color: "#1877F2" },
    { name: "Twitter", icon: "𝕏", color: "#000000" },
    { name: "WhatsApp", icon: "W", color: "#25D366" },
    { name: "Pinterest", icon: "P", color: "#E60023" },
    { name: "Copy Link", icon: "🔗", color: "#667eea" }
  ];

  return (
    <div className="social-features">
      <div className="social-header">
        <h3>Share & Connect</h3>
      </div>

      {/* Like Button */}
      <motion.button 
        className={`like-btn ${isLiked ? "liked" : ""}`}
        onClick={() => toggleLikeProduct(productId)}
        whileTap={{ scale: 0.95 }}
      >
        <FiHeart fill={isLiked ? "currentColor" : "none"} />
        <span>{isLiked ? "Liked" : "Like"}</span>
      </motion.button>

      {/* Share Buttons */}
      <div className="share-section">
        <label>Share:</label>
        <div className="share-buttons">
          {platforms.map((platform) => (
            <motion.button 
              key={platform.name}
              className="share-btn"
              onClick={() => handleShare(platform.name.toLowerCase().replace(" ", "_"))}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={platform.name}
              style={{ borderColor: platform.color, color: platform.color }}
            >
              <FiShare2 size={16} />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Follow Brand */}
      {product?.brand && (
        <motion.button 
          className={`follow-brand-btn ${isBrandFollowed ? "followed" : ""}`}
          onClick={() => followBrand(product.brand)}
          whileTap={{ scale: 0.95 }}
        >
          <FiStar fill={isBrandFollowed ? "currentColor" : "none"} />
          <span>{isBrandFollowed ? `Following ${product.brand}` : `Follow ${product.brand}`}</span>
        </motion.button>
      )}
    </div>
  );
};

export default SocialFeatures;
