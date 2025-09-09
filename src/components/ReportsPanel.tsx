import React, { useState } from 'react';
import { FileText, Download, Calendar, Filter, TrendingUp, AlertTriangle, CheckCircle, BarChart3 } from 'lucide-react';

const ReportsPanel: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [reportType, setReportType] = useState<'summary' | 'detailed' | 'incidents'>('summary');

  const reports = [
    {
      id: 'RPT-001',
      title: 'Weekly Safety Summary',
      type: 'summary',
      period: '2025-01-06 to 2025-01-12',
      generated: '2025-01-12 09:00',
      status: 'ready',
      size: '2.3 MB'
    },
    {
      id: 'RPT-002',
      title: 'Zone A-7 Incident Analysis',
      type: 'incident',
      period: '2025-01-10',
      generated: '2025-01-11 14:30',
      status: 'ready',
      size: '5.1 MB'
    },
    {
      id: 'RPT-003',
      title: 'Monthly Prediction Accuracy',
      type: 'detailed',
      period: 'December 2024',
      generated: '2025-01-01 08:00',
      status: 'ready',
      size: '8.7 MB'
    },
    {
      id: 'RPT-004',
      title: 'Daily Operations Report',
      type: 'summary',
      period: '2025-01-12',
      generated: 'Processing...',
      status: 'processing',
      size: '-'
    }
  ];

  const summaryStats = {
    totalAlerts: 847,
    criticalAlerts: 23,
    predictionsAccuracy: 94.2,
    zonesMonitored: 18,
    sensorsActive: 247,
    downtime: 0.8
  };

  const handleGenerateReport = () => {
    // Simulate report generation
    console.log('Generating report:', { selectedPeriod, reportType });
  };

  const handleDownload = (reportId: string) => {
    console.log('Downloading report:', reportId);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h2>
          <p className="text-gray-600 dark:text-gray-400">Generate and download safety reports</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as typeof selectedPeriod)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
          
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value as typeof reportType)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="summary">Summary Report</option>
            <option value="detailed">Detailed Analysis</option>
            <option value="incidents">Incident Report</option>
          </select>
          
          <button
            onClick={handleGenerateReport}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium flex items-center space-x-2"
          >
            <FileText className="h-4 w-4" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <BarChart3 className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Alerts</div>
              <div className="text-xl font-bold text-gray-900 dark:text-white">{summaryStats.totalAlerts}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Critical</div>
              <div className="text-xl font-bold text-red-600">{summaryStats.criticalAlerts}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
              <div className="text-xl font-bold text-green-600">{summaryStats.predictionsAccuracy}%</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <CheckCircle className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Zones</div>
              <div className="text-xl font-bold text-purple-600">{summaryStats.zonesMonitored}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <BarChart3 className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Sensors</div>
              <div className="text-xl font-bold text-orange-600">{summaryStats.sensorsActive}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <Calendar className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Downtime</div>
              <div className="text-xl font-bold text-yellow-600">{summaryStats.downtime}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Available Reports</h3>
        </div>
        
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {reports.map((report) => (
            <div key={report.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {report.title}
                    </h4>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                      <span>Period: {report.period}</span>
                      <span>•</span>
                      <span>Generated: {report.generated}</span>
                      <span>•</span>
                      <span>Size: {report.size}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        report.type === 'summary' ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' :
                        report.type === 'detailed' ? 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200' :
                        'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
                      }`}>
                        {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                      </span>
                      
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        report.status === 'ready' 
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      }`}>
                        {report.status === 'ready' ? 'Ready' : 'Processing'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {report.status === 'ready' && (
                    <button
                      onClick={() => handleDownload(report.id)}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center space-x-2"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </button>
                  )}
                  
                  {report.status === 'processing' && (
                    <div className="flex items-center space-x-2 text-yellow-600">
                      <div className="w-4 h-4 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-sm">Processing...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Templates */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Report Templates</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Daily Safety Summary</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Comprehensive overview of daily safety metrics, alerts, and system status.
            </p>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              • Risk assessment overview
              • Sensor status report  
              • Alert summaries
              • Weather conditions
            </div>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Incident Analysis</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Detailed analysis of specific incidents with root cause analysis and recommendations.
            </p>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              • Timeline reconstruction
              • Contributing factors
              • Lessons learned
              • Prevention measures
            </div>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Prediction Accuracy</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Statistical analysis of AI model performance and prediction accuracy metrics.
            </p>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              • Model performance metrics
              • Accuracy trends
              • False positive/negative rates
              • Improvement recommendations
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPanel;