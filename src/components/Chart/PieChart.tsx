import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { useEffect, useState } from 'react';
import { ChartData, ChartOptions } from 'chart.js';
import { useQuery } from 'react-query';
import axios from 'axios';

interface PieChartProps {
  dataEndpoint: string;
}

const PieChart: React.FC<PieChartProps> = ({ dataEndpoint }) => {
  const [chartData, setChartData] = useState<ChartData<'pie'>>({
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40'
        ],
        hoverBackgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40'
        ]
      }
    ]
  });

  const { data, error, isLoading } = useQuery(['pieChartData', dataEndpoint], () => axios.get(dataEndpoint).then(res => res.data));

  useEffect(() => {
    if (data) {
      setChartData({
        labels: Object.keys(data),
        datasets: [{
          data: Object.values(data),
          backgroundColor: chartData.datasets[0].backgroundColor,
          hoverBackgroundColor: chartData.datasets[0].hoverBackgroundColor
        }]
      });
    }
  }, [data]);

  if (isLoading) return <div role="status" aria-live="polite">Loading...</div>;
  if (error) return <div role="alert">Error loading data</div>;

  const options: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = context.raw;
            return `${label}: ${value}`;
          }
        }
      }
    }
  };

  return <Pie data={chartData} options={options} aria-label="Pie chart showing data distribution" />;
};

export default PieChart;
