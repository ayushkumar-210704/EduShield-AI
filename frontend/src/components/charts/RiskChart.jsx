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
} from 'chart.js'

import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const buildData = (history) => {
  if (history && history.length > 0) {
    const sorted = [...history].sort((a, b) => new Date(a.date) - new Date(b.date))
    return {
      labels: sorted.map((h) => new Date(h.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })),
      datasets: [
        {
          label: 'Wellbeing Score',
          data: sorted.map((h) => h.score),
          borderColor: '#6C63FF',
          backgroundColor: 'rgba(108,99,255,0.15)',
          fill: true,
          tension: 0.45,
          pointRadius: 5,
          pointHoverRadius: 8,
          pointBackgroundColor: '#6C63FF',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
        },
      ],
    }
  }

  return {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

    datasets: [
      {
        label: 'Wellbeing Score',

        data: [58, 62, 67, 71, 74, 76],

        borderColor: '#6C63FF',

        backgroundColor: 'rgba(108,99,255,0.15)',

        fill: true,

        tension: 0.45,

        pointRadius: 5,

        pointHoverRadius: 8,

        pointBackgroundColor: '#6C63FF',

        pointBorderColor: '#ffffff',

        pointBorderWidth: 2,
      },
    ],
  }
}

const options = {
  responsive: true,

  maintainAspectRatio: false,

  interaction: {
    intersect: false,
    mode: 'index',
  },

  plugins: {
    legend: {
      display: false,
    },

    title: {
      display: true,
      text: 'Personal Wellness Trend',

      color: '#E2E8F0',

      font: {
        size: 18,
        weight: 'bold',
      },

      padding: {
        bottom: 20,
      },
    },

    tooltip: {
      backgroundColor: '#111827',

      titleColor: '#ffffff',

      bodyColor: '#ffffff',

      padding: 12,

      cornerRadius: 8,
    },
  },

  scales: {
    x: {
      grid: {
        display: false,
      },

      ticks: {
        color: '#94A3B8',
      },
    },

    y: {
      min: 0,

      max: 100,

      ticks: {
        color: '#94A3B8',
      },

      grid: {
        color: 'rgba(148,163,184,0.15)',
      },
    },
  },
}

const RiskChart = ({ history } = {}) => {
  return (
    <div
      style={{
        height: '320px',
      }}
    >
      <Line
        data={buildData(history)}
        options={options}
      />
    </div>
  )
}

export default RiskChart