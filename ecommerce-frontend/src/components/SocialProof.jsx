import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUsers, FiShoppingBag } from "react-icons/fi";
import "./SocialProof.css";

const SocialProof = () => {
  const [notification, setNotification] = useState(null);

  const notifications = [
    { type: "purchase", name: "Ankit from Delhi", item: "Smart Watch Ultra", time: "2 mins ago" },
    { type: "purchase", name: "Sneha from Mumbai", item: "Premium Coffee Beans", time: "5 mins ago" },
    { type: "viewers", count: Math.floor(Math.random() * 50) + 10, item: "this category" },
    { type: "purchase", name: "Rahul from Bangalore", item: "Wireless Earbuds", time: "Just now" },
    { type: "viewers", count: Math.floor(Math.random() * 30) + 5, item: "trending items" }
  ];

  useEffect(() => {
    const showRandom = () => {
      const rand = Math.floor(Math.random() * notifications.length);
      setNotification(notifications[rand]);
      
      setTimeout(() => {
        setNotification(null);
      }, 5000);
    };

    const interval = setInterval(showRandom, 15000); // Every 15 seconds
    setTimeout(showRandom, 3000); // Initial one

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {notification && (
        <motion.div 
          className="social-proof-toast"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
        >
          <div className="proof-icon">
            {notification.type === "purchase" ? <FiShoppingBag /> : <FiUsers />}
          </div>
          <div className="proof-content">
            {notification.type === "purchase" ? (
              <>
                <p><strong>{notification.name}</strong> bought <strong>{notification.item}</strong></p>
                <span>{notification.time}</span>
              </>
            ) : (
              <>
                <p><strong>{notification.count} people</strong> are looking at {notification.item}</p>
                <span className="live-badge">LIVE</span>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProof;
