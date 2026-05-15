import { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiRefreshCcw } from "react-icons/fi";
import { FaCoins, FaWallet } from "react-icons/fa";
import "./SpinWheel.css";

const SpinWheel = ({ isOpen, onClose }) => {
  const { spinDailyWheel } = useContext(ShopContext);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setResult(null);
    
    const prize = spinDailyWheel();
    if (!prize) {
      setIsSpinning(false);
      return;
    }

    // 6 segments, 60 degrees each. Target slice center is at 30 + index * 60 degrees.
    // To bring a slice to 12 o'clock (0deg), rotate the wheel by 360 - (center angle).
    const targetAngle = 360 - (prize.id * 60 + 30);
    // Add small random offset within the slice bounds (-20 to 20 degrees)
    const randomOffset = Math.floor(Math.random() * 40) - 20;
    const finalAngle = targetAngle + randomOffset;
    
    const currentBase = Math.floor(rotation / 360) * 360;
    // Add 5 full rotations (1800deg) + the target angle relative to the current base
    const newRotation = currentBase + 1800 + finalAngle;
    
    setRotation(newRotation);

    setTimeout(() => {
      setResult(prize);
      setIsSpinning(false);
    }, 4000);
  };

  if (!isOpen) return null;

  return (
    <div className="spin-overlay">
      <motion.div 
        className="spin-modal"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <button className="close-spin" onClick={onClose}><FiX /></button>
        
        <h2>Daily Lucky Spin</h2>
        <p>Spin the wheel once a day to win rewards!</p>

        <div className="lucky-spin-container">
          <div 
            className="lucky-spin-wheel"
            style={{
              width: "300px",
              height: "300px",
              minWidth: "300px",
              minHeight: "300px",
              borderRadius: "50%",
              overflow: "hidden",
              position: "relative",
              border: "10px solid #333", // Hardcoded border so it's guaranteed visible
              background: "conic-gradient(#fb641b 0deg 60deg, #2874f0 60deg 120deg, #10b981 120deg 180deg, #ef4444 180deg 240deg, #f59e0b 240deg 300deg, #8b5cf6 300deg 360deg)",
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? "transform 4s cubic-bezier(0.13, 0, 0, 1)" : "transform 0.5s ease"
            }}
          >
            {[
              "50 Coins",
              "₹20 Wallet",
              "100 Coins",
              "Empty",
              "₹50 Wallet",
              "Better Luck"
            ].map((label, index) => (
              <div 
                key={index} 
                className="lucky-spin-segment" 
                style={{ 
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  transform: `rotate(${60 * index + 30}deg)` 
                }}
              >
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="lucky-spin-pointer"></div>
        </div>

        <div className="spin-actions">
          <button 
            className={`spin-button ${isSpinning ? 'spinning' : ''}`}
            onClick={handleSpin}
            disabled={isSpinning}
          >
            {isSpinning ? <FiRefreshCcw className="icon-spin" /> : "SPIN NOW"}
          </button>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div 
              className="spin-result"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              {result.type === "none" ? (
                <p>Better luck next time!</p>
              ) : (
                <div className="prize-won">
                  {result.type === "coins" ? <FaCoins /> : <FaWallet />}
                  <span>{result.label} added to your account!</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SpinWheel;
