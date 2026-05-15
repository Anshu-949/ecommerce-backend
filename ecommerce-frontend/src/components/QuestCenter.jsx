import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiTarget, FiX, FiAward, FiCheckCircle } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import "./QuestCenter.css";

const QuestCenter = () => {
  const { quests, claimQuestReward, user } = useContext(ShopContext);
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const completedUnclaimed = quests.filter(q => q.completed && !q.claimed).length;

  return (
    <>
      <div className="quest-fab-container">
        <button className={`quest-fab ${completedUnclaimed > 0 ? "pulse" : ""}`} onClick={() => setIsOpen(true)}>
          <FiTarget />
          {completedUnclaimed > 0 && <span className="quest-badge">{completedUnclaimed}</span>}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              className="quest-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              className="quest-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="quest-header">
                <div className="header-title">
                  <FiAward className="award-icon" />
                  <h2>Daily Quests</h2>
                </div>
                <button className="close-quest" onClick={() => setIsOpen(false)}>
                  <FiX />
                </button>
              </div>

              <div className="quest-stats">
                <div className="stat-card">
                  <span className="stat-label">Total Coins</span>
                  <span className="stat-value">🪙 {user.coins || 0}</span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Progress</span>
                  <span className="stat-value">{quests.filter(q => q.completed).length} / {quests.length}</span>
                </div>
              </div>

              <div className="quest-list">
                {quests.map(quest => (
                  <div key={quest.id} className={`quest-item ${quest.completed ? "completed" : ""} ${quest.claimed ? "claimed" : ""}`}>
                    <div className="quest-info">
                      <h3>{quest.title}</h3>
                      <p>{quest.description}</p>
                      <div className="quest-progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${Math.min(100, (quest.current / quest.goal) * 100)}%` }}
                        />
                      </div>
                      <div className="quest-footer">
                        <span className="progress-text">{quest.current} / {quest.goal}</span>
                        <span className="reward-text">+{quest.reward} Coins</span>
                      </div>
                    </div>
                    
                    <div className="quest-action">
                      {quest.claimed ? (
                        <FiCheckCircle className="claimed-icon" />
                      ) : quest.completed ? (
                        <button className="claim-btn" onClick={() => claimQuestReward(quest.id)}>Claim</button>
                      ) : (
                        <div className="locked-icon">🔒</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="quest-footer-note">
                <p>New quests available every 24 hours!</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default QuestCenter;
