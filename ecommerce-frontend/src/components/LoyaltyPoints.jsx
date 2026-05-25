import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import './LoyaltyPoints.css';

const LoyaltyPoints = () => {
  const { user, addPoints } = useContext(ShopContext);
  const points = user?.coins || 0;

  const handleRedeem = () => {
    if (points >= 100) {
      addPoints(-100);
      // In a real app, you would apply a discount or reward here.
      alert('Redeemed 100 points for a discount!');
    } else {
      alert('You need at least 100 points to redeem.');
    }
  };

  return (
    <div className="loyalty-points">
      <span className="points-badge">💎 {points} pts</span>
      <button className="redeem-btn" onClick={handleRedeem} disabled={points < 100}>
        Redeem 100 pts
      </button>
    </div>
  );
};

export default LoyaltyPoints;
