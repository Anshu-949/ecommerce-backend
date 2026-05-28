import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiHeart, FiPlus, FiTrash2, FiShare2, FiCopy } from "react-icons/fi";
import { motion } from "framer-motion";
import "./WishlistCollections.css";

const WishlistCollections = () => {
  const { 
    wishlistCollections, 
    createWishlistCollection, 
    deleteWishlistCollection, 
    shareWishlistCollection,
    addToWishlistCollection,
    removeFromWishlistCollection,
    addToast
  } = useContext(ShopContext);
  
  const [newCollectionName, setNewCollectionName] = useState("");
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [copied, setCopied] = useState(null);

  const handleCreateCollection = () => {
    if (!newCollectionName.trim()) {
      addToast("Please enter a collection name", "error");
      return;
    }
    createWishlistCollection(newCollectionName);
    setNewCollectionName("");
  };

  const handleShareCollection = (collectionId) => {
    const link = shareWishlistCollection(collectionId);
    if (link) {
      navigator.clipboard.writeText(link);
      setCopied(collectionId);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const getTotalItems = () => {
    return wishlistCollections.reduce((sum, col) => sum + col.items.length, 0);
  };

  return (
    <div className="wishlist-collections-page">
      <div className="collections-header">
        <h1><FiHeart /> Wishlist Collections</h1>
        <p>Organize your wishlist into multiple collections</p>
      </div>

      <div className="create-collection">
        <div className="input-group">
          <input 
            type="text"
            placeholder="Enter collection name (e.g., 'Summer Picks', 'Gifts')"
            value={newCollectionName}
            onChange={(e) => setNewCollectionName(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleCreateCollection()}
          />
          <button onClick={handleCreateCollection} className="create-btn">
            <FiPlus /> Create Collection
          </button>
        </div>
      </div>

      <div className="collections-stats">
        <div className="stat">
          <span className="stat-label">Collections</span>
          <span className="stat-value">{wishlistCollections.length}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Total Items</span>
          <span className="stat-value">{getTotalItems()}</span>
        </div>
      </div>

      <motion.div 
        className="collections-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {wishlistCollections.map((collection) => (
          <motion.div 
            key={collection.id}
            className="collection-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="collection-header">
              <h3>{collection.name}</h3>
              {collection.id !== "default" && (
                <button 
                  className="delete-btn"
                  onClick={() => deleteWishlistCollection(collection.id)}
                  title="Delete collection"
                >
                  <FiTrash2 />
                </button>
              )}
            </div>

            <div className="collection-items-count">
              <FiHeart /> {collection.items.length} items
            </div>

            {collection.items.length > 0 && (
              <div className="collection-preview">
                <div className="items-preview">
                  {collection.items.slice(0, 3).map(item => (
                    <div key={item.id} className="item-preview">
                      <img src={item.image} alt={item.name} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="collection-actions">
              <button 
                className="share-btn"
                onClick={() => handleShareCollection(collection.id)}
              >
                <FiShare2 /> {copied === collection.id ? "Copied!" : "Share"}
              </button>
              <button 
                className="view-btn"
                onClick={() => setSelectedCollection(collection.id === selectedCollection ? null : collection.id)}
              >
                View Items
              </button>
            </div>

            {selectedCollection === collection.id && (
              <div className="collection-items-list">
                {collection.items.length === 0 ? (
                  <p className="empty-message">No items in this collection yet</p>
                ) : (
                  collection.items.map(item => (
                    <div key={item.id} className="item-row">
                      <img src={item.image} alt={item.name} />
                      <div className="item-details">
                        <h4>{item.name}</h4>
                        <p>₹{item.price}</p>
                      </div>
                      <button 
                        className="remove-item-btn"
                        onClick={() => removeFromWishlistCollection(collection.id, item.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div className="tips-section">
        <h2>Tips for Organizing Your Wishlist</h2>
        <ul>
          <li>Create collections for different seasons or occasions</li>
          <li>Share collections with friends and family</li>
          <li>Keep track of items for different purposes</li>
          <li>Update and manage your collections anytime</li>
        </ul>
      </div>
    </div>
  );
};

export default WishlistCollections;
