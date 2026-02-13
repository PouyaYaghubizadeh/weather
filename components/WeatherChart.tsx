'use client';

/**
 * WeatherChart Component
 * Displays temperature history chart using Chart.js
 */

import { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { WeatherData } from '@/lib/types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface WeatherChartProps {
  data: WeatherData[];
}

export default function WeatherChart({ data }: WeatherChartProps) {
  // Reverse data to show oldest to newest
  const sortedData = [...data].reverse();

  // Detect mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const chartData = {
    labels: sortedData.map((record) =>
      new Date(record.createdAt).toLocaleString('fa-IR', 
        isMobile 
          ? { month: 'numeric', day: 'numeric', hour: '2-digit' }
          : { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
      )
    ),
    datasets: [
      {
        label: 'دما (°C)',
        data: sortedData.map((record) => record.temperature),
        borderColor: 'rgb(96, 165, 250)',
        backgroundColor: 'rgba(96, 165, 250, 0.2)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(96, 165, 250)',
        pointBorderColor: '#fff',
        pointBorderWidth: isMobile ? 1 : 2,
        pointRadius: isMobile ? 3 : 4,
        pointHoverRadius: isMobile ? 5 : 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#fff',
          font: {
            size: isMobile ? 11 : 14,
          },
          padding: isMobile ? 8 : 10,
        },
      },
      title: {
        display: !isMobile,
        text: 'نمودار تغییرات دما',
        color: '#fff',
        font: {
          size: 18,
          weight: 'bold',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        padding: isMobile ? 8 : 12,
        titleFont: {
          size: isMobile ? 11 : 13,
        },
        bodyFont: {
          size: isMobile ? 10 : 12,
        },
        callbacks: {
          afterLabel: function (context: any) {
            const index = context.dataIndex;
            const record = sortedData[index];
            return [
              `رطوبت: ${record.humidity}%`,
              `وضعیت: ${record.condition}`,
            ];
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: !isMobile,
          text: 'دما (°C)',
          color: '#9ca3af',
          font: {
            size: isMobile ? 10 : 12,
          },
        },
        ticks: {
          color: '#9ca3af',
          font: {
            size: isMobile ? 9 : 11,
          },
          padding: isMobile ? 4 : 8,
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      x: {
        title: {
          display: !isMobile,
          text: 'زمان',
          color: '#9ca3af',
          font: {
            size: isMobile ? 10 : 12,
          },
        },
        ticks: {
          maxRotation: isMobile ? 60 : 45,
          minRotation: isMobile ? 60 : 45,
          color: '#9ca3af',
          font: {
            size: isMobile ? 8 : 10,
          },
          padding: isMobile ? 2 : 4,
          autoSkip: true,
          maxTicksLimit: isMobile ? 6 : 10,
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  };

  return (
    <div className="w-full">
      <div className="h-64 md:h-96 lg:h-[400px]">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
