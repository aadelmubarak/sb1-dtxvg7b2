import React from 'react';
import { AlertTriangle, Activity, TrendingUp, Shield, Zap, MapPin } from 'lucide-react';
import RiskGauge from './charts/RiskGauge';
import TrendChart from './charts/TrendChart';
import { useAlerts } from '../context/AlertContext';

const Dashboard: React.FC = () => {
  const { alerts, unacknowledgedCount } = useAlerts();

  const criticalAlerts = alerts.filter(alert => alert.type === 'critical').length;
  const highAlerts = alerts.filter(alert => alert.type === 'high').length;

  const stats = [
    {
      title: 'Overall Risk Level',
      value: '73%',
      change: '+5%',
      changeType: 'increase',
      icon: AlertTriangle,
      color: 'orange'
    },
    {
      title: 'Active Sensors',
      value: '247',
      change: '2 offline',
      changeType: 'warning',
      icon: Activity,
      color: 'blue'
    },
    {
      title: 'Predictions Made',
      value: '1,847',
      change: '+12 today',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Zones Monitored',
      value: '18',
      change: 'All active',
      changeType: 'success',
      icon: Shield,
      color: 'purple'
    }
  ];

  const riskZones = [
    { zone: 'A-7', risk: 89, status: 'Critical', lastUpdate: '2 min ago' },
    { zone: 'B-3', risk: 67, status: 'High', lastUpdate: '5 min ago' },
    { zone: 'C-1', risk: 34, status: 'Medium', lastUpdate: '8 min ago' },
    { zone: 'D-5', risk: 12, status: 'Low', lastUpdate: '10 min ago' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className={`text-sm mt-1 ${
                    stat.changeType === 'increase' ? 'text-red-600' : 
                    stat.changeType === 'warning' ? 'text-yellow-600' : 
                    'text-green-600'
                  }`}>
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${
                  stat.color === 'orange' ? 'bg-orange-100 dark:bg-orange-900' :
                  stat.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900' :
                  stat.color === 'green' ? 'bg-green-100 dark:bg-green-900' :
                  'bg-purple-100 dark:bg-purple-900'
                }`}>
                  <Icon className={`h-6 w-6 ${
                    stat.color === 'orange' ? 'text-orange-600' :
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    'text-purple-600'
                  }`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Gauge */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Current Risk Level</h3>
          <RiskGauge value={73} />
        </div>

        {/* Zone Risk Status */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Zone Risk Status</h3>
          <div className="space-y-3">
            {riskZones.map((zone) => (
              <div key={zone.zone} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <MapPin className={`h-4 w-4 ${
                    zone.status === 'Critical' ? 'text-red-500' :
                    zone.status === 'High' ? 'text-orange-500' :
                    zone.status === 'Medium' ? 'text-yellow-500' :
                    'text-green-500'
                  }`} />
                  <div>
                    <span className="font-medium text-gray-900 dark:text-white">Zone {zone.zone}</span>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{zone.lastUpdate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">{zone.risk}%</span>
                  <p className={`text-xs font-medium ${
                    zone.status === 'Critical' ? 'text-red-500' :
                    zone.status === 'High' ? 'text-orange-500' :
                    zone.status === 'Medium' ? 'text-yellow-500' :
                    'text-green-500'
                  }`}>
                    {zone.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {alerts.slice(0, 4).map((alert) => (
              <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                alert.type === 'critical' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                alert.type === 'high' ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20' :
                alert.type === 'medium' ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' :
                'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              }`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">{alert.title}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{alert.zone}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {Math.floor((Date.now() - alert.timestamp.getTime()) / 60000)}m ago
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trend Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Risk Trend Analysis (Last 24 Hours)</h3>
        <TrendChart />
      </div>
    </div>
  );
};

export default Dashboard;