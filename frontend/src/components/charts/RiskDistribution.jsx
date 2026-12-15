import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

import { Doughnut } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

const buildData = (counts) => ({
  labels: [
    'Low Risk',
    'Medium Risk',
    'High Risk',
  ],

  datasets: [
    {
      data: counts ? [counts.low, counts.medium, counts.high] : [58, 28, 14],

      backgroundColor: [
        '#10B981',
        '#F59E0B',
        '#EF4444',
      ],

      borderColor: '#1E293B',
      borderWidth: 2,
      borderRadius: 8,
      hoverOffset: 10,
    },
  ],
})

const options = {
  responsive: true,

  maintainAspectRatio: false,

  cutout: '70%',

  plugins: {
    legend: {
      position: 'bottom',

      labels: {
        color: 'rgb(148,163,184)',

        padding: 18,

        font: {
          size: 14,
          weight: '600',
        },
      },
    },

    tooltip: {
      backgroundColor: '#111827',
      titleColor: '#fff',
      bodyColor: '#fff',
      padding: 12,
      cornerRadius: 8,
    },
  },
}

const RiskDistribution = ({ counts } = {}) => {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: '420px',
        height: '320px',
        margin: '0 auto',
      }}
    >
      <Doughnut
        data={buildData(counts)}
        options={options}
      />
    </div>
  )
}

export default RiskDistribution