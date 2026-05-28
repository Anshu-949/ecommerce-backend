import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ShopProvider } from "./context/ShopContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import AdminDashboard from "./pages/AdminDashboard";
import ComparisonPage from "./pages/ComparisonPage";
import CartPanel from "./components/CartPanel";
import WishlistPanel from "./components/WishlistPanel";
import AccountPanel from "./components/AccountPanel";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Account from "./pages/Account";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import ComparisonTray from "./components/ComparisonTray";
import SocialProof from "./components/SocialProof";
import Toast from "./components/Toast";
import Newsletter from "./components/Newsletter";
import AIChatbot from "./components/AIChatbot";
import QuestCenter from "./components/QuestCenter";
import ThemeToggle from "./components/ThemeToggle";
import LoyaltyPoints from "./components/LoyaltyPoints";
import ProductAlerts from "./pages/ProductAlerts";
import WishlistCollections from "./pages/WishlistCollections";
import OrderTracking from "./pages/OrderTracking";
import ReturnsExchange from "./pages/ReturnsExchange";
import AccountSettings from "./pages/AccountSettings";

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login" || location.pathname === "/register";
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="app">
      {!isLoginPage && !isAdminPage && (
        <div className="top-bar">
          <ThemeToggle />
          <LoyaltyPoints />
        </div>
      )}
      {!isLoginPage && !isAdminPage && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/order-confirmation" element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>} />
          <Route path="/compare" element={<ProtectedRoute><ComparisonPage /></ProtectedRoute>} />
          <Route path="/product-alerts" element={<ProtectedRoute><ProductAlerts /></ProtectedRoute>} />
          <Route path="/wishlist-collections" element={<ProtectedRoute><WishlistCollections /></ProtectedRoute>} />
          <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
          <Route path="/order-tracking" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />
          <Route path="/returns-exchange" element={<ProtectedRoute><ReturnsExchange /></ProtectedRoute>} />
          <Route path="/account-settings" element={<ProtectedRoute><AccountSettings /></ProtectedRoute>} />
          <Route 
            path="/admin/dashboard" 
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } 
            />
        </Routes>
      </AnimatePresence>

      <CartPanel />
      <WishlistPanel />
      <AccountPanel />
      <ComparisonTray />
      <SocialProof />
      <Toast />
      <AIChatbot />
      <QuestCenter />

      {!isLoginPage && !isAdminPage && (
        <>
          <Newsletter />
          <footer className="footer">
            <div className="footer-content">
              <div className="footer-section">
                <h4>About Us</h4>
                <p>ShopMart is your one-stop shop for all your needs.</p>
              </div>
              <div className="footer-section">
                <h4>Customer Care</h4>
                <a href="#">Help Center</a>
                <a href="#">Contact Us</a>
              </div>
              <div className="footer-section">
                <h4>Follow Us</h4>
                <a href="#">Facebook</a>
                <a href="#">Twitter</a>
                <a href="#">Instagram</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} ShopMart. All rights reserved.</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <ShopProvider>
      <Router>
        <AppContent />
      </Router>
    </ShopProvider>
  );
}

export default App;
