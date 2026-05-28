import { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiStar, FiUser, FiMessageSquare, FiSend, FiThumbsUp } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const ReviewSection = ({ productId, reviews = [] }) => {
  const { addProductReview, getProductReviews, user, orders } = useContext(ShopContext);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);
  const [filterBy, setFilterBy] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [helpfulReviews, setHelpfulReviews] = useState({});

  const allReviews = getProductReviews(productId);
  
  // Check if user has purchased this product
  const isPurchased = orders.some(order => 
    order.items.some(item => item.id === productId)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    const newReview = {
      rating,
      text: comment,
      userName: user ? user.name : "Anonymous"
    };

    addProductReview(productId, newReview);
    setComment("");
    setRating(5);
  };

  // Filter and sort reviews
  const filteredReviews = allReviews
    .filter(r => {
      if (filterBy === "all") return true;
      return r.rating === parseInt(filterBy);
    })
    .sort((a, b) => {
      if (sortBy === "recent") return new Date(b.date) - new Date(a.date);
      if (sortBy === "helpful") return (b.helpful || 0) - (a.helpful || 0);
      if (sortBy === "highest") return b.rating - a.rating;
      if (sortBy === "lowest") return a.rating - b.rating;
      return 0;
    });

  const averageRating = allReviews.length > 0 
    ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1)
    : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: allReviews.filter(r => r.rating === star).length
  }));

  const markHelpful = (reviewId) => {
    setHelpfulReviews(prev => ({
      ...prev,
      [reviewId]: (prev[reviewId] || 0) + 1
    }));
  };

  return (
    <div className="reviews-section">
      <h3>Customer Reviews & Ratings</h3>

      {/* Rating Summary */}
      <div className="rating-summary">
        <div className="overall-rating">
          <div className="rating-number">{averageRating}</div>
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map(star => (
              <FiStar 
                key={star}
                fill={star <= Math.round(averageRating) ? "#fbbf24" : "none"}
                stroke="#fbbf24"
              />
            ))}
          </div>
          <div className="review-count">Based on {allReviews.length} reviews</div>
        </div>

        {/* Rating Distribution */}
        <div className="rating-distribution">
          {ratingDistribution.map(({ star, count }) => (
            <div key={star} className="distribution-row">
              <span>{star} ★</span>
              <div className="bar">
                <div className="filled" style={{ width: `${allReviews.length ? (count / allReviews.length) * 100 : 0}%` }}></div>
              </div>
              <span>{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Form */}
      <div className="review-form-container">
        {user ? (
          <>
            {isPurchased && <div className="verified-badge">✓ Verified Purchase</div>}
            <form className="review-form" onSubmit={handleSubmit}>
              <div className="rating-input">
                <span>Your Rating:</span>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      <FiStar 
                        fill={(hoverRating || rating) >= star ? "#fbbf24" : "none"} 
                        stroke="#fbbf24" 
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="comment-input">
              <textarea 
                placeholder="Share your thoughts about this product..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
              <button type="submit" className="submit-review-btn">
                <FiSend /> Post Review
              </button>
            </div>
            </form>
          </>
        ) : (
          <div className="login-to-review">
            <FiMessageSquare />
            <p>Please login to write a review</p>
          </div>
        )}
      </div>

      {/* Filter and Sort Controls */}
      {allReviews.length > 0 && (
        <div className="review-controls">
          <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)} className="filter-select">
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
            <option value="recent">Most Recent</option>
            <option value="helpful">Most Helpful</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>
      )}

      <div className="reviews-list">
        <AnimatePresence>
          {filteredReviews.length === 0 ? (
            <p className="no-reviews">{allReviews.length === 0 ? "No reviews yet. Be the first to review!" : "No reviews matching your filter."}</p>
          ) : (
            filteredReviews.map((review, index) => (
              <motion.div 
                key={review.id || index} 
                className="review-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="review-header">
                  <div className="reviewer-info">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${review.userName}`} alt="" />
                    <div className="review-meta">
                      <h4>{review.userName}</h4>
                      {review.verified && <span className="verified-tag">✓ Verified Purchase</span>}
                      <span className="review-date">{review.date}</span>
                    </div>
                  </div>
                  <div className="review-stars">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} fill={i < review.rating ? "#fbbf24" : "none"} stroke="#fbbf24" size={14} />
                    ))}
                  </div>
                </div>
                <p className="review-comment">{review.text}</p>
                <button 
                  className="helpful-btn"
                  onClick={() => markHelpful(review.id)}
                >
                  <FiThumbsUp size={14} />
                  Helpful ({(helpfulReviews[review.id] || review.helpful || 0)})
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ReviewSection;
