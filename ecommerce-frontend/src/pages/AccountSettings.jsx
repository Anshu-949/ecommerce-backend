import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiMapPin, FiCreditCard, FiPlus, FiEdit2, FiTrash2, FiCheck } from "react-icons/fi";
import { motion } from "framer-motion";
import "./AccountSettings.css";

const AccountSettings = () => {
  const { 
    savedAddresses, 
    addAddress, 
    updateAddress, 
    deleteAddress, 
    setDefaultAddress,
    paymentMethods,
    addPaymentMethod,
    removePaymentMethod,
    setDefaultPaymentMethod,
    addToast
  } = useContext(ShopContext);

  const [activeTab, setActiveTab] = useState("addresses");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form state for address
  const [addressForm, setAddressForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    type: "home"
  });

  // Form state for payment
  const [paymentForm, setPaymentForm] = useState({
    type: "card",
    cardHolder: "",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddressForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveAddress = () => {
    if (!addressForm.fullName || !addressForm.address || !addressForm.city || !addressForm.zip) {
      addToast("Please fill all fields", "error");
      return;
    }

    if (editingId) {
      updateAddress(editingId, addressForm);
      setEditingId(null);
    } else {
      addAddress(addressForm);
    }

    setAddressForm({
      fullName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      type: "home"
    });
    setShowForm(false);
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSavePayment = () => {
    if (!paymentForm.cardHolder || !paymentForm.cardNumber || !paymentForm.expiryDate) {
      addToast("Please fill all fields", "error");
      return;
    }

    addPaymentMethod(paymentForm);
    setPaymentForm({
      type: "card",
      cardHolder: "",
      cardNumber: "",
      expiryDate: "",
      cvv: ""
    });
    setShowForm(false);
  };

  const handleEditAddress = (address) => {
    setAddressForm(address);
    setEditingId(address.id);
    setShowForm(true);
  };

  return (
    <div className="account-settings-page">
      <div className="settings-header">
        <h1>Account Settings</h1>
        <p>Manage your addresses and payment methods</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === "addresses" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("addresses");
            setShowForm(false);
            setEditingId(null);
          }}
        >
          <FiMapPin /> Saved Addresses
        </button>
        <button 
          className={`tab-btn ${activeTab === "payments" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("payments");
            setShowForm(false);
            setEditingId(null);
          }}
        >
          <FiCreditCard /> Payment Methods
        </button>
      </div>

      <div className="tab-content">
        {/* Addresses Tab */}
        {activeTab === "addresses" && (
          <div className="addresses-section">
            {!showForm ? (
              <>
                <button 
                  className="add-new-btn"
                  onClick={() => {
                    setShowForm(true);
                    setEditingId(null);
                    setAddressForm({
                      fullName: "",
                      phone: "",
                      address: "",
                      city: "",
                      state: "",
                      zip: "",
                      type: "home"
                    });
                  }}
                >
                  <FiPlus /> Add New Address
                </button>

                {savedAddresses.length === 0 ? (
                  <div className="empty-state">
                    <FiMapPin size={48} />
                    <p>No saved addresses yet</p>
                  </div>
                ) : (
                  <motion.div 
                    className="addresses-grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {savedAddresses.map((addr) => (
                      <motion.div 
                        key={addr.id}
                        className={`address-card ${addr.isDefault ? "default" : ""}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {addr.isDefault && <div className="default-badge">Default</div>}
                        <div className="address-type">{addr.type.toUpperCase()}</div>
                        <h3>{addr.fullName}</h3>
                        <p className="address-text">{addr.address}</p>
                        <p className="address-text">{addr.city}, {addr.state} {addr.zip}</p>
                        <p className="phone">{addr.phone}</p>
                        <div className="address-actions">
                          <button 
                            className="edit-btn"
                            onClick={() => handleEditAddress(addr)}
                          >
                            <FiEdit2 /> Edit
                          </button>
                          {!addr.isDefault && (
                            <button 
                              className="default-btn"
                              onClick={() => setDefaultAddress(addr.id)}
                            >
                              <FiCheck /> Set Default
                            </button>
                          )}
                          <button 
                            className="delete-btn"
                            onClick={() => deleteAddress(addr.id)}
                          >
                            <FiTrash2 /> Delete
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </>
            ) : (
              <form className="address-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={addressForm.fullName}
                    onChange={handleAddressChange}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={addressForm.phone}
                    onChange={handleAddressChange}
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input 
                    type="text" 
                    name="address"
                    value={addressForm.address}
                    onChange={handleAddressChange}
                    placeholder="Street address"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input 
                      type="text" 
                      name="city"
                      value={addressForm.city}
                      onChange={handleAddressChange}
                      placeholder="City"
                    />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input 
                      type="text" 
                      name="state"
                      value={addressForm.state}
                      onChange={handleAddressChange}
                      placeholder="State"
                    />
                  </div>
                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input 
                      type="text" 
                      name="zip"
                      value={addressForm.zip}
                      onChange={handleAddressChange}
                      placeholder="ZIP Code"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Address Type</label>
                  <select name="type" value={addressForm.type} onChange={handleAddressChange}>
                    <option value="home">Home</option>
                    <option value="work">Work</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button 
                    type="button" 
                    className="save-btn"
                    onClick={handleSaveAddress}
                  >
                    Save Address
                  </button>
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === "payments" && (
          <div className="payments-section">
            {!showForm ? (
              <>
                <button 
                  className="add-new-btn"
                  onClick={() => {
                    setShowForm(true);
                    setPaymentForm({
                      type: "card",
                      cardHolder: "",
                      cardNumber: "",
                      expiryDate: "",
                      cvv: ""
                    });
                  }}
                >
                  <FiPlus /> Add New Payment Method
                </button>

                {paymentMethods.length === 0 ? (
                  <div className="empty-state">
                    <FiCreditCard size={48} />
                    <p>No payment methods saved yet</p>
                  </div>
                ) : (
                  <motion.div 
                    className="payments-grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {paymentMethods.map((payment) => (
                      <motion.div 
                        key={payment.id}
                        className={`payment-card ${payment.isDefault ? "default" : ""}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {payment.isDefault && <div className="default-badge">Default</div>}
                        <div className="card-type">{payment.type.toUpperCase()}</div>
                        <div className="card-number">•••• •••• •••• {payment.lastFour}</div>
                        <p className="card-holder">{payment.cardHolder}</p>
                        <p className="expiry">Exp: {payment.expiryDate}</p>
                        <div className="payment-actions">
                          {!payment.isDefault && (
                            <button 
                              className="default-btn"
                              onClick={() => setDefaultPaymentMethod(payment.id)}
                            >
                              <FiCheck /> Set Default
                            </button>
                          )}
                          <button 
                            className="delete-btn"
                            onClick={() => removePaymentMethod(payment.id)}
                          >
                            <FiTrash2 /> Delete
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </>
            ) : (
              <form className="payment-form">
                <div className="form-group">
                  <label>Card Holder Name</label>
                  <input 
                    type="text" 
                    name="cardHolder"
                    value={paymentForm.cardHolder}
                    onChange={handlePaymentChange}
                    placeholder="Enter card holder name"
                  />
                </div>

                <div className="form-group">
                  <label>Card Number</label>
                  <input 
                    type="text" 
                    name="cardNumber"
                    value={paymentForm.cardNumber}
                    onChange={handlePaymentChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input 
                      type="text" 
                      name="expiryDate"
                      value={paymentForm.expiryDate}
                      onChange={handlePaymentChange}
                      placeholder="MM/YY"
                      maxLength="5"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input 
                      type="text" 
                      name="cvv"
                      value={paymentForm.cvv}
                      onChange={handlePaymentChange}
                      placeholder="123"
                      maxLength="3"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button 
                    type="button" 
                    className="save-btn"
                    onClick={handleSavePayment}
                  >
                    Save Payment Method
                  </button>
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountSettings;
