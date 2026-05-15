import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FiCheckCircle, FiTruck, FiCreditCard, FiShoppingBag } from "react-icons/fi";
import { FaCoins, FaGift } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "./Checkout.css";

const Checkout = () => {
  const { cart, placeOrder, addToast, currency, isGiftMode, toggleGiftMode } = useContext(ShopContext);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: ""
  });

  const formatPrice = (p) => {
    return (p * currency.rate).toLocaleString(undefined, {
      minimumFractionDigits: currency.code === "INR" ? 0 : 2,
      maximumFractionDigits: currency.code === "INR" ? 0 : 2
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const shippingCost = subtotal > (5000 / currency.rate) ? 0 : (500 / currency.rate);
  const giftCharge = isGiftMode ? (50 / currency.rate) : 0;
  const total = subtotal + tax + shippingCost + giftCharge;
  const potentialCoins = Math.floor(total * 0.05);

  const handlePlaceOrder = () => {
    const order = placeOrder(shipping, total);
    if (order) {
      navigate("/order-confirmation", { state: { order } });
    }
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <main className="checkout-page empty-checkout">
        <h2>Your Cart is Empty</h2>
        <p>Add some items to your cart before checking out.</p>
        <button className="primary-btn" onClick={() => navigate("/")}>Continue Shopping</button>
      </main>
    );
  }

  return (
    <motion.main 
      className="checkout-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="checkout-steps">
        <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
          <div className="step-icon">{step > 1 ? <FiCheckCircle /> : <FiTruck />}</div>
          <span>Shipping</span>
        </div>
        <div className="step-line"></div>
        <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
          <div className="step-icon">{step > 2 ? <FiCheckCircle /> : <FiCreditCard />}</div>
          <span>Payment</span>
        </div>
        <div className="step-line"></div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>
          <div className="step-icon"><FiShoppingBag /></div>
          <span>Review</span>
        </div>
      </div>

      <div className="checkout-grid">
        <div className="checkout-main">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                className="checkout-section"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2>Shipping Address</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter your name"
                      value={shipping.name}
                      onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Street Address</label>
                    <input 
                      type="text" 
                      placeholder="House no, Street"
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>City</label>
                      <input 
                        type="text" 
                        value={shipping.city}
                        onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>ZIP Code</label>
                      <input 
                        type="text" 
                        value={shipping.zip}
                        onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="gift-mode-selection" onClick={toggleGiftMode}>
                  <div className={`checkbox ${isGiftMode ? 'active' : ''}`}>
                    {isGiftMode && <FiCheckCircle />}
                  </div>
                  <div className="gift-text">
                    <strong>Add Gift Wrap ({currency.symbol}{formatPrice(50 / currency.rate)})</strong>
                    <span>We'll add a beautiful wrap and a card!</span>
                  </div>
                </div>

                <button className="checkout-next-btn" onClick={() => {
                  if (shipping.name && shipping.address) setStep(2);
                  else addToast("Please fill all fields", "error");
                }}>
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                className="checkout-section"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2>Payment Method</h2>
                <div className="payment-options">
                  <div className="payment-card active">
                    <FiCreditCard />
                    <span>Credit / Debit Card</span>
                  </div>
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input 
                      type="text" 
                      placeholder="XXXX XXXX XXXX XXXX"
                      value={payment.cardNumber}
                      onChange={(e) => setPayment({...payment, cardNumber: e.target.value})}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry</label>
                      <input 
                        type="text" 
                        placeholder="MM/YY"
                        value={payment.expiry}
                        onChange={(e) => setPayment({...payment, expiry: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input 
                        type="password" 
                        placeholder="***"
                        value={payment.cvv}
                        onChange={(e) => setPayment({...payment, cvv: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                <div className="checkout-footer">
                  <button className="back-link" onClick={() => setStep(1)}>Back to Shipping</button>
                  <button className="checkout-next-btn" onClick={() => {
                    if (payment.cardNumber) setStep(3);
                    else addToast("Please enter card details", "error");
                  }}>
                    Review Order
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                className="checkout-section"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2>Review Your Order</h2>
                <div className="review-summary">
                  <div className="review-block">
                    <h3>Deliver to</h3>
                    <p>{shipping.name}</p>
                    <p>{shipping.address}, {shipping.city} - {shipping.zip}</p>
                  </div>
                  <div className="review-block">
                    <h3>Payment</h3>
                    <p>Card ending in {payment.cardNumber.slice(-4) || "****"}</p>
                  </div>
                </div>
                <div className="checkout-footer">
                  <button className="back-link" onClick={() => setStep(2)}>Back to Payment</button>
                  <button className="checkout-next-btn place-order" onClick={handlePlaceOrder}>
                    Place Order - {currency.symbol}{formatPrice(total)}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="checkout-sidebar">
          <div className="summary-card">
            <h3>Order Summary</h3>
            <div className="summary-list">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <div className="item-img"><img src={item.image} alt={item.name} /></div>
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Qty: {item.quantity}</p>
                  </div>
                  <span className="item-price">{currency.symbol}{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="summary-calc">
              <div className="calc-row"><span>Subtotal</span><span>{currency.symbol}{formatPrice(subtotal)}</span></div>
              <div className="calc-row"><span>Shipping</span><span>{shippingCost === 0 ? "FREE" : `${currency.symbol}${formatPrice(shippingCost)}`}</span></div>
              <div className="calc-row"><span>Tax (8%)</span><span>{currency.symbol}{formatPrice(tax)}</span></div>
              {isGiftMode && <div className="calc-row gift-row"><span>Gift Wrap</span><span>{currency.symbol}{formatPrice(giftCharge)}</span></div>}
              <div className="calc-row grand-total"><span>Total</span><span>{currency.symbol}{formatPrice(total)}</span></div>
            </div>
            <div className="coins-to-earn">
              <FaCoins /> <span>You will earn <strong>{potentialCoins} coins</strong> on this order!</span>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default Checkout;
