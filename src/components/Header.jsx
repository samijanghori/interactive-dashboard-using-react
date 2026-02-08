import React from 'react';

const Header = ({ title, isDarkTheme, toggleTheme }) => {
  return (
    <header className="dashboard-header">
      <div className="header-title">
        <h1>{title}</h1>
        <p className="header-subtitle">Real-time analytics & visualization</p>
      </div>
      <div className="header-controls">
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {isDarkTheme ? '☀️' : '🌙'}
        </button>
        <span className="theme-label">
          {isDarkTheme ? 'Light Mode' : 'Dark Mode'}
        </span>
      </div>
    </header>
  );
};

export default Header;