import React from 'react';
import '../styles/Header.css';

const Header = ({ darkMode }) => {
  return (
    <div className={`header ${darkMode ? 'dark' : ''}`}>
      <div className="search-box">
        <input type="text" placeholder="Search product" />
        <i className="search-icon">🔍</i>
      </div>
      <div className="header-actions">
        <div className="notification-icon">
          📧
          <span className="badge">3</span>
        </div>
        <div className="notification-icon">
          🔔
          <span className="badge">1</span>
        </div>
        <div className="user-menu">
          <div className="user-avatar">GH</div>
          <span>Guy Hawkins</span>
        </div>
      </div>
    </div>
  );
};

export default Header;