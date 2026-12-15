import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

import { Line, Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const buildData = (attendance) => {
  if (attendance != null) {
    return {
      labels: ['Your Attendance', 'Required Minimum'],

      datasets: [
        {
          label: 'Attendance %',

          data: [attendance, 75],

          backgroundColor: [attendance >= 75 ? '#10B981' : '#EF4444', '#94A3B8'],

          borderRadius: 8,

          maxBarThickness: 70,
        },
      ],
    }
  }

  return {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

    datasets: [
      {
        label: 'Attendance',

        data: [74, 76, 78, 80, 81, 82],

        borderColor: '#3B82F6',

        backgroundColor: 'rgba(59,130,246,0.15)',

        fill: true,

        tension: 0.4,

        pointRadius: 5,

        pointHoverRadius: 8,

        pointBackgroundColor: '#3B82F6',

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
    mode: 'index',
    intersect: false,
  },

  plugins: {
    legend: {
      display: false,
    },

    title: {
      display: true,
      text: 'Attendance Progress',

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

const AttendanceChart = ({ attendance } = {}) => {
  const ChartComponent = attendance != null ? Bar : Line

  return (
    <div
      style={{
        height: '320px',
      }}
    >
      <ChartComponent
        data={buildData(attendance)}
        options={options}
      />
    </div>
  )
}

export default AttendanceChart