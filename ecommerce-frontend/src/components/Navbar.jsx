import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser, FaSearch, FaMoon, FaSun, FaMicrophone, FaCompass, FaCamera } from "react-icons/fa";
import { ShopContext } from "../context/ShopContext";
import SpinWheel from "./SpinWheel";
import VisualSearchModal from "./VisualSearchModal";

const Navbar = ({ onSearch }) => {
  const { products, cart, wishlist, user, togglePanel, isDarkMode, toggleTheme, currency, changeCurrency, userTier } = useContext(ShopContext);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem("shopmart_recent_searches");
    return saved ? JSON.parse(saved) : [];
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showSpinWheel, setShowSpinWheel] = useState(false);
  const [showVisualSearch, setShowVisualSearch] = useState(false);
  const navigate = useNavigate();

  const trending = products.slice(0, 3);

  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search is not supported in your browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      if (onSearch) onSearch(transcript);
    };
    recognition.start();
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (onSearch) onSearch(val);

    if (val.trim().length > 0) {
      const q = val.toLowerCase();
      const matches = products.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      ).slice(0, 5);
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  };

  const saveToRecent = (q) => {
    if (!q.trim()) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s !== q);
      const updated = [q, ...filtered].slice(0, 5);
      localStorage.setItem("shopmart_recent_searches", JSON.stringify(updated));
      return updated;
    });
  };

  const handleSuggestionClick = (p) => {
    saveToRecent(p.name);
    setQuery("");
    setSuggestions([]);
    setShowDropdown(false);
    navigate(`/product/${p.id}`);
  };

  return (
    <>
    <header className="main-header">
      <div className="header-top">
        <Link to="/" className="brand" style={{ textDecoration: 'none' }}>ShopMart</Link>
        <div className="search-bar" style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            value={query}
            onChange={handleSearch}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            onKeyDown={(e) => e.key === 'Enter' && saveToRecent(query)}
          />
          <div className="search-actions">
            <button 
              className={`voice-btn ${isListening ? 'listening' : ''}`} 
              onClick={startVoiceSearch}
              title="Voice Search"
            >
              <FaMicrophone />
            </button>
            <button 
              className="camera-btn" 
              onClick={() => setShowVisualSearch(true)}
              title="Search by Image"
            >
              <FaCamera />
            </button>
            <button className="search-btn" aria-label="Search" onClick={() => saveToRecent(query)}>
              <FaSearch />
            </button>
          </div>
          
          {showDropdown && (
            <div className="search-suggestions-container" style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: '0 0 12px 12px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              zIndex: 1000,
              overflow: 'hidden',
              marginTop: '5px'
            }}>
              {query.length === 0 && recentSearches.length > 0 && (
                <div className="search-section">
                  <h4 style={{ padding: '12px 15px 5px', fontSize: '0.75rem', color: 'var(--text)', textTransform: 'uppercase' }}>Recent Searches</h4>
                  {recentSearches.map((s, i) => (
                    <div key={i} className="suggestion-item" onClick={() => { setQuery(s); if(onSearch) onSearch(s); }} style={{ padding: '8px 15px', cursor: 'pointer', fontSize: '14px', color: 'var(--text-h)' }}>
                      🕒 {s}
                    </div>
                  ))}
                </div>
              )}
              {query.length === 0 && (
                <div className="search-section">
                  <h4 style={{ padding: '12px 15px 5px', fontSize: '0.75rem', color: 'var(--text)', textTransform: 'uppercase' }}>Trending Now</h4>
                  {trending.map((p) => (
                    <div key={p.id} className="suggestion-item" onClick={() => handleSuggestionClick(p)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 15px', cursor: 'pointer' }}>
                      <img src={p.image} alt="" style={{ width: '32px', height: '32px', objectFit: 'cover', borderRadius: '4px' }} />
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{p.name}</span>
                    </div>
                  ))}
                </div>
              )}
              {suggestions.length > 0 && (
                <div className="search-section">
                  <h4 style={{ padding: '12px 15px 5px', fontSize: '0.75rem', color: 'var(--text)', textTransform: 'uppercase' }}>Products</h4>
                  {suggestions.map((p) => (
                    <div key={p.id} className="suggestion-item" onClick={() => handleSuggestionClick(p)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 15px', cursor: 'pointer' }}>
                      <img src={p.image} alt={p.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '14px', color: 'var(--text-h)' }}>{p.name}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text)' }}>{currency.symbol}{p.price} in {p.category}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        <div className="header-actions">
          <button className="lucky-spin-link" onClick={() => setShowSpinWheel(true)}>
            <FaCompass /> <span>Lucky Spin</span>
          </button>
          <div className="currency-selector">
            <select value={currency.code} onChange={(e) => changeCurrency(e.target.value)}>
              <option value="INR">₹ INR</option>
              <option value="USD">$ USD</option>
              <option value="EUR">€ EUR</option>
            </select>
          </div>
          <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle Dark Mode">
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>
          <Link to="/wishlist" className="icon-btn nav-link" onClick={() => { 
            console.log("Wishlist button clicked, navigating to /wishlist and toggling panel");
            togglePanel("wishlist"); 
          }}>
            <FaHeart /> <span className="icon-label">Wishlist ({wishlist.length})</span>
          </Link>
          <Link to="/cart" className="icon-btn nav-link" onClick={() => { 
            console.log("Cart button clicked, navigating to /cart and toggling panel");
            togglePanel("cart"); 
          }}>
            <FaShoppingCart /> <span className="icon-label">Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </Link>
          {user ? (
            <div className="user-nav-block">
              <Link to="/account" className="icon-btn nav-link" onClick={() => { 
                console.log("Account button clicked, navigating to /account and toggling panel");
                togglePanel("account"); 
              }}>
                <FaUser /> <span className="icon-label">Account</span>
              </Link>
              <span className={`tier-badge ${userTier.toLowerCase()}`}>{userTier}</span>
            </div>
          ) : (
            <button className="icon-btn" onClick={() => { alert("Login clicked!"); navigate("/login"); }}>
              <FaUser /> <span className="icon-label">Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
    <SpinWheel isOpen={showSpinWheel} onClose={() => setShowSpinWheel(false)} />
    <VisualSearchModal isOpen={showVisualSearch} onClose={() => setShowVisualSearch(false)} />
    </>
  );
};

export default Navbar;
