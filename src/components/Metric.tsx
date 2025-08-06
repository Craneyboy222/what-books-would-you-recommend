import React from 'react';

interface MetricProps {
  value: number;
  label: string;
  delta?: number;
}

const Metric: React.FC<MetricProps> = ({ value, label, delta }) => {
  const isPositive = delta !== undefined && delta > 0;
  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <p className="text-sm font-medium text-gray-500 truncate">{label}</p>
      <div className="mt-1 flex items-baseline">
        <p className="text-3xl font-semibold text-gray-900">{value}</p>
        {delta !== undefined && (
          <p className={`ml-2 text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? '+' : ''}{delta}%
          </p>
        )}
      </div>
    </div>
  );
};

export default Metric;
