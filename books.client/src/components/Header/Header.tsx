import React, { useState, useRef } from 'react';
import './Header.css';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onSearch?: (query: string) => void;
  isSearching?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, onSearch, isSearching }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle search input changes - only update local state, no search
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    // Removed onSearch call - search only happens on form submit or button click
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    if (onSearch) {
      onSearch(''); // This will trigger showing all books
    }
    // Focus back to input after clearing
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleQuickSearch = (query: string) => {
    setSearchQuery(query);
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <header className="app-header">
      <h1>📚 {title}</h1>
      {subtitle && <p>{subtitle}</p>}
      
      {onSearch && (
        <div className="search-container">
          <form onSubmit={handleSubmit} className="search-form">
            <div className="search-input-group">
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={handleInputChange}
                placeholder="Search any book by title, author, or subject (e.g., 'Harry Potter', 'science', 'cooking')..."
                className="search-input"
                disabled={isSearching}
              />
              <button 
                type="submit" 
                className="search-button"
                disabled={isSearching || !searchQuery.trim()}
              >
                {isSearching ? '🔍 Searching...' : '🔍 Search'}
              </button>
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={handleClear}
                  className="clear-button"
                  disabled={isSearching}
                >
                  ✕ Clear
                </button>
              )}
            </div>
          </form>
          
          {!searchQuery && (
            <div className="quick-search">
              <p>Quick searches:</p>
              <div className="quick-search-buttons">
                <button onClick={() => handleQuickSearch('Harry Potter')} className="quick-button">📚 Harry Potter</button>
                <button onClick={() => handleQuickSearch('cooking')} className="quick-button">🍳 Cooking</button>
                <button onClick={() => handleQuickSearch('science')} className="quick-button">� Science</button>
                <button onClick={() => handleQuickSearch('history')} className="quick-button">📜 History</button>
                <button onClick={() => handleQuickSearch('romance')} className="quick-button">� Romance</button>
                <button onClick={() => handleQuickSearch('biography')} className="quick-button">� Biography</button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
