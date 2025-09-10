import React from 'react';
import '../styles/Sidebar.css';

const Sidebar = ({ activeTab, setActiveTab, darkMode, setDarkMode }) => {
  return (
    <div className={`sidebar ${darkMode ? 'dark' : ''}`}>
      <div className="logo">
        <span className="logo-icon">||</span>
        <span className="logo-text">NexBoard</span>
      </div>
      
      <div className="company-info">
        <div className="company-avatar">YS</div>
        <span>Yanky Store</span>
      </div>

      <div className="nav-section">
        <div className="nav-label">GENERAL</div>
        <div className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} 
             onClick={() => setActiveTab('dashboard')}>
          <i className="nav-icon">📊</i>
          Dashboard
        </div>
        
        <div className="nav-item expandable">
          <div className="nav-main" onClick={() => setActiveTab('product')}>
            <i className="nav-icon">📦</i>
            Product (119)
            <i className="expand-icon">⌄</i>
          </div>
          <div className="nav-subitems">
            <div className={`nav-subitem ${activeTab === 'sneakers' ? 'active' : ''}`} 
                 onClick={() => setActiveTab('sneakers')}>
              Sneakers
            </div>
            <div className="nav-subitem">Jacket</div>
            <div className="nav-subitem">T-Shirt</div>
            <div className="nav-subitem">Bag</div>
          </div>
        </div>

        <div className={`nav-item ${activeTab === 'transaction' ? 'active' : ''}`}
             onClick={() => setActiveTab('transaction')}>
          <i className="nav-icon">💳</i>
          Transaction (441)
        </div>
        
        <div className="nav-item">
          <i className="nav-icon">👥</i>
          Customers
        </div>
        
        <div className="nav-item">
          <i className="nav-icon">📈</i>
          Sales Report
        </div>
      </div>

      <div className="nav-section">
        <div className="nav-label">TOOLS</div>
        <div className="nav-item">
          <i className="nav-icon">⚙️</i>
          Account & Settings
        </div>
        <div className="nav-item">
          <i className="nav-icon">❓</i>
          Help
        </div>
        <div className="nav-item">
          <i className="nav-icon">🌙</i>
          Dark Mode
          <div className="toggle-switch" onClick={() => setDarkMode(!darkMode)}>
            <div className={`toggle-slider ${darkMode ? 'active' : ''}`}></div>
          </div>
        </div>
      </div>

      <div className="user-profile">
        <div className="user-avatar">GH</div>
        <div className="user-info">
          <div className="user-name">Guy Hawkins</div>
          <div className="user-role">Admin</div>
        </div>
        <i className="dropdown-icon">⌄</i>
      </div>
    </div>
  );
};

export default Sidebar;