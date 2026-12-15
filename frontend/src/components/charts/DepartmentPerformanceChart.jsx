import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const buildData = (departments) => {
  if (departments && departments.length > 0) {
    return {
      labels: departments.map((d) => d.department),

      datasets: [
        {
          label: 'Average Attendance',
          data: departments.map((d) => d.attendance),
          backgroundColor: [
            '#6C63FF',
            '#3B82F6',
            '#10B981',
            '#F59E0B',
            '#EF4444',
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
      'IT',
    ],

    datasets: [
      {
        label: 'Average Wellbeing Score',
        data: [88, 81, 74, 79, 85],
        backgroundColor: [
          '#6C63FF',
          '#3B82F6',
          '#10B981',
          '#F59E0B',
          '#EF4444',
        ],
        borderRadius: 8,
      },
    ],
  }
}

const buildOptions = (isReal) => ({
  responsive: true,

  plugins: {
    legend: {
      display: false,
    },

    title: {
      display: true,
      text: isReal ? 'Average Attendance by Department' : 'Department Performance',
    },
  },

  scales: {
    y: {
      beginAtZero: true,
      max: 100,
    },
  },
})

const DepartmentPerformanceChart = ({ departments } = {}) => {
  return <Bar data={buildData(departments)} options={buildOptions(departments && departments.length > 0)} />
}

export default DepartmentPerformanceChart