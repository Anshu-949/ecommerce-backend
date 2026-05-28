import { createContext, useState, useEffect } from "react";
import { products as initialProducts, categories } from "../data/products";

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [productList, setProductList] = useState(() => {
    const saved = localStorage.getItem("shopmart_products");
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("shopmart_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("shopmart_wishlist");
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("shopmart_orders");
    return saved ? JSON.parse(saved) : [];
  });
  const [activePanel, setActivePanel] = useState("");
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("shopmart_user");
    return saved ? JSON.parse(saved) : null;
  });
  
  const [trackedCategories, setTrackedCategories] = useState(() => {
    const saved = localStorage.getItem("shopmart_tracking");
    return saved ? JSON.parse(saved) : {};
  });

  const [toasts, setToasts] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currency, setCurrency] = useState(() => {
    const saved = localStorage.getItem("shopmart_currency");
    return saved ? JSON.parse(saved) : { code: "INR", symbol: "₹", rate: 1 };
  });
  // New: search query for live search & filters
  const [searchQuery, setSearchQuery] = useState('');
  // New: helper to add loyalty points (coins)
  const addPoints = (amount) => {
    setUser(prev => ({
      ...prev,
      coins: (prev.coins || 0) + amount,
    }));
    addToast(`Earned ${amount} ShopMart Coins!`, 'success');
  };
  const [compareList, setCompareList] = useState([]);
  const [isGiftMode, setIsGiftMode] = useState(false);
  const [quests, setQuests] = useState(() => {
    const saved = localStorage.getItem("shopmart_quests");
    const initialQuests = [
      { id: 1, title: "Explorer", description: "View 3 different products", goal: 3, current: 0, reward: 50, completed: false, claimed: false, type: "view" },
      { id: 2, title: "Wishmaster", description: "Add 2 items to your wishlist", goal: 2, current: 0, reward: 30, completed: false, claimed: false, type: "wishlist" },
      { id: 3, title: "Big Spender", description: "Add an item over ₹5000 to cart", goal: 1, current: 0, reward: 100, completed: false, claimed: false, type: "premium_cart" }
    ];
    return saved ? JSON.parse(saved) : initialQuests;
  });

  // NEW: Product Reviews & Ratings
  const [productReviews, setProductReviews] = useState(() => {
    const saved = localStorage.getItem("shopmart_reviews");
    return saved ? JSON.parse(saved) : {};
  });

  // NEW: Product Notifications/Alerts
  const [productAlerts, setProductAlerts] = useState(() => {
    const saved = localStorage.getItem("shopmart_alerts");
    return saved ? JSON.parse(saved) : [];
  });

  // NEW: Advanced Filters Preferences
  const [filterPreferences, setFilterPreferences] = useState(() => {
    const saved = localStorage.getItem("shopmart_filters");
    return saved ? JSON.parse(saved) : {
      priceRange: { min: 0, max: 100000 },
      selectedBrands: [],
      selectedRatings: [],
      inStockOnly: false
    };
  });

  // NEW: Wishlist Collections (multiple wishlists)
  const [wishlistCollections, setWishlistCollections] = useState(() => {
    const saved = localStorage.getItem("shopmart_wishlist_collections");
    return saved ? JSON.parse(saved) : [
      { id: "default", name: "My Wishlist", items: [] }
    ];
  });

  // NEW: Saved Addresses
  const [savedAddresses, setSavedAddresses] = useState(() => {
    const saved = localStorage.getItem("shopmart_addresses");
    return saved ? JSON.parse(saved) : [];
  });

  // NEW: Payment Methods
  const [paymentMethods, setPaymentMethods] = useState(() => {
    const saved = localStorage.getItem("shopmart_payment_methods");
    return saved ? JSON.parse(saved) : [];
  });

  // NEW: Return Requests
  const [returnRequests, setReturnRequests] = useState(() => {
    const saved = localStorage.getItem("shopmart_returns");
    return saved ? JSON.parse(saved) : [];
  });

  // NEW: Order Tracking with detailed status
  const [orderTracking, setOrderTracking] = useState(() => {
    const saved = localStorage.getItem("shopmart_order_tracking");
    return saved ? JSON.parse(saved) : {};
  });

  // NEW: Browse History for recommendations
  const [browseHistory, setBrowseHistory] = useState(() => {
    const saved = localStorage.getItem("shopmart_browse_history");
    return saved ? JSON.parse(saved) : [];
  });

  // NEW: Social Features (likes, shares)
  const [socialFeatures, setSocialFeatures] = useState(() => {
    const saved = localStorage.getItem("shopmart_social");
    return saved ? JSON.parse(saved) : {
      likedProducts: [],
      sharedWishlists: [],
      followedBrands: []
    };
  });

  const exchangeRates = {
    INR: { symbol: "₹", rate: 1 },
    USD: { symbol: "$", rate: 0.012 },
    EUR: { symbol: "€", rate: 0.011 }
  };

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem("shopmart_products", JSON.stringify(productList));
  }, [productList]);

  useEffect(() => {
    localStorage.setItem("shopmart_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("shopmart_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("shopmart_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("shopmart_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("shopmart_tracking", JSON.stringify(trackedCategories));
  }, [trackedCategories]);

  useEffect(() => {
    localStorage.setItem("shopmart_currency", JSON.stringify(currency));
  }, [currency]);

  useEffect(() => {
    localStorage.setItem("shopmart_quests", JSON.stringify(quests));
  }, [quests]);

  // Persistence effects for new features
  useEffect(() => {
    localStorage.setItem("shopmart_reviews", JSON.stringify(productReviews));
  }, [productReviews]);

  useEffect(() => {
    localStorage.setItem("shopmart_alerts", JSON.stringify(productAlerts));
  }, [productAlerts]);

  useEffect(() => {
    localStorage.setItem("shopmart_filters", JSON.stringify(filterPreferences));
  }, [filterPreferences]);

  useEffect(() => {
    localStorage.setItem("shopmart_wishlist_collections", JSON.stringify(wishlistCollections));
  }, [wishlistCollections]);

  useEffect(() => {
    localStorage.setItem("shopmart_addresses", JSON.stringify(savedAddresses));
  }, [savedAddresses]);

  useEffect(() => {
    localStorage.setItem("shopmart_payment_methods", JSON.stringify(paymentMethods));
  }, [paymentMethods]);

  useEffect(() => {
    localStorage.setItem("shopmart_returns", JSON.stringify(returnRequests));
  }, [returnRequests]);

  useEffect(() => {
    localStorage.setItem("shopmart_order_tracking", JSON.stringify(orderTracking));
  }, [orderTracking]);

  useEffect(() => {
    localStorage.setItem("shopmart_browse_history", JSON.stringify(browseHistory));
  }, [browseHistory]);

  useEffect(() => {
    localStorage.setItem("shopmart_social", JSON.stringify(socialFeatures));
  }, [socialFeatures]);

  const changeCurrency = (code) => {
    if (exchangeRates[code]) {
      setCurrency({ code, ...exchangeRates[code] });
      addToast(`Currency changed to ${code}`, "info");
    }
  };

  const trackCategory = (category) => {
    if (!category || category === "All") return;
    setTrackedCategories(prev => ({
      ...prev,
      [category]: (prev[category] || 0) + 1
    }));
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const newTheme = !prev;
      localStorage.setItem("theme", newTheme ? "dark" : "light");
      document.documentElement.setAttribute("data-theme", newTheme ? "dark" : "light");
      return newTheme;
    });
  };

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const login = (email) => {
    const isAdmin = email === "admin@shopmart.com";
    setUser({ 
      name: email.split("@")[0], 
      email, 
      joined: new Date().toLocaleDateString(),
      isAdmin,
      coins: 100,
      walletBalance: 0,
      tier: "Bronze",
      lastSpinDate: null
    });
    addToast(`Welcome back, ${email.split("@")[0]}! ${isAdmin ? "(Admin)" : ""}`);
    return isAdmin;
  };

  const logout = () => {
    setUser(null);
    closePanel();
    addToast("Logged out successfully.", "info");
  };

  const spinDailyWheel = () => {
    if (!user) {
      addToast("Please login to spin the wheel", "error");
      return null;
    }
    const today = new Date().toDateString();
    if (user.lastSpinDate === today) {
      addToast("You already spun the wheel today!", "warning");
      return null;
    }

    const prizes = [
      { id: 0, type: "coins", amount: 50, label: "50 Coins" },
      { id: 1, type: "wallet", amount: 20, label: "₹20 Wallet" },
      { id: 2, type: "coins", amount: 100, label: "100 Coins" },
      { id: 3, type: "none", amount: 0, label: "Empty", toastLabel: "Better luck next time!" },
      { id: 4, type: "wallet", amount: 50, label: "₹50 Wallet" },
      { id: 5, type: "none", amount: 0, label: "Better Luck", toastLabel: "Better luck next time!" }
    ];

    const prize = prizes[Math.floor(Math.random() * prizes.length)];
    
    setUser(prev => ({
      ...prev,
      lastSpinDate: today,
      coins: prize.type === "coins" ? (prev.coins || 0) + prize.amount : prev.coins,
      walletBalance: prize.type === "wallet" ? (prev.walletBalance || 0) + prize.amount : prev.walletBalance
    }));

    if (prize.type !== "none") {
      addToast(`Congrats! You won ${prize.label}`);
    } else {
      addToast(prize.toastLabel, "info");
    }

    return prize;
  };

  const updateQuestProgress = (type, value = 1, metadata = {}) => {
    setQuests(prev => prev.map(q => {
      if (q.type === type && !q.completed) {
        let newCurrent = q.current;
        if (type === "premium_cart") {
          if (metadata.price >= 5000) newCurrent = 1;
        } else {
          newCurrent = q.current + value;
        }
        
        const isCompleted = newCurrent >= q.goal;
        if (isCompleted && !q.completed) {
          addToast(`Quest Completed: ${q.title}!`, "success");
        }
        return { ...q, current: newCurrent, completed: isCompleted };
      }
      return q;
    }));
  };

  const claimQuestReward = (id) => {
    const quest = quests.find(q => q.id === id);
    if (quest && quest.completed && !quest.claimed) {
      setUser(prev => ({
        ...prev,
        coins: (prev.coins || 0) + quest.reward
      }));
      setQuests(prev => prev.map(q => q.id === id ? { ...q, claimed: true } : q));
      addToast(`Claimed ${quest.reward} ShopMart Coins!`);
    }
  };

  const toggleGiftMode = () => setIsGiftMode(prev => !prev);

  const getRecommendations = () => {
    const favoriteCategory = Object.entries(trackedCategories)
      .sort(([,a], [,b]) => b - a)[0]?.[0];
    
    if (!favoriteCategory) return productList.slice(0, 4);

    const recommended = productList
      .filter(p => p.category === favoriteCategory)
      .concat(productList.filter(p => p.category !== favoriteCategory))
      .filter((v, i, a) => a.findIndex(t => (t.id === v.id)) === i);
    
    return recommended.slice(0, 4);
  };

  const getUserTier = () => {
    if (!user) return "Bronze";
    const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
    if (totalSpent > 50000) return "Gold";
    if (totalSpent > 10000) return "Silver";
    return "Bronze";
  };

  const addReview = (productId, review) => {
    setProductList(prev => prev.map(p => {
      if (p.id === productId) {
        const newReviews = [review, ...(p.reviews || [])];
        return { ...p, reviews: newReviews };
      }
      return p;
    }));
    addToast("Review added successfully!");
    updateQuestProgress("review");
  };

  const addToCompare = (product) => {
    setCompareList(prev => {
      if (prev.find(p => p.id === product.id)) return prev;
      if (prev.length >= 3) {
        addToast("Comparison limit reached (max 3)", "warning");
        return prev;
      }
      addToast(`${product.name} added to compare`);
      return [...prev, product];
    });
  };

  const removeFromCompare = (id) => {
    setCompareList(prev => prev.filter(p => p.id !== id));
  };

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: `PROD-${Date.now()}`,
      reviews: [],
      rating: 0
    };
    setProductList(prev => [newProduct, ...prev]);
    addToast(`${product.name} added successfully!`);
  };

  const updateProduct = (id, updatedData) => {
    setProductList(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
    addToast("Product updated successfully!");
  };

  const deleteProduct = (id) => {
    setProductList(prev => prev.filter(p => p.id !== id));
    addToast("Product deleted successfully!", "info");
  };

  const placeOrder = (shippingInfo, total) => {
    if (cart.length === 0) return null;
    const earnedCoins = Math.floor(total * 0.05);
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total,
      shippingInfo,
      status: "Processing",
      earnedCoins,
      isGift: isGiftMode
    };

    setOrders(prev => [newOrder, ...prev]);
    if (user) {
      setUser(prev => ({ 
        ...prev, 
        coins: (prev.coins || 0) + earnedCoins,
        walletBalance: isGiftMode ? Math.max(0, prev.walletBalance - 50) : prev.walletBalance // Example deduction for gift wrap if paid via wallet
      }));
    }
    setCart([]);
    setIsGiftMode(false);
    return newOrder;
  };

  const togglePanel = (panel) => {
    console.log("togglePanel called with:", panel, "current activePanel:", activePanel);
    setActivePanel((current) => {
      const newPanel = current === panel ? "" : panel;
      console.log("togglePanel updating activePanel from", current, "to", newPanel);
      return newPanel;
    });
  };

  const closePanel = () => setActivePanel("");

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    addToast(`${product.name} added to cart`);
    setActivePanel("cart");
    updateQuestProgress("cart");
    updateQuestProgress("premium_cart", 1, { price: product.salePrice || product.price });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQ = item.quantity + delta;
          return { ...item, quantity: newQ > 0 ? newQ : 1 };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    addToast("Item removed from cart", "info");
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const isThere = prev.some((item) => item.id === product.id);
      if (isThere) {
        addToast(`${product.name} removed from wishlist`, "info");
        return prev.filter((item) => item.id !== product.id);
      }
      addToast(`${product.name} added to wishlist`);
      updateQuestProgress("wishlist");
      return [...prev, product];
    });
  };

  // ============ NEW FUNCTIONS FOR NEW FEATURES ============

  // Review & Rating Functions
  const addProductReview = (productId, review) => {
    const { rating, text, userName } = review;
    setProductReviews(prev => ({
      ...prev,
      [productId]: [...(prev[productId] || []), { 
        id: Date.now(), 
        rating, 
        text, 
        userName: userName || user?.name || "Anonymous",
        date: new Date().toLocaleDateString(),
        helpful: 0,
        verified: true
      }]
    }));
    setProductList(prev => prev.map(p => {
      if (p.id === productId) {
        const allReviews = productReviews[productId] || [];
        const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0) + rating;
        const avgRating = totalRating / (allReviews.length + 1);
        return { ...p, rating: avgRating, reviewCount: allReviews.length + 1 };
      }
      return p;
    }));
    addToast("Review submitted successfully!");
  };

  const getProductReviews = (productId) => {
    return productReviews[productId] || [];
  };

  // Product Alerts/Notifications
  const setProductAlert = (productId, alertType) => {
    const product = productList.find(p => p.id === productId);
    if (!product) return;
    
    const alert = {
      id: Date.now(),
      productId,
      productName: product.name,
      alertType, // "back-in-stock", "price-drop", "sale-start"
      createdAt: new Date().toLocaleDateString(),
      active: true
    };
    setProductAlerts(prev => [...prev, alert]);
    addToast(`Alert set for ${product.name}!`);
  };

  const removeProductAlert = (alertId) => {
    setProductAlerts(prev => prev.filter(a => a.id !== alertId));
    addToast("Alert removed");
  };

  // Advanced Filtering
  const updateFilterPreferences = (filters) => {
    setFilterPreferences(prev => ({ ...prev, ...filters }));
  };

  const applyFilters = (products) => {
    return products.filter(p => {
      const price = p.salePrice || p.price;
      if (price < filterPreferences.priceRange.min || price > filterPreferences.priceRange.max) return false;
      if (filterPreferences.selectedBrands.length > 0 && !filterPreferences.selectedBrands.includes(p.brand)) return false;
      if (filterPreferences.selectedRatings.length > 0 && !filterPreferences.selectedRatings.some(r => p.rating >= r)) return false;
      if (filterPreferences.inStockOnly && p.stock <= 0) return false;
      return true;
    });
  };

  // Wishlist Collections (Multiple Wishlists)
  const createWishlistCollection = (name) => {
    const newCollection = {
      id: `wl-${Date.now()}`,
      name,
      items: [],
      createdAt: new Date().toLocaleDateString()
    };
    setWishlistCollections(prev => [...prev, newCollection]);
    addToast(`Wishlist "${name}" created!`);
    return newCollection.id;
  };

  const addToWishlistCollection = (collectionId, product) => {
    setWishlistCollections(prev => prev.map(collection => {
      if (collection.id === collectionId) {
        const exists = collection.items.some(i => i.id === product.id);
        if (!exists) {
          return { ...collection, items: [...collection.items, product] };
        }
      }
      return collection;
    }));
    addToast(`${product.name} added to collection!`);
  };

  const removeFromWishlistCollection = (collectionId, productId) => {
    setWishlistCollections(prev => prev.map(collection => {
      if (collection.id === collectionId) {
        return { ...collection, items: collection.items.filter(i => i.id !== productId) };
      }
      return collection;
    }));
  };

  const deleteWishlistCollection = (collectionId) => {
    if (collectionId === "default") {
      addToast("Cannot delete default wishlist", "error");
      return;
    }
    setWishlistCollections(prev => prev.filter(c => c.id !== collectionId));
    addToast("Wishlist deleted");
  };

  const shareWishlistCollection = (collectionId) => {
    const collection = wishlistCollections.find(c => c.id === collectionId);
    if (!collection) return null;
    const shareLink = `${window.location.origin}?shared_wishlist=${btoa(JSON.stringify(collection))}`;
    setSocialFeatures(prev => ({
      ...prev,
      sharedWishlists: [...prev.sharedWishlists, { id: collectionId, link: shareLink, sharedAt: new Date().toLocaleDateString() }]
    }));
    addToast("Wishlist link copied! Ready to share.");
    return shareLink;
  };

  // Address Management
  const addAddress = (address) => {
    const newAddress = {
      id: Date.now(),
      ...address,
      isDefault: savedAddresses.length === 0
    };
    setSavedAddresses(prev => [...prev, newAddress]);
    addToast("Address added successfully!");
    return newAddress.id;
  };

  const updateAddress = (addressId, address) => {
    setSavedAddresses(prev => prev.map(a => a.id === addressId ? { ...a, ...address } : a));
    addToast("Address updated!");
  };

  const deleteAddress = (addressId) => {
    setSavedAddresses(prev => prev.filter(a => a.id !== addressId));
    addToast("Address deleted");
  };

  const setDefaultAddress = (addressId) => {
    setSavedAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === addressId })));
  };

  // Payment Methods
  const addPaymentMethod = (method) => {
    const newMethod = {
      id: Date.now(),
      ...method,
      lastFour: method.cardNumber ? method.cardNumber.slice(-4) : "",
      isDefault: paymentMethods.length === 0
    };
    setPaymentMethods(prev => [...prev, newMethod]);
    addToast("Payment method added!");
    return newMethod.id;
  };

  const removePaymentMethod = (methodId) => {
    setPaymentMethods(prev => prev.filter(m => m.id !== methodId));
    addToast("Payment method removed");
  };

  const setDefaultPaymentMethod = (methodId) => {
    setPaymentMethods(prev => prev.map(m => ({ ...m, isDefault: m.id === methodId })));
  };

  // Return Request Management
  const requestReturn = (orderId, items, reason) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return null;

    const returnRequest = {
      id: `RET-${Date.now()}`,
      orderId,
      items,
      reason,
      status: "pending", // pending, approved, rejected, refunded
      requestedAt: new Date().toLocaleDateString(),
      notes: ""
    };
    setReturnRequests(prev => [...prev, returnRequest]);
    addToast("Return request submitted!");
    return returnRequest.id;
  };

  const updateReturnStatus = (returnId, status, notes = "") => {
    setReturnRequests(prev => prev.map(r => 
      r.id === returnId ? { ...r, status, notes, updatedAt: new Date().toLocaleDateString() } : r
    ));
    addToast(`Return status updated to ${status}!`);
  };

  // Order Tracking with detailed status
  const updateOrderStatus = (orderId, status, trackingInfo = {}) => {
    setOrderTracking(prev => ({
      ...prev,
      [orderId]: {
        status,
        trackingId: trackingInfo.trackingId || "",
        estimatedDelivery: trackingInfo.estimatedDelivery || "",
        lastUpdate: new Date().toLocaleDateString(),
        timeline: [...(prev[orderId]?.timeline || []), {
          status,
          timestamp: new Date().toLocaleTimeString(),
          message: trackingInfo.message || ""
        }]
      }
    }));
  };

  const getOrderTracking = (orderId) => {
    return orderTracking[orderId] || {
      status: "processing",
      trackingId: "",
      estimatedDelivery: "",
      lastUpdate: "",
      timeline: []
    };
  };

  // Browse History for Recommendations
  const addToBrowseHistory = (product) => {
    setBrowseHistory(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [{ ...product, viewedAt: new Date().toISOString() }, ...filtered].slice(0, 50);
    });
  };

  // Social Features
  const toggleLikeProduct = (productId) => {
    setSocialFeatures(prev => ({
      ...prev,
      likedProducts: prev.likedProducts.includes(productId)
        ? prev.likedProducts.filter(id => id !== productId)
        : [...prev.likedProducts, productId]
    }));
  };

  const followBrand = (brandName) => {
    setSocialFeatures(prev => ({
      ...prev,
      followedBrands: prev.followedBrands.includes(brandName)
        ? prev.followedBrands.filter(b => b !== brandName)
        : [...prev.followedBrands, brandName]
    }));
    addToast(`Following ${brandName}!`);
  };

  const shareProduct = (productId, platform) => {
    const product = productList.find(p => p.id === productId);
    if (!product) return;
    
    const shareUrl = `${window.location.origin}/product/${productId}`;
    const shareText = `Check out ${product.name} on ShopMart: ${shareUrl}`;
    
    addToast(`${product.name} ready to share on ${platform}!`);
    return { url: shareUrl, text: shareText };
  };

  // Frequently Bought Together (Product Recommendations)
  const getFrequentlyBoughtTogether = (productId, limit = 3) => {
    const product = productList.find(p => p.id === productId);
    if (!product) return [];
    
    return productList
      .filter(p => p.id !== productId && p.category === product.category)
      .slice(0, limit);
  };

  // Enhanced Recommendations
  const getEnhancedRecommendations = (limit = 6) => {
    if (browseHistory.length > 0) {
      const browsedCategories = [...new Set(browseHistory.map(p => p.category))];
      return productList
        .filter(p => browsedCategories.includes(p.category))
        .filter(p => !wishlist.some(w => w.id === p.id))
        .slice(0, limit);
    }
    return getRecommendations().slice(0, limit);
  };

  return (
    <ShopContext.Provider
      value={{
        products: productList,
        categories,
        cart,
        wishlist,
        orders,
        activePanel,
        user,
        toasts,
        isDarkMode,
        currency,
        changeCurrency,
        compareList,
        addToCompare,
        removeFromCompare,
        addProduct,
        updateProduct,
        deleteProduct,
        addReview,
        toggleTheme,
        login,
        logout,
        placeOrder,
        togglePanel,
        closePanel,
        searchQuery,
        setSearchQuery,
        addPoints,
        updateQuantity,
        removeFromCart,
        toggleWishlist,
        trackCategory,
        trackedCategories,
        addToast,
        spinDailyWheel,
        isGiftMode,
        toggleGiftMode,
        getRecommendations,
        userTier: getUserTier(),
        quests,
        updateQuestProgress,
        claimQuestReward,
        addToCart,
        // NEW FUNCTIONS
        addProductReview,
        getProductReviews,
        productReviews,
        setProductAlert,
        removeProductAlert,
        productAlerts,
        updateFilterPreferences,
        applyFilters,
        filterPreferences,
        createWishlistCollection,
        addToWishlistCollection,
        removeFromWishlistCollection,
        deleteWishlistCollection,
        shareWishlistCollection,
        wishlistCollections,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        savedAddresses,
        addPaymentMethod,
        removePaymentMethod,
        setDefaultPaymentMethod,
        paymentMethods,
        requestReturn,
        updateReturnStatus,
        returnRequests,
        updateOrderStatus,
        getOrderTracking,
        orderTracking,
        addToBrowseHistory,
        browseHistory,
        toggleLikeProduct,
        followBrand,
        shareProduct,
        socialFeatures,
        getFrequentlyBoughtTogether,
        getEnhancedRecommendations
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
