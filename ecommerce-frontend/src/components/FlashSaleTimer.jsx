import { useState, useEffect } from "react";
import { FiZap } from "react-icons/fi";
import "./FlashSaleTimer.css";

const FlashSaleTimer = ({ durationHours = 24 }) => {
  const [timeLeft, setTimeLeft] = useState(durationHours * 3600);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const h = Math.floor(timeLeft / 3600);
  const m = Math.floor((timeLeft % 3600) / 60);
  const s = timeLeft % 60;

  return (
    <div className="flash-timer">
      <FiZap className="zap-icon" />
      <span className="timer-label">Ends in:</span>
      <div className="time-blocks">
        <div className="time-block"><span>{h.toString().padStart(2, '0')}</span></div>
        <span className="sep">:</span>
        <div className="time-block"><span>{m.toString().padStart(2, '0')}</span></div>
        <span className="sep">:</span>
        <div className="time-block"><span>{s.toString().padStart(2, '0')}</span></div>
      </div>
    </div>
  );
};

export default FlashSaleTimer;
