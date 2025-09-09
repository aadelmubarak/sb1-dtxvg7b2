import React from 'react';

interface RiskGaugeProps {
  value: number;
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ value }) => {
  const radius = 80;
  const strokeWidth = 12;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const getColor = (value: number) => {
    if (value >= 80) return '#EF4444'; // Red
    if (value >= 60) return '#F97316'; // Orange  
    if (value >= 40) return '#EAB308'; // Yellow
    return '#22C55E'; // Green
  };

  const getRiskLevel = (value: number) => {
    if (value >= 80) return 'Critical';
    if (value >= 60) return 'High';
    if (value >= 40) return 'Medium';
    return 'Low';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            stroke="#E5E7EB"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Progress circle */}
          <circle
            stroke={getColor(value)}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-1000 ease-in-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">{value}%</span>
          <span className={`text-sm font-medium ${
            value >= 80 ? 'text-red-600' :
            value >= 60 ? 'text-orange-600' :
            value >= 40 ? 'text-yellow-600' :
            'text-green-600'
          }`}>
            {getRiskLevel(value)}
          </span>
        </div>
      </div>
      
      <div className="mt-4 grid grid-cols-4 gap-2 w-full text-center">
        <div className="text-xs">
          <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-1"></div>
          <span className="text-gray-600 dark:text-gray-400">Low</span>
        </div>
        <div className="text-xs">
          <div className="w-3 h-3 bg-yellow-500 rounded-full mx-auto mb-1"></div>
          <span className="text-gray-600 dark:text-gray-400">Med</span>
        </div>
        <div className="text-xs">
          <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mb-1"></div>
          <span className="text-gray-600 dark:text-gray-400">High</span>
        </div>
        <div className="text-xs">
          <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-1"></div>
          <span className="text-gray-600 dark:text-gray-400">Crit</span>
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;