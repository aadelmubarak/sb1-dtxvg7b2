import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Filter, Search, Bell } from 'lucide-react';
import { useAlerts, Alert } from '../context/AlertContext';

const AlertsPanel: React.FC = () => {
  const { alerts, acknowledgeAlert } = useAlerts();
  const [filter, setFilter] = useState<'all' | 'unacknowledged' | 'critical' | 'high'>('all');
  const [search, setSearch] = useState('');

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(search.toLowerCase()) ||
                         alert.zone.toLowerCase().includes(search.toLowerCase());
    
    switch (filter) {
      case 'unacknowledged':
        return !alert.acknowledged && matchesSearch;
      case 'critical':
        return alert.type === 'critical' && matchesSearch;
      case 'high':
        return alert.type === 'high' && matchesSearch;
      default:
        return matchesSearch;
    }
  });

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'critical':
      case 'high':
        return AlertTriangle;
      case 'medium':
      case 'low':
        return Bell;
      default:
        return Bell;
    }
  };

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'critical':
        return 'border-red-500 bg-red-50 dark:bg-red-900/20';
      case 'high':
        return 'border-orange-500 bg-orange-50 dark:bg-orange-900/20';
      case 'medium':
        return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'low':
        return 'border-blue-500 bg-blue-50 dark:bg-blue-900/20';
      default:
        return 'border-gray-500 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const getStatusColor = (type: Alert['type']) => {
    switch (type) {
      case 'critical':
        return 'text-red-600';
      case 'high':
        return 'text-orange-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Alert Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Monitor and manage system alerts</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search alerts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">All Alerts</option>
            <option value="unacknowledged">Unacknowledged</option>
            <option value="critical">Critical</option>
            <option value="high">High Priority</option>
          </select>
        </div>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Critical Alerts</div>
              <div className="text-xl font-bold text-red-600">
                {alerts.filter(a => a.type === 'critical').length}
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Bell className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">High Priority</div>
              <div className="text-xl font-bold text-orange-600">
                {alerts.filter(a => a.type === 'high').length}
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Unacknowledged</div>
              <div className="text-xl font-bold text-yellow-600">
                {alerts.filter(a => !a.acknowledged).length}
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Resolved Today</div>
              <div className="text-xl font-bold text-green-600">12</div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 text-center">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Alerts Found</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {search ? 'No alerts match your search criteria.' : 'No alerts match the selected filter.'}
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const Icon = getAlertIcon(alert.type);
            
            return (
              <div
                key={alert.id}
                className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 ${getAlertColor(alert.type)} ${
                  !alert.acknowledged ? 'border border-gray-200 dark:border-gray-700' : 'opacity-75'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`p-2 rounded-lg ${getAlertColor(alert.type)}`}>
                      <Icon className={`h-5 w-5 ${getStatusColor(alert.type)}`} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {alert.title}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.type)} bg-current bg-opacity-10`}>
                          {alert.type.toUpperCase()}
                        </span>
                        {!alert.acknowledged && (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200">
                            NEW
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-700 dark:text-gray-300 mb-3">{alert.message}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>Zone: <span className="font-medium">{alert.zone}</span></span>
                        <span>
                          {Math.floor((Date.now() - alert.timestamp.getTime()) / 60000)} minutes ago
                        </span>
                      </div>
                      
                      {alert.actionRequired && (
                        <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                            Action Required:
                          </div>
                          <div className="text-sm text-blue-700 dark:text-blue-300">
                            {alert.actionRequired}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {alert.acknowledged ? (
                      <span className="flex items-center space-x-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Acknowledged</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        Acknowledge
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;