import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiRotateCcw, FiPlus, FiCheck, FiClock, FiX } from "react-icons/fi";
import { motion } from "framer-motion";
import "./ReturnsExchange.css";

const ReturnsExchange = () => {
  const { orders, returnRequests, requestReturn, updateReturnStatus, addToast } = useContext(ShopContext);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [returnReason, setReturnReason] = useState("");
  const [showForm, setShowForm] = useState(false);

  const reasons = [
    "Defective product",
    "Not as described",
    "Wrong item received",
    "Changed mind",
    "Quality not as expected",
    "Size doesn't fit",
    "Color mismatch"
  ];

  const handleSelectItem = (itemId) => {
    setSelectedItems(prev =>
      prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]
    );
  };

  const handleSubmitReturn = () => {
    if (!selectedOrder || selectedItems.length === 0 || !returnReason) {
      addToast("Please select items and reason", "error");
      return;
    }

    const itemsToReturn = selectedOrder.items.filter(item =>
      selectedItems.includes(item.id)
    );

    requestReturn(selectedOrder.id, itemsToReturn, returnReason);
    setSelectedOrder(null);
    setSelectedItems([]);
    setReturnReason("");
    setShowForm(false);
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "approved": return <FiCheck className="status-approved" />;
      case "rejected": return <FiX className="status-rejected" />;
      case "refunded": return <FiCheck className="status-refunded" />;
      default: return <FiClock className="status-pending" />;
    }
  };

  return (
    <div className="returns-exchange-page">
      <div className="returns-header">
        <h1><FiRotateCcw /> Returns & Exchanges</h1>
        <p>Manage your returns and exchange requests</p>
      </div>

      <div className="returns-content">
        {/* Return History */}
        <div className="returns-history">
          <h2>Return History</h2>
          {returnRequests.length === 0 ? (
            <div className="no-returns">
              <FiRotateCcw size={48} />
              <p>No returns requested yet</p>
            </div>
          ) : (
            <motion.div 
              className="returns-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {returnRequests.map((returnReq, idx) => (
                <motion.div 
                  key={returnReq.id}
                  className={`return-card return-${returnReq.status}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="return-header">
                    <div className="return-id">
                      <h3>Return #{returnReq.id}</h3>
                      <p className="return-date">Requested on {returnReq.requestedAt}</p>
                    </div>
                    <div className="return-status">
                      {getStatusIcon(returnReq.status)}
                      <span>{returnReq.status.toUpperCase()}</span>
                    </div>
                  </div>

                  <div className="return-items">
                    <strong>Items:</strong>
                    <ul>
                      {returnReq.items.map(item => (
                        <li key={item.id}>
                          {item.name} × {item.quantity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="return-reason">
                    <strong>Reason:</strong>
                    <p>{returnReq.reason}</p>
                  </div>

                  {returnReq.notes && (
                    <div className="return-notes">
                      <strong>Notes:</strong>
                      <p>{returnReq.notes}</p>
                    </div>
                  )}

                  {returnReq.status === "approved" && (
                    <div className="return-instructions">
                      <p>✓ Your return has been approved. Please arrange pickup or drop-off at the nearest center.</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Request Return Form */}
        <div className="request-return">
          <h2>Request a Return</h2>
          
          {!showForm ? (
            <button 
              className="new-return-btn"
              onClick={() => setShowForm(true)}
            >
              <FiPlus /> New Return Request
            </button>
          ) : (
            <div className="return-form-container">
              <div className="form-section">
                <label>Select Order</label>
                <select 
                  value={selectedOrder?.id || ""} 
                  onChange={(e) => {
                    const order = orders.find(o => o.id === e.target.value);
                    setSelectedOrder(order);
                    setSelectedItems([]);
                  }}
                >
                  <option value="">-- Choose an order --</option>
                  {orders.map(order => (
                    <option key={order.id} value={order.id}>
                      Order #{order.id} - {order.date} - ₹{order.total}
                    </option>
                  ))}
                </select>
              </div>

              {selectedOrder && (
                <>
                  <div className="form-section">
                    <label>Select Items to Return</label>
                    <div className="items-checkbox-list">
                      {selectedOrder.items.map(item => (
                        <div key={item.id} className="item-checkbox">
                          <input 
                            type="checkbox"
                            id={`item-${item.id}`}
                            checked={selectedItems.includes(item.id)}
                            onChange={() => handleSelectItem(item.id)}
                          />
                          <label htmlFor={`item-${item.id}`}>
                            <span className="item-name">{item.name}</span>
                            <span className="item-price">₹{item.salePrice || item.price}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-section">
                    <label>Return Reason</label>
                    <select 
                      value={returnReason}
                      onChange={(e) => setReturnReason(e.target.value)}
                    >
                      <option value="">-- Select a reason --</option>
                      {reasons.map(reason => (
                        <option key={reason} value={reason}>{reason}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-actions">
                    <button 
                      className="submit-return-btn"
                      onClick={handleSubmitReturn}
                    >
                      <FiRotateCcw /> Submit Return Request
                    </button>
                    <button 
                      className="cancel-btn"
                      onClick={() => {
                        setShowForm(false);
                        setSelectedOrder(null);
                        setSelectedItems([]);
                        setReturnReason("");
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="returns-policy">
        <h2>Return Policy</h2>
        <ul>
          <li><strong>30-Day Window:</strong> Request returns within 30 days of purchase</li>
          <li><strong>Condition:</strong> Items must be unused and in original packaging</li>
          <li><strong>Processing Time:</strong> Refunds processed within 5-7 business days</li>
          <li><strong>Free Return Shipping:</strong> We cover return shipping for defective items</li>
          <li><strong>Exchange:</strong> Exchange for different size/color at no extra cost</li>
        </ul>
      </div>
    </div>
  );
};

export default ReturnsExchange;
