import { useState } from "react";
import { FiMail, FiSend, FiX } from "react-icons/fi";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setIsVisible(false), 3000);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="newsletter-bar">
      <div className="newsletter-content">
        {!subscribed ? (
          <>
            <div className="newsletter-text">
              <FiMail className="mail-icon" />
              <div>
                <h3>Join the ShopMart Club</h3>
                <p>Get <strong>10% OFF</strong> on your first order & exclusive deals!</p>
              </div>
            </div>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit">Subscribe <FiSend /></button>
            </form>
          </>
        ) : (
          <div className="subscribed-msg">
            <FiSend className="sent-icon" />
            <h3>Check your inbox!</h3>
            <p>Your 10% discount code has been sent to <strong>{email}</strong></p>
          </div>
        )}
        <button className="close-newsletter" onClick={() => setIsVisible(false)}><FiX /></button>
      </div>
    </div>
  );
};

export default Newsletter;
