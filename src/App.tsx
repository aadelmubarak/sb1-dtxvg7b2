import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RiskMap from './components/RiskMap';
import MonitoringPanel from './components/MonitoringPanel';
import AlertsPanel from './components/AlertsPanel';
import PredictionsPanel from './components/PredictionsPanel';
import ReportsPanel from './components/ReportsPanel';
import UserManagement from './components/UserManagement';
import { AlertProvider } from './context/AlertContext';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user] = useState({
    name: 'John Mitchell',
    role: 'Mine Safety Manager',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  });

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'risk-map':
        return <RiskMap />;
      case 'monitoring':
        return <MonitoringPanel />;
      case 'alerts':
        return <AlertsPanel />;
      case 'predictions':
        return <PredictionsPanel />;
      case 'reports':
        return <ReportsPanel />;
      case 'users':
        return <UserManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <AlertProvider>
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="flex-1 flex flex-col">
            <Header user={user} />
            <main className="flex-1 overflow-auto">
              {renderActiveComponent()}
            </main>
          </div>
        </div>
      </AlertProvider>
    </ThemeProvider>
  );
};

export default App;