import DashboardLayout from '../components/layout/DashboardLayout'

import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'

import RiskDistribution from '../components/charts/RiskDistribution'

const stats = [
  {
    title: 'Total Students',
    value: '450',
    color: '#3B82F6',
    icon: '🎓',
  },
  {
    title: 'High Risk',
    value: <Badge type="high">18</Badge>,
    color: '#EF4444',
    icon: '⚠️',
  },
  {
    title: 'Medium Risk',
    value: <Badge type="medium">42</Badge>,
    color: '#F59E0B',
    icon: '📈',
  },
  {
    title: 'Low Risk',
    value: <Badge type="low">390</Badge>,
    color: '#10B981',
    icon: '✅',
  },
]

const students = [
  {
    id: 1,
    name: 'Rahul Sharma',
    attendance: 82,
    cgpa: 8.1,
    stress: 'High',
    risk: 'High',
  },
  {
    id: 2,
    name: 'Ananya Singh',
    attendance: 93,
    cgpa: 8.7,
    stress: 'Low',
    risk: 'Low',
  },
  {
    id: 3,
    name: 'Mohit Kumar',
    attendance: 74,
    cgpa: 7.0,
    stress: 'Medium',
    risk: 'Medium',
  },
  {
    id: 4,
    name: 'Fatima Khan',
    attendance: 65,
    cgpa: 6.8,
    stress: 'High',
    risk: 'High',
  },
]

const RiskAnalysis = () => {
  return (
    <DashboardLayout>

      {/* Header */}

      <div className="page-header">
        <h1 className="page-header__title">
          AI <span className="gradient-text">Risk Analysis</span>
        </h1>

        <p className="page-header__subtitle">
          Monitor student wellbeing and identify students requiring immediate attention.
        </p>
      </div>

      {/* Statistics */}

      <div className="grid-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            color={item.color}
            icon={item.icon}
          />
        ))}
      </div>

      {/* Risk Chart */}

      <div
        className="card"
        style={{
          marginTop: '40px',
          marginBottom: '40px',
        }}
      >
        <h2 style={{ marginBottom: '20px' }}>
          Risk Prediction Overview
        </h2>

        <div
          style={{
            width: '100%',
            height: '350px',
          }}
        >
          <RiskDistribution />
        </div>
      </div>

      {/* Student Report */}

      <div className="card">

        <h2 style={{ marginBottom: '20px' }}>
          Student Risk Report
        </h2>

        <div className="table-wrap">

          <table className="table">

            <thead>
              <tr>
                <th>Student</th>
                <th>Attendance</th>
                <th>CGPA</th>
                <th>Stress</th>
                <th>Risk</th>
              </tr>
            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  <td>{student.name}</td>

                  <td>{student.attendance}%</td>

                  <td>{student.cgpa}</td>

                  <td>{student.stress}</td>

                  <td>
                    <Badge
                      type={
                        student.risk === 'High'
                          ? 'high'
                          : student.risk === 'Medium'
                          ? 'medium'
                          : 'low'
                      }
                    >
                      {student.risk}
                    </Badge>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>
  )
}

export default RiskAnalysis