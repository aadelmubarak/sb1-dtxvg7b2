import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Alert {
  id: string;
  type: 'critical' | 'high' | 'medium' | 'low' | 'info';
  title: string;
  message: string;
  zone: string;
  timestamp: Date;
  acknowledged: boolean;
  actionRequired?: string;
}

interface AlertContextType {
  alerts: Alert[];
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'acknowledged'>) => void;
  acknowledgeAlert: (id: string) => void;
  unacknowledgedCount: number;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'critical',
      title: 'High Risk Zone Alert',
      message: 'Zone A-7 showing 89% rockfall probability - immediate evacuation recommended',
      zone: 'A-7',
      timestamp: new Date(Date.now() - 5 * 60000),
      acknowledged: false,
      actionRequired: 'Immediate evacuation of Zone A-7'
    },
    {
      id: '2',
      type: 'high',
      title: 'Sensor Anomaly Detected',
      message: 'Strain sensor S-143 reporting unusual displacement patterns',
      zone: 'B-3',
      timestamp: new Date(Date.now() - 15 * 60000),
      acknowledged: false,
      actionRequired: 'Inspect sensor S-143 and surrounding area'
    },
    {
      id: '3',
      type: 'medium',
      title: 'Weather Advisory',
      message: 'Heavy rainfall expected in next 6 hours - increased risk monitoring recommended',
      zone: 'All Zones',
      timestamp: new Date(Date.now() - 30 * 60000),
      acknowledged: true
    }
  ]);

  const addAlert = (alertData: Omit<Alert, 'id' | 'timestamp' | 'acknowledged'>) => {
    const newAlert: Alert = {
      ...alertData,
      id: Date.now().toString(),
      timestamp: new Date(),
      acknowledged: false
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ));
  };

  const unacknowledgedCount = alerts.filter(alert => !alert.acknowledged).length;

  return (
    <AlertContext.Provider value={{ alerts, addAlert, acknowledgeAlert, unacknowledgedCount }}>
      {children}
    </AlertContext.Provider>
  );
};

export const useAlerts = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlerts must be used within AlertProvider');
  }
  return context;
};