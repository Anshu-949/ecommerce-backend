import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Wishlist = () => {
  const { wishlist, toggleWishlist, closePanel } = useContext(ShopContext);
  const navigate = useNavigate();

  const handleGoToProduct = (id) => {
    closePanel();
    navigate(`/product/${id}`);
  };

  return (
    <div className="page-content page-wishlist">
      <h1>Your Wishlist</h1>
      {wishlist.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        <ul>
          {wishlist.map((item) => (
            <li key={item.id} style={{ marginBottom: 12 }}>
              <strong>{item.name}</strong> — ₹{item.price}
              <div style={{ marginTop: 6 }}>
                <button onClick={() => handleGoToProduct(item.id)}>View</button>
                <button style={{ marginLeft: 8 }} onClick={() => toggleWishlist(item)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Wishlist;
