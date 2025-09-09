import React, { useState } from 'react';
import { TrendingUp, Calendar, Target, Brain, AlertTriangle, CheckCircle } from 'lucide-react';

const PredictionsPanel: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24h' | '7d' | '30d'>('24h');
  const [selectedZone, setSelectedZone] = useState<string>('all');

  const predictions = [
    {
      id: 'pred-001',
      zone: 'A-7',
      riskLevel: 89,
      confidence: 94,
      timeToEvent: '2-4 hours',
      eventType: 'Major Rockfall',
      factors: ['Heavy rainfall', 'Increased strain', 'Ground vibrations'],
      recommendation: 'Immediate evacuation required',
      status: 'critical'
    },
    {
      id: 'pred-002',
      zone: 'B-3',
      riskLevel: 67,
      confidence: 87,
      timeToEvent: '6-12 hours',
      eventType: 'Minor Slope Failure',
      factors: ['Sensor anomaly', 'Pore pressure increase'],
      recommendation: 'Increase monitoring frequency',
      status: 'high'
    },
    {
      id: 'pred-003',
      zone: 'C-1',
      riskLevel: 34,
      confidence: 72,
      timeToEvent: '1-3 days',
      eventType: 'Surface Cracking',
      factors: ['Weather conditions', 'Historical patterns'],
      recommendation: 'Schedule inspection',
      status: 'medium'
    },
    {
      id: 'pred-004',
      zone: 'D-5',
      riskLevel: 12,
      confidence: 91,
      timeToEvent: '> 7 days',
      eventType: 'No significant risk',
      factors: ['Stable conditions'],
      recommendation: 'Continue routine monitoring',
      status: 'low'
    }
  ];

  const modelMetrics = {
    accuracy: 94.2,
    precision: 91.8,
    recall: 89.5,
    f1Score: 90.6,
    totalPredictions: 1847,
    correctPredictions: 1740
  };

  const trendData = [
    { time: '00:00', risk: 45, confidence: 89 },
    { time: '04:00', risk: 52, confidence: 91 },
    { time: '08:00', risk: 48, confidence: 88 },
    { time: '12:00', risk: 65, confidence: 93 },
    { time: '16:00', risk: 73, confidence: 95 },
    { time: '20:00', risk: 69, confidence: 92 },
    { time: '24:00', risk: 73, confidence: 94 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-600 bg-red-100 dark:bg-red-900 border-red-500';
      case 'high': return 'text-orange-600 bg-orange-100 dark:bg-orange-900 border-orange-500';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 border-yellow-500';
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900 border-green-500';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900 border-gray-500';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Predictions</h2>
          <p className="text-gray-600 dark:text-gray-400">Machine learning-powered rockfall risk forecasts</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value as typeof selectedTimeframe)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="24h">Next 24 Hours</option>
            <option value="7d">Next 7 Days</option>
            <option value="30d">Next 30 Days</option>
          </select>
          
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">All Zones</option>
            <option value="A-7">Zone A-7</option>
            <option value="B-3">Zone B-3</option>
            <option value="C-1">Zone C-1</option>
            <option value="D-5">Zone D-5</option>
          </select>
        </div>
      </div>

      {/* Model Performance Metrics */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Model Performance</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{modelMetrics.accuracy}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{modelMetrics.precision}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Precision</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{modelMetrics.recall}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Recall</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{modelMetrics.f1Score}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">F1 Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.totalPredictions}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{modelMetrics.correctPredictions}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Correct</div>
          </div>
        </div>
      </div>

      {/* Risk Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {predictions
          .filter(pred => selectedZone === 'all' || pred.zone === selectedZone)
          .map((prediction) => (
          <div
            key={prediction.id}
            className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 ${getStatusColor(prediction.status)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getStatusColor(prediction.status)}`}>
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Zone {prediction.zone}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{prediction.eventType}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {prediction.riskLevel}%
                </div>
                <div className={`text-sm font-medium ${getConfidenceColor(prediction.confidence)}`}>
                  {prediction.confidence}% confidence
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Expected: <span className="font-medium">{prediction.timeToEvent}</span>
                </span>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white mb-2">Key Factors:</div>
                <div className="flex flex-wrap gap-2">
                  {prediction.factors.map((factor, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs"
                    >
                      {factor}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`p-3 rounded-lg ${getStatusColor(prediction.status)}`}>
                <div className="flex items-start space-x-2">
                  {prediction.status === 'critical' ? (
                    <AlertTriangle className="h-4 w-4 mt-0.5" />
                  ) : (
                    <CheckCircle className="h-4 w-4 mt-0.5" />
                  )}
                  <div>
                    <div className="text-sm font-medium">Recommendation:</div>
                    <div className="text-sm">{prediction.recommendation}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trend Analysis Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Risk Trend Forecast</h3>
        
        <div className="relative">
          <svg width="100%" height="300" viewBox="0 0 800 300" className="overflow-visible">
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map(value => {
              const y = 250 - (value / 100) * 200;
              return (
                <g key={value}>
                  <line
                    x1={50}
                    y1={y}
                    x2={750}
                    y2={y}
                    stroke="#E5E7EB"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                  />
                  <text
                    x={40}
                    y={y + 4}
                    fontSize="12"
                    fill="#6B7280"
                    textAnchor="end"
                  >
                    {value}%
                  </text>
                </g>
              );
            })}

            {/* Risk line */}
            <path
              d={trendData.map((point, index) => {
                const x = 50 + (index * 700 / (trendData.length - 1));
                const y = 250 - (point.risk / 100) * 200;
                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="#F97316"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Confidence area */}
            <path
              d={`
                ${trendData.map((point, index) => {
                  const x = 50 + (index * 700 / (trendData.length - 1));
                  const y = 250 - ((point.risk + 10) / 100) * 200;
                  return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                ${trendData.reverse().map((point, index) => {
                  const x = 50 + ((trendData.length - 1 - index) * 700 / (trendData.length - 1));
                  const y = 250 - ((point.risk - 10) / 100) * 200;
                  return `L ${x} ${y}`;
                }).join(' ')}
                Z
              `}
              fill="#F97316"
              fillOpacity="0.2"
            />

            {/* Data points */}
            {trendData.map((point, index) => {
              const x = 50 + (index * 700 / (trendData.length - 1));
              const y = 250 - (point.risk / 100) * 200;
              return (
                <g key={index}>
                  <circle
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#F97316"
                    stroke="white"
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y={280}
                    fontSize="12"
                    fill="#6B7280"
                    textAnchor="middle"
                  >
                    {point.time}
                  </text>
                </g>
              );
            })}
          </svg>
          
          <div className="flex items-center space-x-4 mt-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span className="text-gray-600 dark:text-gray-400">Risk Level</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 opacity-30 rounded"></div>
              <span className="text-gray-600 dark:text-gray-400">Confidence Interval</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionsPanel;