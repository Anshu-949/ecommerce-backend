import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "./Toast.css";

const Toast = () => {
  const { toasts } = useContext(ShopContext);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-notification ${toast.type}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;
