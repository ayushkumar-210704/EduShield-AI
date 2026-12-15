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

const buildData = (students) => {
  if (students && students.length > 0) {
    const top = students.slice(0, 10)
    return {
      labels: top.map((s) => s.name.split(' ')[0]),
      datasets: [
        {
          label: 'Attendance',
          data: top.map((s) => s.attendance),
          backgroundColor: top.map((s) => (s.attendance >= 75 ? '#3B82F6' : '#EF4444')),
          borderRadius: 8,
          maxBarThickness: 40,
        },
      ],
    }
  }

  return {
    labels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
    ],

    datasets: [
      {
        label: 'Average Attendance',
        data: [84, 86, 83, 88, 91, 89],
        backgroundColor: '#3B82F6',
        borderRadius: 8,
        maxBarThickness: 40,
      },
    ],
  }
}

const buildOptions = (isReal) => ({
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false,
    },

    title: {
      display: true,
      text: isReal ? 'Student Attendance' : 'Monthly Average Attendance',
      color: '#F8FAFC',
      font: {
        size: 18,
        weight: 'bold',
      },
    },
  },

  scales: {
    y: {
      beginAtZero: true,
      max: 100,
      ticks: {
        callback: (value) => `${value}%`,
      },
      grid: {
        color: 'rgba(255,255,255,0.08)',
      },
    },

    x: {
      grid: {
        display: false,
      },
    },
  },
})

const CounselorAttendanceChart = ({ students } = {}) => {
  return (
    <div
      style={{
        height: '300px',
      }}
    >
      <Bar
        data={buildData(students)}
        options={buildOptions(students && students.length > 0)}
      />
    </div>
  )
}

export default CounselorAttendanceChart