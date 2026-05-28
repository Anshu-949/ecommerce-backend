import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTimes, FaMinus, FaPlus } from "react-icons/fa";
import { ShopContext } from "../context/ShopContext";

const CartPanel = () => {
  const { cart, activePanel, closePanel, removeFromCart, updateQuantity, clearCart, addToast } = useContext(ShopContext);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const navigate = useNavigate();

  console.log("CartPanel - activePanel:", activePanel, "cart length:", cart.length);

  if (activePanel !== "cart") {
    console.log("CartPanel: activePanel is", activePanel, "expected 'cart'");
    return null;
  }

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% tax
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + tax + shipping - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === "SAVE20") {
      setDiscount(subtotal * 0.2);
      addToast("Promo code applied: 20% off!", "success");
    } else {
      setDiscount(0);
      addToast("Invalid promo code", "info");
    }
  };

  const handleCheckout = () => {
    if (cart.length > 0) {
      closePanel();
      navigate("/checkout");
    }
  };

  return (
    <>
      <div className="panel-overlay" onClick={closePanel} />
      <aside className="side-panel">
        <div className="side-panel-header">
          <h3>Your Cart</h3>
          <button className="close-btn" onClick={closePanel}>
            <FaTimes />
          </button>
        </div>
        <div className="panel-body">
          {cart.length === 0 ? (
            <p>No items in cart yet.</p>
          ) : (
            <div className="cart-content" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div className="cart-items" style={{ flex: 1, overflowY: 'auto' }}>
                {cart.map((item) => (
                  <div key={item.id} className="panel-item">
                    <img src={item.image} alt={item.name} />
                    <div style={{ flex: 1 }}>
                      <h4>{item.name}</h4>
                      <p>₹{item.price}</p>
                      <div className="quantity-controls" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
                        <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: '2px 5px' }}><FaMinus size={10} /></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: '2px 5px' }}><FaPlus size={10} /></button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
              </div>
              
              <div className="promo-section" style={{ padding: '15px 0', borderTop: '1px solid var(--border-color, #eee)' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input 
                    type="text" 
                    placeholder="Promo code (try SAVE20)" 
                    value={promoCode} 
                    onChange={(e) => setPromoCode(e.target.value)}
                    style={{ flex: 1, padding: '8px' }}
                  />
                  <button className="secondary-btn" onClick={handleApplyPromo}>Apply</button>
                </div>
              </div>

              <div className="cart-summary" style={{ padding: '15px 0', borderTop: '1px solid var(--border-color, #eee)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span>Subtotal:</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', color: 'green' }}>
                    <span>Discount:</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span>Tax (5%):</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                  <span>Shipping:</span>
                  <span>₹{shipping.toFixed(2)}</span>
                </div>
                <div className="cart-total" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '18px', fontWeight: 'bold' }}>
                  <span>Total:</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <button className="primary-btn checkout-btn" onClick={handleCheckout} style={{ width: '100%' }}>
                  Checkout Now
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default CartPanel;
