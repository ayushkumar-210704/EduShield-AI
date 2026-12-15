import { useEffect, useState } from 'react'
import { FiAlertTriangle, FiUsers, FiActivity, FiShield } from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getMe } from '../services/authService'
import { getAllLatestRiskAssessments } from '../services/aiService'
import { getSessionsByCounselor } from '../services/counselingSessionService'

const startOfWeek = () => {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(now.setDate(diff))
  monday.setHours(0, 0, 0, 0)
  return monday
}

const CounselorRisk = () => {
  const [assessments, setAssessments] = useState([])
  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const assessmentsRes = await getAllLatestRiskAssessments()
        setAssessments(assessmentsRes.assessments)

        try {
          const meRes = await getMe()
          const sessionsRes = await getSessionsByCounselor(meRes.user._id)
          setSessions(sessionsRes.sessions)
        } catch (sessionsErr) {
          setSessions([])
        }
      } catch (err) {
        console.error('Failed to load risk assessments:', err)
        setError(
          err.response?.data?.message ||
            (err.request
              ? 'Could not reach the server. Is the backend running?'
              : 'Unable to load risk data. Please try again.')
        )
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  const highRiskStudents = assessments.filter((a) => a.riskLevel === 'High')
  const mediumRiskStudents = assessments.filter((a) => a.riskLevel === 'Medium')
  const lowRiskStudents = assessments.filter((a) => a.riskLevel === 'Low')

  const weekStart = startOfWeek()
  const sessionsThisWeek = sessions.filter(
    (s) => new Date(s.scheduledAt) >= weekStart
  )

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading risk data...</p>
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px', color: '#EF4444' }}>{error}</p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div style={{ marginBottom: '35px' }}>
        <h1
          style={{
            fontSize: '2rem',
            marginBottom: '8px',
            color: 'var(--color-text)',
          }}
        >
          Student Risk Monitoring
        </h1>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          Monitor students requiring immediate counseling and intervention.
        </p>
      </div>

      {/* SUMMARY */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
          gap: '22px',
          marginBottom: '35px',
        }}
      >
        <div className="card">
          <FiAlertTriangle size={30} color="#EF4444" />
          <h3 style={{ marginTop: '18px' }}>High Risk</h3>
          <h2 style={{ color: '#EF4444' }}>{highRiskStudents.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Immediate attention required
          </p>
        </div>

        <div className="card">
          <FiActivity size={30} color="#F59E0B" />
          <h3 style={{ marginTop: '18px' }}>Medium Risk</h3>
          <h2 style={{ color: '#F59E0B' }}>{mediumRiskStudents.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Monitor closely
          </p>
        </div>

        <div className="card">
          <FiShield size={30} color="#10B981" />
          <h3 style={{ marginTop: '18px' }}>Low Risk</h3>
          <h2 style={{ color: '#10B981' }}>{lowRiskStudents.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Performing well
          </p>
        </div>

        <div className="card">
          <FiUsers size={30} color="#6366F1" />
          <h3 style={{ marginTop: '18px' }}>Total Assessed</h3>
          <h2 style={{ color: '#6366F1' }}>{assessments.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Currently monitored
          </p>
        </div>
      </div>

      {/* HIGH RISK TABLE */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '24px' }}>
          Students Requiring Immediate Attention
        </h2>

        {highRiskStudents.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>
            No students currently classified as High Risk.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ textAlign: 'left', padding: '14px' }}>Student</th>
                  <th style={{ textAlign: 'center', padding: '14px' }}>Attendance</th>
                  <th style={{ textAlign: 'center', padding: '14px' }}>Risk Level</th>
                  <th style={{ textAlign: 'center', padding: '14px' }}>Primary Reason</th>
                </tr>
              </thead>

              <tbody>
                {highRiskStudents.map((assessment) => (
                  <tr key={assessment._id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '18px 14px' }}>{assessment.student?.name}</td>
                    <td style={{ textAlign: 'center' }}>{assessment.student?.attendance}%</td>
                    <td style={{ textAlign: 'center', color: '#EF4444', fontWeight: '600' }}>
                      {assessment.riskLevel}
                    </td>
                    <td style={{ textAlign: 'center' }}>{assessment.reason || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* AI INSIGHTS + PRIORITY ACTIONS */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
          marginBottom: '35px',
        }}
      >
        {/* AI Insights */}
        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>AI Insights</h2>

          {highRiskStudents.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>
              No high-risk students to report on right now.
            </p>
          ) : (
            highRiskStudents.map((assessment) => (
              <div
                key={assessment._id}
                style={{
                  padding: '14px',
                  marginBottom: '14px',
                  borderRadius: '12px',
                  background: 'var(--color-bg-secondary)',
                }}
              >
                <strong>{assessment.student?.name}</strong>: {assessment.reason || 'Flagged as high risk.'}
              </div>
            ))
          )}
        </div>

        {/* Priority Actions */}
        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Priority Actions</h2>

          {highRiskStudents.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>
              No urgent actions right now.
            </p>
          ) : (
            highRiskStudents.slice(0, 5).map((assessment) => (
              <div
                key={assessment._id}
                style={{
                  padding: '16px',
                  marginBottom: '16px',
                  borderLeft: '4px solid #6366F1',
                  borderRadius: '10px',
                  background: 'var(--color-bg-secondary)',
                }}
              >
                <strong>Schedule a session with {assessment.student?.name}</strong>
                <p style={{ marginTop: '8px', color: 'var(--color-text-secondary)' }}>
                  Risk score {assessment.riskScore}/100 — {(assessment.riskFactors || [])
                    .map((f) => f.factor)
                    .join(', ') || 'multiple factors flagged'}.
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* QUICK SUMMARY */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          gap: '22px',
        }}
      >
        <div className="card">
          <h3 style={{ color: '#EF4444' }}>Immediate Cases</h3>
          <h2>{highRiskStudents.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Students needing urgent intervention.
          </p>
        </div>

        <div className="card">
          <h3 style={{ color: '#F59E0B' }}>Counseling Sessions</h3>
          <h2>{sessionsThisWeek.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Scheduled for this week.
          </p>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default CounselorRisk
