import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, closePanel } = useContext(ShopContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    closePanel();
    navigate("/checkout");
  };

  return (
    <div className="page-content page-cart">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          <ul>
            {cart.map((item) => (
              <li key={item.id} style={{ marginBottom: 12 }}>
                <strong>{item.name}</strong> — ₹{item.price} x {item.quantity}
                <div style={{ marginTop: 6 }}>
                  <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>-</button>
                  <span style={{ margin: '0 8px' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button style={{ marginLeft: 12 }} onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 20 }}>
            <strong>Subtotal: ₹{subtotal.toFixed(2)}</strong>
          </div>
          <div style={{ marginTop: 12 }}>
            <button className="primary-btn" onClick={handleCheckout}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
