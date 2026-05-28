import { useContext, useState, useMemo, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import BrandStoryHero from "../components/BrandStoryHero";
import AdvancedFiltering from "../components/AdvancedFiltering";

import { FiFilter, FiX, FiChevronDown } from "react-icons/fi";
import "./Home.css";

const FlashCountdown = ({ endTime }) => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const end = new Date(endTime).getTime();
      const now = new Date().getTime();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        clearInterval(timer);
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  return <span className="countdown-timer">{timeLeft}</span>;
};

const Home = () => {
  const { products, categories, addToCart, trackedCategories, searchQuery, setSearchQuery } = useContext(ShopContext);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Simulate loading state
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [selectedCategory, sortBy, maxPrice, searchQuery]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter((p) => p.price <= maxPrice);

    if (sortBy === "priceAsc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceDesc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "nameAsc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, searchQuery, selectedCategory, maxPrice, sortBy]);

  const banners = [
    {
      id: 1,
      image: "/assets/banner1.png",
      title: "Next-Gen Electronics",
      subtitle: "Experience the future with our latest flagship collection.",
      tag: "PREMIUM TECH"
    },
    {
      id: 2,
      image: "/assets/banner2.png",
      title: "Urban Style 2026",
      subtitle: "Elevate your wardrobe with our exclusive seasonal drops.",
      tag: "NEW ARRIVALS"
    },
    {
      id: 3,
      image: "/assets/banner3.png",
      title: "Modern Living",
      subtitle: "Curated furniture and decor for the contemporary home.",
      tag: "HOME DESIGN"
    },
    {
      id: 4,
      image: "/assets/banner4.png",
      title: "Ultimate Gaming",
      subtitle: "Level up your setup with professional-grade gear.",
      tag: "PRO GAMING"
    }
  ];

  const [currentBanner, setCurrentBanner] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const nextBanner = () => setCurrentBanner((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  const prevBanner = () => setCurrentBanner((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

  return (
    <main className="main-content home-layout">
        <BrandStoryHero />
      
      {/* Quick Nav Pills */}
      <section className="quick-nav-container">
        <div className="quick-nav-pills">
          <div className="nav-pill brand-pill" onClick={() => setSelectedCategory("All")}>
            <span className="pill-icon brand-logo">S</span>
            <span className="pill-text">ShopMart</span>
          </div>

          {selectedCategory === "Grocery" ? (
            <>
              {[
                { name: "Fruits", icon: "🍎" },
                { name: "Dairy", icon: "🥛" },
                { name: "Staples", icon: "🌾" },
                { name: "Snacks", icon: "🍪" },
                { name: "Beverages", icon: "☕" },
                { name: "Cleaning", icon: "🧼" }
              ].map(cat => (
                <div key={cat.name} className="nav-pill sub-pill">
                  <span className="pill-icon">{cat.icon}</span>
                  <span className="pill-text">{cat.name}</span>
                </div>
              ))}
              <div className="nav-pill back-pill" onClick={() => setSelectedCategory("All")}>
                <span className="pill-icon">⬅️</span>
                <span className="pill-text">Main Menu</span>
              </div>
            </>
          ) : (
            <>
              <div className="nav-pill" onClick={() => setSelectedCategory("Grocery")}>
                <span className="pill-icon">🛒</span>
                <span className="pill-text">Grocery</span>
              </div>
              <div className="nav-pill" onClick={() => setSelectedCategory("Electronics")}>
                <span className="pill-icon">💻</span>
                <span className="pill-text">Electronics</span>
              </div>
              <div className="nav-pill" onClick={() => setSelectedCategory("Fashion")}>
                <span className="pill-icon">👕</span>
                <span className="pill-text">Fashion</span>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Hero Carousel */}
      <section className="products-area">
        <div className="carousel-container">
          <div 
            className="carousel-track" 
            style={{ transform: `translateX(-${currentBanner * 100}%)` }}
          >
            {banners.map((banner) => (
              <div key={banner.id} className="carousel-slide">
                <img src={banner.image} alt={banner.title} />
                <div className="banner-content">
                  <span className="banner-tag">{banner.tag}</span>
                  <h1 className="banner-title">{banner.title}</h1>
                  <p className="banner-subtitle">{banner.subtitle}</p>
                  <button className="banner-btn">Shop Now</button>
                </div>
              </div>
            ))}
          </div>
          
          <button className="carousel-btn prev" onClick={prevBanner}>&lsaquo;</button>
          <button className="carousel-btn next" onClick={nextBanner}>&rsaquo;</button>
          
          <div className="carousel-dots">
            {banners.map((_, index) => (
              <span 
                key={index} 
                className={`dot ${index === currentBanner ? 'active' : ''}`}
                onClick={() => setCurrentBanner(index)}
              ></span>
            ))}
          </div>
        </div>

        <div className="products-header">
          <div className="header-top-row">
            <h2>{selectedCategory === "All" ? "Featured Products" : `${selectedCategory} Products`}</h2>
            <div className="header-actions">
              <button 
                className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                {showFilters ? <FiX /> : <FiFilter />}
                <span>Filters</span>
              </button>

              {/* Advanced Filtering Component */}
              <AdvancedFiltering />
              
              <div className="sort-wrapper">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
                  <option value="default">Sort By: Featured</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                  <option value="nameAsc">Name: A to Z</option>
                </select>
                <FiChevronDown className="sort-icon" />
              </div>
            </div>
          </div>
          
          <div className="results-info">
            <span className="results-count">{filteredProducts.length} items found</span>
          </div>

          {/* Collapsible Filter Panel */}
          {showFilters && (
            <div className="filter-panel-overlay">
              <aside className="filters-panel">
                <div className="panel-header">
                  <h3>Filters</h3>
                  <button className="close-panel" onClick={() => setShowFilters(false)}><FiX /></button>
                </div>
                
                <div className="filter-group">
                  <h4>Categories</h4>
                  <div className="category-list">
                    {categories.map((category) => (
                      <label key={category} className="category-radio">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === category}
                          onChange={() => setSelectedCategory(category)}
                        />
                        <span className="radio-custom"></span>
                        {category}
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="filter-group">
                  <h4>Max Price: ₹{maxPrice.toLocaleString()}</h4>
                  <input 
                    type="range" 
                    min="0" 
                    max="100000" 
                    step="1000" 
                    value={maxPrice} 
                    onChange={(e) => setMaxPrice(Number(e.target.value))} 
                    className="price-slider"
                  />
                  <div className="price-labels">
                    <span>₹0</span>
                    <span>₹100K</span>
                  </div>
                </div>

                <div className="panel-footer">
                  <button className="apply-btn" onClick={() => setShowFilters(false)}>Apply Filters</button>
                  <button className="clear-link" onClick={() => {
                    setSelectedCategory("All");
                    setMaxPrice(100000);
                  }}>Clear All</button>
                </div>
              </aside>
            </div>
          )}
        </div>

        <div className="products-grid">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              <p>No products found matching your filters.</p>
              <button className="secondary-btn" onClick={() => {
                setSelectedCategory("All");
                setMaxPrice(100000);
              }}>Clear Filters</button>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>

        {/* New: Flash Sales Section */}
        {products.some(p => p.isFlashSale) && (
          <div className="flash-sale-section">
            <div className="section-header">
              <div className="title-area">
                <span className="live-indicator">LIVE NOW</span>
                <h2>Flash Sales</h2>
              </div>
              <div className="countdown-container">
                <span>Ends in:</span>
                <FlashCountdown endTime={products.find(p => p.isFlashSale)?.saleEndTime} />
              </div>
            </div>
            <div className="products-grid">
              {products.filter(p => p.isFlashSale).slice(0, 4).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* New: AI Recommendations Section */}
        {Object.keys(trackedCategories).length > 0 && (
          <div className="recommendations-section">
            <div className="section-header">
              <h2>Recommended For You</h2>
            </div>
            <div className="products-grid">
              {products
                .filter(p => {
                  const topCat = Object.entries(trackedCategories).sort((a,b) => b[1] - a[1])[0][0];
                  return p.category === topCat;
                })
                .slice(0, 4)
                .map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </div>
        )}

        {/* ShopMart Style Grocery Section */}
        <div className="shopmart-grocery-section">
          <div className="grocery-top-banner">
            <div className="banner-text">
              <h3>ShopMart <span className="grocery-highlight">Grocery</span></h3>
              <p>Everything at ₹1 | Minimum 50% Off</p>
            </div>
            <button className="grocery-banner-btn">Shop Now</button>
          </div>

          <div className="grocery-deals-container">
            <div className="deals-header">
              <div className="deals-title">
                <h2>Top Deals on Grocery</h2>
                <span className="timer">Ends in 05h : 22m : 10s</span>
              </div>
              <button className="view-all-btn-sm" onClick={() => {
                setSelectedCategory("Grocery");
                window.scrollTo({ top: 400, behavior: 'smooth' });
              }}>VIEW ALL</button>
            </div>

            <div className="deals-scroll">
              {products.filter(p => p.category === "Grocery").map(product => (
                <div key={product.id} className="sm-grocery-card">
                  <div className="sm-img-container">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="sm-info">
                    <h4 className="sm-name">{product.name}</h4>
                    <p className="sm-weight">1 kg / 1 L</p>
                    <div className="sm-price-area">
                      <span className="sm-price">₹{product.price}</span>
                      <span className="sm-old-price">₹{Math.floor(product.price * 1.5)}</span>
                      <span className="sm-discount">50% OFF</span>
                    </div>
                    <button className="sm-add-btn" onClick={() => addToCart(product)}>
                      ADD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
