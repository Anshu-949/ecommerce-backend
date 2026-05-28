import { useContext } from "react";
import { FaTimes } from "react-icons/fa";
import { ShopContext } from "../context/ShopContext";

const WishlistPanel = () => {
  const { wishlist, activePanel, closePanel, toggleWishlist } = useContext(ShopContext);

  console.log("WishlistPanel - activePanel:", activePanel, "wishlist length:", wishlist.length);

  if (activePanel !== "wishlist") {
    console.log("WishlistPanel: activePanel is", activePanel, "expected 'wishlist'");
    return null;
  }

  return (
    <>
      <div className="panel-overlay" onClick={closePanel} />
      <aside className="side-panel">
        <div className="side-panel-header">
          <h3>Your Wishlist</h3>
          <button className="close-btn" onClick={closePanel}>
            <FaTimes />
          </button>
        </div>
        <div className="panel-body">
          {wishlist.length === 0 ? (
            <p>No wishlist items yet.</p>
          ) : (
            wishlist.map((item) => (
              <div key={item.id} className="panel-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
                <button onClick={() => toggleWishlist(item)}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
};

export default WishlistPanel;
