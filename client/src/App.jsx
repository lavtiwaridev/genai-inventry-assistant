import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Brain, Package, ShoppingCart, Users, FileText, Hexagon, LogOut, Shield } from 'lucide-react';
import './App.css';
import Dashboard from './views/Dashboard';
import AIAssistant from './views/AIAssistant';
import Inventory from './views/Inventory';
import Products from './views/Products';
import Suppliers from './views/Suppliers';
import Orders from './views/Orders';
import Login from './views/Login';
import UsersView from './views/Users';
import Landing from './views/Landing';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setShowLogin(window.location.hash === '#login');
    };
    
    // Set initial state based on URL
    handlePopState();
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateLogin = () => {
    window.history.pushState(null, '', '#login');
    setShowLogin(true);
  };
  
  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.history.pushState(null, '', window.location.pathname);
      setShowLogin(false);
    }
  };

  const handleLogin = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', jwtToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setActiveTab('Dashboard');
  };

  const allMenuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'AI', icon: Brain },
    { name: 'Inventory', icon: Package },
    { name: 'Products', icon: ShoppingCart },
    { name: 'Suppliers', icon: Users },
    { name: 'Orders', icon: FileText },
    { name: 'Users', icon: Shield }
  ];
  
  const menuItems = allMenuItems.filter(item => {
    if (item.name === 'Users' && user?.role !== 'Admin') return false;
    if (user?.role === 'Staff' && item.name === 'Suppliers') return false;
    return true;
  });

  const renderContent = () => {
    const userRole = user?.role;
    switch (activeTab) {
      case 'Dashboard': return <Dashboard />;
      case 'AI': return <AIAssistant />;
      case 'Inventory': return <Inventory userRole={userRole} />;
      case 'Products': return <Products userRole={userRole} />;
      case 'Suppliers': return <Suppliers userRole={userRole} />;
      case 'Orders': return <Orders userRole={userRole} />;
      case 'Users': return <UsersView userRole={userRole} />;
      default: return <Dashboard />;
    }
  };

  if (!user || !token) {
    if (!showLogin) {
      return <Landing onNavigateLogin={handleNavigateLogin} />;
    }
    return <Login onLogin={handleLogin} onBack={handleBack} />;
  }

  return (
    <div className="app-container">
      <header className="topbar">
        <div className="brand">
          <Hexagon size={28} />
          Gen AI Inventory Assistant
        </div>
        <button 
          className="btn btn-secondary" 
          onClick={handleLogout}
          title={`Logout (${user.name})`}
        >
          <span className="header-username">{user.name}</span>
          <LogOut size={18} />
        </button>
      </header>
      
      <div className="main-container">
        <aside className="sidebar">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`sidebar-item ${activeTab === item.name ? 'active' : ''}`}
                onClick={() => setActiveTab(item.name)}
              >
                <Icon />
                {item.name}
              </button>
            );
          })}
        </aside>
        
        <main className="content-area">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
