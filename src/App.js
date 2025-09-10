import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ProductForm from './components/ProductForm';
import OrdersTable from './components/OrdersTable';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard darkMode={darkMode} />;
      case 'product':
      case 'sneakers':
        return <ProductForm darkMode={darkMode} activeTab={activeTab} />;
      case 'transaction':
        return <OrdersTable darkMode={darkMode} />;
      default:
        return <Dashboard darkMode={darkMode} />;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <div className="main-content">
        <Header darkMode={darkMode} />
        {renderContent()}
      </div>
    </div>
  );
};

export default App;