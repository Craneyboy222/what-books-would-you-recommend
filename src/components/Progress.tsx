import React from 'react';

interface ProgressProps {
  value: number;
  max: number;
}

const Progress: React.FC<ProgressProps> = ({ value, max }) => {
  const percentage = (value / max) * 100;

  return (
    <div className="w-full bg-gray-200 rounded">
      <div
        className="bg-blue-600 text-xs leading-none py-1 text-center text-white rounded"
        style={{ width: `${percentage}%` }}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        role="progressbar"
      >
        {percentage.toFixed(1)}%
      </div>
    </div>
  );
};

export default Progress;