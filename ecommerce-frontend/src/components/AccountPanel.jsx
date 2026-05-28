import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import { FiBell, FiHeart, FiTruck, FiRotateCcw, FiSettings } from "react-icons/fi";
import { ShopContext } from "../context/ShopContext";

const AccountPanel = () => {
  const { user, activePanel, closePanel, logout } = useContext(ShopContext);
  const navigate = useNavigate();

  console.log("AccountPanel state:", { activePanel, user, shouldRender: activePanel === "account" && !!user });
  
  // Only render if activePanel is "account" AND user exists
  if (!user) {
    console.warn("AccountPanel: User not logged in");
    return null;
  }
  
  if (activePanel !== "account") {
    console.log("AccountPanel: activePanel is", activePanel, "expected 'account'");
    return null;
  }

  const menuItems = [
    { label: "View Profile", path: "/profile", icon: "👤" },
    { label: "Order Tracking", path: "/order-tracking", icon: <FiTruck /> },
    { label: "Product Alerts", path: "/product-alerts", icon: <FiBell /> },
    { label: "Wishlist Collections", path: "/wishlist-collections", icon: <FiHeart /> },
    { label: "Returns & Exchange", path: "/returns-exchange", icon: <FiRotateCcw /> },
    { label: "Account Settings", path: "/account-settings", icon: <FiSettings /> }
  ];

  const handleNavigate = (path) => {
    closePanel();
    navigate(path);
  };

  return (
    <>
      <div className="panel-overlay" onClick={closePanel} />
      <aside className="side-panel">
        <div className="side-panel-header">
          <h3>Account</h3>
          <button className="close-btn" onClick={closePanel}>
            <FaTimes />
          </button>
        </div>
        <div className="panel-body account-panel">
          <p><strong>{user.email}</strong></p>
          <p>Member since {user.joined || new Date().getFullYear()}</p>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "20px" }}>
            {menuItems.map((item, idx) => (
              <button 
                key={idx}
                className="menu-link-btn"
                onClick={() => handleNavigate(item.path)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px",
                  background: "var(--bg-light)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  color: "var(--text-h)"
                }}
              >
                <span style={{ fontSize: "18px" }}>{typeof item.icon === "string" ? item.icon : item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid var(--border)" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {user.isAdmin && (
              <button 
                className="primary-btn" 
                style={{ backgroundColor: "#6366f1" }}
                onClick={() => handleNavigate("/admin/dashboard")}
              >
                Admin Dashboard
              </button>
            )}
            <button className="secondary-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AccountPanel;
