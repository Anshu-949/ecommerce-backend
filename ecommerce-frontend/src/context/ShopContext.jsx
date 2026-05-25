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
    setActivePanel((current) => (current === panel ? "" : panel));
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
        addToCart
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
