import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { FiFilter, FiX, FiRotateCcw } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import "./AdvancedFiltering.css";

const AdvancedFiltering = ({ onFilter }) => {
  const { products, filterPreferences, updateFilterPreferences } = useContext(ShopContext);
  const [isOpen, setIsOpen] = useState(false);

  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];
  const maxPrice = Math.max(...products.map(p => p.price));

  const handlePriceChange = (min, max) => {
    updateFilterPreferences({ priceRange: { min, max } });
  };

  const handleBrandToggle = (brand) => {
    const updated = filterPreferences.selectedBrands.includes(brand)
      ? filterPreferences.selectedBrands.filter(b => b !== brand)
      : [...filterPreferences.selectedBrands, brand];
    updateFilterPreferences({ selectedBrands: updated });
  };

  const handleRatingToggle = (rating) => {
    const updated = filterPreferences.selectedRatings.includes(rating)
      ? filterPreferences.selectedRatings.filter(r => r !== rating)
      : [...filterPreferences.selectedRatings, rating];
    updateFilterPreferences({ selectedRatings: updated });
  };

  const handleStockToggle = () => {
    updateFilterPreferences({ inStockOnly: !filterPreferences.inStockOnly });
  };

  const handleReset = () => {
    updateFilterPreferences({
      priceRange: { min: 0, max: maxPrice },
      selectedBrands: [],
      selectedRatings: [],
      inStockOnly: false
    });
  };

  const activeFilters = 
    (filterPreferences.selectedBrands?.length || 0) +
    (filterPreferences.selectedRatings?.length || 0) +
    (filterPreferences.inStockOnly ? 1 : 0);

  return (
    <div className="advanced-filtering">
      <button 
        className="filter-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FiFilter />
        <span>Filters</span>
        {activeFilters > 0 && <span className="badge">{activeFilters}</span>}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="filter-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="filter-header">
              <h3>Filters</h3>
              <button 
                className="close-btn"
                onClick={() => setIsOpen(false)}
              >
                <FiX />
              </button>
            </div>

            {/* Price Range */}
            <div className="filter-section">
              <h4>Price Range</h4>
              <div className="price-range">
                <input 
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={filterPreferences.priceRange.min}
                  onChange={(e) => handlePriceChange(parseInt(e.target.value), filterPreferences.priceRange.max)}
                  className="price-slider"
                />
                <input 
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={filterPreferences.priceRange.max}
                  onChange={(e) => handlePriceChange(filterPreferences.priceRange.min, parseInt(e.target.value))}
                  className="price-slider"
                />
              </div>
              <div className="price-display">
                <span>₹{filterPreferences.priceRange.min}</span>
                <span>to</span>
                <span>₹{filterPreferences.priceRange.max}</span>
              </div>
            </div>

            {/* Brands */}
            {brands.length > 0 && (
              <div className="filter-section">
                <h4>Brands</h4>
                <div className="filter-options">
                  {brands.map(brand => (
                    <label key={brand} className="filter-checkbox">
                      <input 
                        type="checkbox"
                        checked={filterPreferences.selectedBrands?.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Ratings */}
            <div className="filter-section">
              <h4>Ratings</h4>
              <div className="filter-options">
                {[5, 4, 3, 2, 1].map(rating => (
                  <label key={rating} className="filter-checkbox">
                    <input 
                      type="checkbox"
                      checked={filterPreferences.selectedRatings?.includes(rating)}
                      onChange={() => handleRatingToggle(rating)}
                    />
                    <span>{rating} ★ & up</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Stock Status */}
            <div className="filter-section">
              <h4>Availability</h4>
              <label className="filter-checkbox">
                <input 
                  type="checkbox"
                  checked={filterPreferences.inStockOnly}
                  onChange={handleStockToggle}
                />
                <span>In Stock Only</span>
              </label>
            </div>

            {/* Reset Button */}
            {activeFilters > 0 && (
              <button 
                className="reset-filters-btn"
                onClick={handleReset}
              >
                <FiRotateCcw /> Reset Filters
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {activeFilters > 0 && (
        <div className="active-filters-tags">
          {filterPreferences.selectedBrands?.map(brand => (
            <span key={brand} className="filter-tag">
              {brand}
              <button onClick={() => handleBrandToggle(brand)}><FiX size={12} /></button>
            </span>
          ))}
          {filterPreferences.selectedRatings?.map(rating => (
            <span key={rating} className="filter-tag">
              {rating}★
              <button onClick={() => handleRatingToggle(rating)}><FiX size={12} /></button>
            </span>
          ))}
          {filterPreferences.inStockOnly && (
            <span className="filter-tag">
              In Stock
              <button onClick={handleStockToggle}><FiX size={12} /></button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default AdvancedFiltering;
