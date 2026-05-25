import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';

/**
 * SearchBar component
 * Props:
 *  - value: current search query string
 *  - onChange: function to update search query in context
 *  - placeholder: optional placeholder text
 */
const SearchBar = ({ value = '', onChange, placeholder = 'Search...' }) => {
  const [internal, setInternal] = useState(value);

  // Debounce input updates to avoid excessive renders
  useEffect(() => {
    const handler = setTimeout(() => {
      if (onChange) onChange(internal.trim());
    }, 300);
    return () => clearTimeout(handler);
  }, [internal, onChange]);

  // Sync with external value changes
  useEffect(() => {
    setInternal(value);
  }, [value]);

  return (
    <div className="search-bar">
      <FaSearch className="search-icon" />
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={internal}
        onChange={(e) => setInternal(e.target.value)}
        aria-label="Search products"
      />
    </div>
  );
};

export default SearchBar;
