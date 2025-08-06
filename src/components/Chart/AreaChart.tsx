import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { useEffect, useState } from 'react';
import { ChartData, ChartOptions } from 'chart.js';
import { useQuery } from 'react-query';
import axios from 'axios';

interface AreaChartProps {
  dataEndpoint: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ dataEndpoint }) => {
  const [chartData, setChartData] = useState<ChartData<'line'>>({
    labels: [],
    datasets: [
      {
        label: 'Dataset',
        data: [],
        fill: true,
        backgroundColor: 'rgba(75,192,192,0.2)',
        borderColor: 'rgba(75,192,192,1)'
      }
    ]
  });

  const { data, error, isLoading } = useQuery(['areaChartData', dataEndpoint], () => axios.get(dataEndpoint).then(res => res.data));

  useEffect(() => {
    if (data) {
      setChartData({
        labels: Object.keys(data),
        datasets: [{
          label: 'Dataset',
          data: Object.values(data),
          fill: true,
          backgroundColor: 'rgba(75,192,192,0.2)',
          borderColor: 'rgba(75,192,192,1)'
        }]
      });
    }
  }, [data]);

  if (isLoading) return <div role="status" aria-live="polite">Loading...</div>;
  if (error) return <div role="alert">Error loading data</div>;

  const options: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Value'
        }
      }
    }
  };

  return <Line data={chartData} options={options} aria-label="Area chart showing trend over time" />;
};

export default AreaChart;
