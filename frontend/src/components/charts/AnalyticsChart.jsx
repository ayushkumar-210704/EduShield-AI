import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'

import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
)

const buildData = (departments) => {
  if (departments && departments.length > 0) {
    return {
      labels: departments.map((d) => d.department),

      datasets: [
        {
          label: 'High Risk Students',
          data: departments.map((d) => d.highRisk),
          backgroundColor: [
            '#EF4444',
            '#F59E0B',
            '#3B82F6',
            '#10B981',
            '#8B5CF6',
          ],
          borderRadius: 8,
        },
      ],
    }
  }

  return {
    labels: [
      'Computer Science',
      'Electronics',
      'Mechanical',
      'Civil',
      'MBA',
    ],

    datasets: [
      {
        label: 'High Risk Students',
        data: [18, 10, 7, 5, 4],
        backgroundColor: [
          '#EF4444',
          '#F59E0B',
          '#3B82F6',
          '#10B981',
          '#8B5CF6',
        ],
        borderRadius: 8,
      },
    ],
  }
}

const options = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false,
    },

    title: {
      display: true,
      text: 'Department-wise High Risk Students',
    },
  },

  scales: {
    y: {
      beginAtZero: true,
    },
  },
}

const AnalyticsChart = ({ departments } = {}) => {
  return (
    <div
      style={{
        height: '320px',
      }}
    >
      <Bar data={buildData(departments)} options={options} />
    </div>
  )
}

export default AnalyticsChart