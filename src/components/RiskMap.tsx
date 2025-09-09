import React, { useState } from 'react';
import { MapPin, Zap, Eye, Plus, Minus } from 'lucide-react';

const RiskMap: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const zones = [
    { id: 'A-7', x: 30, y: 20, risk: 89, status: 'Critical', sensors: 12 },
    { id: 'B-3', x: 50, y: 35, risk: 67, status: 'High', sensors: 8 },
    { id: 'C-1', x: 70, y: 50, risk: 34, status: 'Medium', sensors: 6 },
    { id: 'D-5', x: 25, y: 60, risk: 12, status: 'Low', sensors: 4 },
    { id: 'E-2', x: 80, y: 25, risk: 45, status: 'Medium', sensors: 7 },
    { id: 'F-8', x: 40, y: 75, risk: 78, status: 'High', sensors: 9 }
  ];

  const sensors = [
    { id: 'S-001', x: 32, y: 22, type: 'strain', status: 'active' },
    { id: 'S-002', x: 48, y: 37, type: 'displacement', status: 'active' },
    { id: 'S-003', x: 68, y: 48, type: 'pore-pressure', status: 'warning' },
    { id: 'S-004', x: 27, y: 58, type: 'strain', status: 'active' },
    { id: 'S-005', x: 78, y: 27, type: 'seismic', status: 'offline' }
  ];

  const getRiskColor = (risk: number) => {
    if (risk >= 80) return 'bg-red-500 border-red-600';
    if (risk >= 60) return 'bg-orange-500 border-orange-600';
    if (risk >= 40) return 'bg-yellow-500 border-yellow-600';
    return 'bg-green-500 border-green-600';
  };

  const getSensorColor = (status: string) => {
    if (status === 'offline') return 'bg-gray-400';
    if (status === 'warning') return 'bg-yellow-400';
    return 'bg-blue-500';
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">3D Risk Map</h2>
          <p className="text-gray-600 dark:text-gray-400">Interactive mine zone monitoring</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-lg p-2 shadow">
            <button
              onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.25))}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel(Math.min(2, zoomLevel + 0.25))}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Eye className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Real-time View</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="relative h-96 bg-gradient-to-br from-amber-50 to-orange-100 dark:from-gray-700 dark:to-gray-800">
          {/* Mine outline */}
          <div 
            className="absolute inset-4 border-2 border-dashed border-gray-400 rounded-lg"
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'center'
            }}
          >
            {/* Risk zones */}
            {zones.map((zone) => (
              <div
                key={zone.id}
                className={`absolute w-16 h-16 rounded-full border-4 ${getRiskColor(zone.risk)} shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-110 ${
                  selectedZone === zone.id ? 'scale-125 shadow-2xl' : ''
                }`}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  transform: `translate(-50%, -50%) ${selectedZone === zone.id ? 'scale(1.25)' : ''}`
                }}
                onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                  <span className="text-xs font-bold bg-white dark:bg-gray-800 px-2 py-1 rounded shadow">
                    {zone.id}
                  </span>
                </div>
              </div>
            ))}

            {/* Sensors */}
            {sensors.map((sensor) => (
              <div
                key={sensor.id}
                className={`absolute w-3 h-3 rounded-full ${getSensorColor(sensor.status)} border-2 border-white shadow-sm`}
                style={{
                  left: `${sensor.x}%`,
                  top: `${sensor.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                title={`${sensor.id} - ${sensor.type} - ${sensor.status}`}
              >
                <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-current"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Zone details panel */}
        {selectedZone && (
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            {(() => {
              const zone = zones.find(z => z.id === selectedZone);
              if (!zone) return null;
              
              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Zone {zone.id} Details
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Risk Level:</span>
                        <span className={`font-bold ${
                          zone.risk >= 80 ? 'text-red-600' :
                          zone.risk >= 60 ? 'text-orange-600' :
                          zone.risk >= 40 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {zone.risk}% ({zone.status})
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Active Sensors:</span>
                        <span className="font-medium">{zone.sensors}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Last Update:</span>
                        <span className="font-medium">2 min ago</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Recent Readings</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Displacement:</span>
                        <span className="text-orange-600">+2.3mm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Strain:</span>
                        <span className="text-red-600">145 μɛ</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pore Pressure:</span>
                        <span className="text-yellow-600">23.4 kPa</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Recommended Actions</h4>
                    <div className="space-y-2">
                      {zone.risk >= 80 && (
                        <div className="p-2 bg-red-100 dark:bg-red-900 rounded text-red-800 dark:text-red-200 text-sm">
                          ⚠️ Immediate evacuation required
                        </div>
                      )}
                      {zone.risk >= 60 && (
                        <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded text-orange-800 dark:text-orange-200 text-sm">
                          🔍 Increase monitoring frequency
                        </div>
                      )}
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded text-blue-800 dark:text-blue-200 text-sm">
                        📊 Schedule geotechnical inspection
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Legend */}
        <div className="p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Risk Zones:</span>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs">Low</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-xs">Medium</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-xs">High</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-xs">Critical</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sensors:</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-xs">Active</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-xs">Warning</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-xs">Offline</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskMap;