import React from 'react';

const TrendChart: React.FC = () => {
  const data = [
    { time: '00:00', risk: 45 },
    { time: '04:00', risk: 52 },
    { time: '08:00', risk: 48 },
    { time: '12:00', risk: 65 },
    { time: '16:00', risk: 73 },
    { time: '20:00', risk: 69 },
    { time: '24:00', risk: 73 }
  ];

  const maxRisk = Math.max(...data.map(d => d.risk));
  const minRisk = Math.min(...data.map(d => d.risk));
  const range = maxRisk - minRisk;

  const svgHeight = 200;
  const svgWidth = 600;
  const padding = 40;

  const xStep = (svgWidth - 2 * padding) / (data.length - 1);

  const pathData = data.map((point, index) => {
    const x = padding + index * xStep;
    const y = svgHeight - padding - ((point.risk - minRisk) / range) * (svgHeight - 2 * padding);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const areaData = `${pathData} L ${padding + (data.length - 1) * xStep} ${svgHeight - padding} L ${padding} ${svgHeight - padding} Z`;

  return (
    <div className="w-full">
      <svg width="100%" height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="overflow-visible">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map(value => {
          const y = svgHeight - padding - ((value - minRisk) / range) * (svgHeight - 2 * padding);
          return (
            <g key={value}>
              <line
                x1={padding}
                y1={y}
                x2={svgWidth - padding}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
              <text
                x={padding - 10}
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

        {/* Area fill */}
        <path
          d={areaData}
          fill="url(#gradient)"
          opacity="0.3"
        />

        {/* Trend line */}
        <path
          d={pathData}
          fill="none"
          stroke="#F97316"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((point, index) => {
          const x = padding + index * xStep;
          const y = svgHeight - padding - ((point.risk - minRisk) / range) * (svgHeight - 2 * padding);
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
                y={svgHeight - 10}
                fontSize="12"
                fill="#6B7280"
                textAnchor="middle"
              >
                {point.time}
              </text>
            </g>
          );
        })}

        {/* Gradient definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default TrendChart;