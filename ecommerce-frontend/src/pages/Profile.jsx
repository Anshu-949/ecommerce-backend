import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FaUserCircle, FaMapMarkerAlt, FaHistory, FaSignOutAlt, FaCoins, FaGift, FaTrophy, FaWallet } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "./Profile.css";

const Profile = () => {
  const { user, orders, logout, currency, userTier } = useContext(ShopContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const formatPrice = (p) => {
    return (p * currency.rate).toLocaleString(undefined, {
      minimumFractionDigits: currency.code === "INR" ? 0 : 2,
      maximumFractionDigits: currency.code === "INR" ? 0 : 2
    });
  };

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const nextTierGoal = userTier === "Bronze" ? 10000 : userTier === "Silver" ? 50000 : 100000;
  const tierProgress = Math.min(100, (totalSpent / nextTierGoal) * 100);

  return (
    <motion.main 
      className="profile-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="profile-container">
        
        <aside className="profile-sidebar">
          <div className="profile-user-info">
            <div className="avatar-wrapper">
              <FaUserCircle className="profile-avatar" />
              <div className={`user-tier-badge ${userTier.toLowerCase()}`}>{userTier} MEMBER</div>
            </div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <div className="tier-progress-mini">
              <div className="progress-label">Next Tier: {userTier === "Gold" ? "MAX" : tierProgress === 100 ? "Ready!" : `${formatPrice(nextTierGoal - totalSpent)} to go`}</div>
              <div className="progress-track"><div className="progress-fill" style={{ width: `${tierProgress}%` }}></div></div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-box coins">
              <FaCoins />
              <div>
                <h3>{user.coins || 0}</h3>
                <span>Coins</span>
              </div>
            </div>
            <div className="stat-box wallet">
              <FaWallet />
              <div>
                <h3>{currency.symbol}{formatPrice(user.walletBalance || 0)}</h3>
                <span>Wallet</span>
              </div>
            </div>
          </div>
          
          <nav className="profile-nav">
            <button 
              className={activeTab === "orders" ? "active" : ""} 
              onClick={() => setActiveTab("orders")}
            >
              <FaHistory /> Order History
            </button>
            <button 
              className={activeTab === "rewards" ? "active" : ""} 
              onClick={() => setActiveTab("rewards")}
            >
              <FaTrophy /> Rewards
            </button>
            <button><FaMapMarkerAlt /> Saved Addresses</button>
            <button onClick={handleLogout} className="logout-btn"><FaSignOutAlt /> Logout</button>
          </nav>
        </aside>

        <section className="profile-content">
          <AnimatePresence mode="wait">
            {activeTab === "orders" ? (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="content-header">
                  <h2>Order History</h2>
                </div>

                {orders.length === 0 ? (
                  <div className="empty-orders">
                    <p>You haven't placed any orders yet.</p>
                    <button className="primary-btn" onClick={() => navigate("/")}>Start Shopping</button>
                  </div>
                ) : (
                  <div className="orders-list">
                    {orders.map((order) => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div>
                            <span className="order-id">{order.id}</span>
                            <span className="order-date">{order.date}</span>
                          </div>
                          <div className="order-status-total">
                            <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                            <span className="order-total">{currency.symbol}{formatPrice(order.total)}</span>
                          </div>
                        </div>
                        
                        <div className="order-items-preview">
                          {order.items.map((item, index) => (
                            <div key={index} className="preview-item">
                              <img src={item.image} alt={item.name} title={item.name} />
                              <span className="item-qty">x{item.quantity}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="order-footer">
                          {order.earnedCoins > 0 && (
                            <span className="earned-coins">+{order.earnedCoins} coins earned</span>
                          )}
                          <button className="secondary-btn">View Details</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="rewards"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rewards-view"
              >
                <div className="content-header">
                  <h2>My Rewards</h2>
                </div>
                
                <div className="rewards-grid">
                  <div className="reward-item-card locked">
                    <FaGift className="reward-icon" />
                    <h4>₹500 Discount</h4>
                    <p>Requires 1000 Coins</p>
                    <div className="progress-bar"><div style={{ width: `${Math.min(100, (user.coins / 1000) * 100)}%` }}></div></div>
                  </div>
                  <div className="reward-item-card locked">
                    <FaGift className="reward-icon" />
                    <h4>Free Delivery</h4>
                    <p>Requires 500 Coins</p>
                    <div className="progress-bar"><div style={{ width: `${Math.min(100, (user.coins / 500) * 100)}%` }}></div></div>
                  </div>
                  <div className="reward-item-card locked">
                    <FaGift className="reward-icon" />
                    <h4>Exclusive Early Access</h4>
                    <p>Requires 2000 Coins</p>
                    <div className="progress-bar"><div style={{ width: `${Math.min(100, (user.coins / 2000) * 100)}%` }}></div></div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

      </div>
    </motion.main>
  );
};

export default Profile;
