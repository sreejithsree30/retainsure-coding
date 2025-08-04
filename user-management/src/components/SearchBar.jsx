import React, { useState, useCallback, useEffect } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, onClearSearch }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(async (searchQuery) => {
    if (searchQuery.trim().length < 2) {
      onClearSearch();
      return;
    }

    setIsSearching(true);
    try {
      await onSearch(searchQuery.trim());
    } finally {
      setIsSearching(false);
    }
  }, [onSearch, onClearSearch]);


  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleSearch(query);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, handleSearch]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    onClearSearch();
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search users by name or email..."
          className="search-input"
        />
        {query && (
          <button onClick={handleClear} className="clear-button">
            ×
          </button>
        )}
        {isSearching && (
          <div className="search-spinner">
            <div className="spinner-small"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;