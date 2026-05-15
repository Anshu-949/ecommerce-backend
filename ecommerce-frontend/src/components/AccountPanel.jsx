import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import { ShopContext } from "../context/ShopContext";

const AccountPanel = () => {
  const { user, activePanel, closePanel, logout } = useContext(ShopContext);
  const navigate = useNavigate();

  if (activePanel !== "account" || !user) return null;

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
            <button 
              className="primary-btn" 
              onClick={() => {
                closePanel();
                navigate("/profile");
              }}
            >
              View Profile
            </button>
            {user.isAdmin && (
              <button 
                className="primary-btn" 
                style={{ backgroundColor: "#6366f1" }}
                onClick={() => {
                  closePanel();
                  navigate("/admin/dashboard");
                }}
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
