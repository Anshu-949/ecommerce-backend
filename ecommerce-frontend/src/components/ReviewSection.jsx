import { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiStar, FiUser, FiMessageSquare, FiSend } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const ReviewSection = ({ productId, reviews = [] }) => {
  const { addReview, user } = useContext(ShopContext);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    const newReview = {
      id: Date.now(),
      user: user ? user.name : "Anonymous",
      rating,
      comment,
      date: new Date().toLocaleDateString(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user ? user.name : Date.now()}`
    };

    addReview(productId, newReview);
    setComment("");
    setRating(5);
  };

  return (
    <div className="reviews-section">
      <h3>Customer Reviews ({reviews.length})</h3>

      <div className="review-form-container">
        {user ? (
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
        ) : (
          <div className="login-to-review">
            <FiMessageSquare />
            <p>Please login to write a review</p>
          </div>
        )}
      </div>

      <div className="reviews-list">
        <AnimatePresence>
          {reviews.length === 0 ? (
            <p className="no-reviews">No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map((review, index) => (
              <motion.div 
                key={review.id || index} 
                className="review-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="review-header">
                  <img src={review.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.user}`} alt="" />
                  <div className="review-meta">
                    <h4>{review.user}</h4>
                    <div className="review-stars">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} fill={i < review.rating ? "#fbbf24" : "none"} stroke="#fbbf24" size={12} />
                      ))}
                    </div>
                  </div>
                  <span className="review-date">{review.date}</span>
                </div>
                <p className="review-comment">{review.comment}</p>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ReviewSection;
