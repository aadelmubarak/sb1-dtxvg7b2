import React, { useState, useEffect } from 'react';
import { Activity, Zap, Gauge, Thermometer, Cloud, ListMusic as Seismic } from 'lucide-react';

const MonitoringPanel: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const sensorData = [
    {
      id: 'S-001',
      name: 'Strain Gauge A-7',
      type: 'strain',
      value: 145,
      unit: 'μɛ',
      status: 'critical',
      threshold: 120,
      icon: Gauge,
      zone: 'A-7'
    },
    {
      id: 'S-002',
      name: 'Displacement B-3',
      type: 'displacement',
      value: 2.3,
      unit: 'mm',
      status: 'warning',
      threshold: 2.0,
      icon: Activity,
      zone: 'B-3'
    },
    {
      id: 'S-003',
      name: 'Pore Pressure C-1',
      type: 'pressure',
      value: 23.4,
      unit: 'kPa',
      status: 'normal',
      threshold: 30.0,
      icon: Zap,
      zone: 'C-1'
    },
    {
      id: 'S-004',
      name: 'Temperature Monitor',
      type: 'temperature',
      value: 24.5,
      unit: '°C',
      status: 'normal',
      threshold: 35.0,
      icon: Thermometer,
      zone: 'All'
    },
    {
      id: 'S-005',
      name: 'Rainfall Gauge',
      type: 'rainfall',
      value: 12.3,
      unit: 'mm/h',
      status: 'warning',
      threshold: 10.0,
      icon: Cloud,
      zone: 'All'
    },
    {
      id: 'S-006',
      name: 'Seismic Monitor',
      type: 'seismic',
      value: 0.8,
      unit: 'g',
      status: 'normal',
      threshold: 1.5,
      icon: Seismic,
      zone: 'All'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-600 bg-red-100 dark:bg-red-900';
      case 'warning': return 'text-orange-600 bg-orange-100 dark:bg-orange-900';
      case 'normal': return 'text-green-600 bg-green-100 dark:bg-green-900';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'critical': return 'Critical';
      case 'warning': return 'Warning';
      case 'normal': return 'Normal';
      default: return 'Unknown';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Live Monitoring</h2>
          <p className="text-gray-600 dark:text-gray-400">Real-time sensor data and environmental conditions</p>
        </div>
        
        <div className="text-right">
          <div className="text-sm text-gray-500 dark:text-gray-400">Current Time</div>
          <div className="text-lg font-mono font-bold text-gray-900 dark:text-white">
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* System Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Sensors</div>
              <div className="text-xl font-bold text-gray-900 dark:text-white">247/250</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Warnings</div>
              <div className="text-xl font-bold text-orange-600">4</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Critical</div>
              <div className="text-xl font-bold text-red-600">2</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Offline</div>
              <div className="text-xl font-bold text-gray-600">3</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {sensorData.map((sensor) => {
          const Icon = sensor.icon;
          const isOverThreshold = sensor.value > sensor.threshold;
          
          return (
            <div key={sensor.id} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${getStatusColor(sensor.status)}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{sensor.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Zone: {sensor.zone}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sensor.status)}`}>
                  {getStatusBadge(sensor.status)}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-end space-x-2">
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    {sensor.value}
                  </span>
                  <span className="text-lg text-gray-600 dark:text-gray-400 mb-1">
                    {sensor.unit}
                  </span>
                </div>

                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      isOverThreshold ? 'bg-red-500' : 
                      sensor.value > sensor.threshold * 0.8 ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{
                      width: `${Math.min((sensor.value / (sensor.threshold * 1.5)) * 100, 100)}%`
                    }}
                  ></div>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    Threshold: {sensor.threshold} {sensor.unit}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {isOverThreshold ? 
                      `+${((sensor.value - sensor.threshold) / sensor.threshold * 100).toFixed(1)}%` :
                      `${(sensor.value / sensor.threshold * 100).toFixed(1)}%`
                    }
                  </span>
                </div>

                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>ID: {sensor.id}</span>
                    <span>Updated: {Math.floor(Math.random() * 30)} sec ago</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Environmental Conditions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Environmental Conditions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">24.5°C</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Temperature</div>
            <div className="text-xs text-green-600 mt-1">Normal Range</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">65%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Humidity</div>
            <div className="text-xs text-green-600 mt-1">Optimal</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">12 km/h</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Wind Speed</div>
            <div className="text-xs text-green-600 mt-1">Light Breeze</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonitoringPanel;