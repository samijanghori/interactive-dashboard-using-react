import React from 'react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const TrafficChart = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'var(--text-primary)',
          font: {
            family: 'Inter'
          }
        }
      },
      tooltip: {
        backgroundColor: 'var(--card-bg)',
        titleColor: 'var(--text-primary)',
        bodyColor: 'var(--text-primary)',
        borderColor: 'var(--border-color)',
        borderWidth: 1
      }
    },
    scales: {
      r: {
        angleLines: {
          color: 'var(--border-color)'
        },
        grid: {
          color: 'var(--border-color)'
        },
        pointLabels: {
          color: 'var(--text-secondary)',
          font: {
            size: 11
          }
        },
        ticks: {
          color: 'var(--text-secondary)',
          backdropColor: 'transparent'
        },
        min: 0,
        max: 35
      }
    },
    animation: {
      duration: 1500,
      easing: 'easeInOutQuart'
    }
  };

  return (
    <div style={{ height: '300px' }}>
      <Radar data={data} options={options} />
    </div>
  );
};

export default TrafficChart;