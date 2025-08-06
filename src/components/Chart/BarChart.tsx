import React from 'react';
import { Bar } from 'react-chartjs-2';

interface BarChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
    }[];
  };
  options?: any;
}

const BarChart: React.FC<BarChartProps> = ({ data, options }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
