import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Account = () => {
  const { user, logout } = useContext(ShopContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="page-content">
        <h1>Account</h1>
        <p>Please login to view your account.</p>
      </div>
    );
  }

  return (
    <div className="page-content page-account">
      <h1>Account</h1>
      <p><strong>{user.name}</strong> — {user.email}</p>
      <p>Member since {user.joined}</p>

      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button onClick={() => navigate('/profile')}>View Profile</button>
        <button onClick={() => navigate('/orders')}>Orders</button>
        <button onClick={() => navigate('/account-settings')}>Account Settings</button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Account;
