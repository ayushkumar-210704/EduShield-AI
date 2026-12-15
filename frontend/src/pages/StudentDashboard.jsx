import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import DashboardLayout from '../components/layout/DashboardLayout'

import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'

import RiskChart from '../components/charts/RiskChart'
import AttendanceChart from '../components/charts/AttendanceChart'

import { getMe } from '../services/authService'
import { getMyLatestRisk, getMyRiskHistory } from '../services/riskService'
import { getMyNotifications } from '../services/notificationService'
import { getMySessions } from '../services/counselingSessionService'

const quickActions = [
  { label: 'View Risk Analysis', to: '/student-risk' },
  { label: 'View Attendance', to: '/student-academics' },
  { label: 'Account Settings', to: '/student-settings' },
]

const riskBadgeType = (level) =>
  level === 'High' ? 'high' : level === 'Medium' ? 'medium' : 'low'

const StudentDashboard = () => {
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [riskData, setRiskData] = useState(null)
  const [riskHistory, setRiskHistory] = useState([])
  const [notifications, setNotifications] = useState([])
  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const profileRes = await getMe()
        setProfile(profileRes.user)

        try {
          const riskRes = await getMyLatestRisk(profileRes.user._id)
          setRiskData(riskRes.assessment)
        } catch (riskErr) {
          // No assessment yet is an expected state, not a page-level error
          setRiskData(null)
        }

        try {
          const historyRes = await getMyRiskHistory(profileRes.user._id)
          setRiskHistory(
            (historyRes.assessments || []).map((a) => ({
              date: a.createdAt,
              score: a.wellbeingScore,
            }))
          )
        } catch (historyErr) {
          setRiskHistory([])
        }

        try {
          const notifRes = await getMyNotifications()
          setNotifications(notifRes.notifications)
        } catch (notifErr) {
          setNotifications([])
        }

        try {
          const sessionsRes = await getMySessions(profileRes.user._id)
          setSessions(sessionsRes.sessions)
        } catch (sessionsErr) {
          setSessions([])
        }
      } catch (err) {
        setError('Unable to load your dashboard. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }

    loadDashboard()
  }, [])

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading your dashboard...</p>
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

  const stats = [
    {
      title: 'Risk Level',
      value: riskData ? riskData.riskLevel : 'Not Assessed',
      badge: riskData ? riskBadgeType(riskData.riskLevel) : null,
      color: '#F59E0B',
      icon: '⚠️',
    },
    {
      title: 'Attendance',
      value: `${profile.attendance}%`,
      color: '#3B82F6',
      icon: '📅',
    },
    {
      title: 'CGPA',
      value: profile.cgpa,
      color: '#10B981',
      icon: '🎓',
    },
    {
      title: 'Account Status',
      value: profile.accountStatus,
      color: '#6C63FF',
      icon: '📚',
    },
  ]

  const overviewTable = [
    ['Attendance', `${profile.attendance}%`],
    ['CGPA', profile.cgpa],
    ['Risk Level', riskData ? riskData.riskLevel : 'Not Assessed'],
    ['Department', profile.department?.name || 'N/A'],
    ['Semester', `${profile.semester} Semester`],
    ['Account Status', profile.accountStatus],
  ]

  return (
    <DashboardLayout>
      {/* ================= PAGE HEADER ================= */}
      <div className="page-header">
        <h1 className="page-header__title">
          Welcome{' '}
          <span className="gradient-text">{profile.name}</span>
        </h1>

        <p className="page-header__subtitle">
          {profile.rollNumber} {' • '} {profile.department?.name || 'N/A'}{' '}
          {' • '} Semester {profile.semester}
        </p>
      </div>

      {/* ================= STATISTICS ================= */}
      <div className="grid-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={
              item.badge ? (
                <Badge type={item.badge}>{item.value}</Badge>
              ) : (
                item.value
              )
            }
            color={item.color}
            icon={item.icon}
          />
        ))}
      </div>

      {/* ================= MAIN GRID ================= */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '30px',
          marginTop: '40px',
        }}
      >
        {/* ================= LEFT SECTION ================= */}
        <div>
          {/* Wellness Trend */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Personal Wellness Trend</h2>
            <RiskChart history={riskHistory} />
          </div>

          {/* Student Overview */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Student Overview</h2>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {overviewTable.map(([label, value]) => (
                  <tr key={label}>
                    <td style={{ padding: '14px 0', fontWeight: '600' }}>
                      {label}
                    </td>

                    <td>
                      {label === 'Risk Level' ? (
                        <Badge type={riskBadgeType(value)}>{value}</Badge>
                      ) : (
                        value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ================= Attendance Progress ================= */}
          <div
            className="card"
            style={{ marginTop: '30px', marginBottom: '30px' }}
          >
            <h2 style={{ marginBottom: '20px' }}>Attendance Overview</h2>

            <AttendanceChart attendance={profile.attendance} />

            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <h3>{profile.attendance}%</h3>
              <p>Overall Attendance</p>
            </div>
          </div>

          {/* ================= Today's AI Summary ================= */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Today's AI Summary</h2>

            <p style={{ lineHeight: '1.9', marginBottom: '25px' }}>
              {riskData ? (
                <>
                  Based on your latest academic performance, attendance
                  records and AI assessment, your overall risk level is
                  currently <strong>{riskData.riskLevel}</strong>. Continue
                  maintaining your attendance and academic performance to
                  sustain your current standing.
                </>
              ) : (
                'No AI risk assessment has been run for your profile yet. Check back after your counselor or administrator runs one.'
              )}
            </p>

            <div style={{ display: 'grid', gap: '15px' }}>
              {(riskData?.riskFactors || []).map((item) => (
                <div
                  key={item.factor}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 18px',
                    border: '1px solid var(--color-border)',
                    borderRadius: '10px',
                  }}
                >
                  <span>{item.factor}</span>
                  <Badge type={riskBadgeType(item.risk)}>{item.risk}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div>
          {/* ================= Upcoming Sessions ================= */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Upcoming Sessions</h2>

            {sessions.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>
                No counseling sessions scheduled.
              </p>
            ) : (
              sessions.map((session) => (
                <div
                  key={session._id}
                  style={{
                    padding: '15px',
                    borderRadius: '10px',
                    background: 'var(--color-bg-secondary)',
                    marginBottom: '15px',
                  }}
                >
                  <h4 style={{ marginBottom: '8px' }}>
                    {session.counselor?.name || 'Counselor'}
                  </h4>
                  <p>
                    {new Date(session.scheduledAt).toLocaleString()} •{' '}
                    {session.status}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* ================= AI Recommendation ================= */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>AI Recommendation</h2>

            <p style={{ lineHeight: '1.8' }}>
              {riskData
                ? riskData.reason
                : 'No recommendation available until an assessment has been run.'}
            </p>
          </div>

          {/* ================= Quick Actions ================= */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Quick Actions</h2>

            {quickActions.map((action, index) => (
              <button
                key={action.label}
                className={
                  index === 0 ? 'btn btn--primary' : 'btn btn--secondary'
                }
                style={{
                  width: '100%',
                  marginBottom:
                    index !== quickActions.length - 1 ? '15px' : 0,
                }}
                onClick={() => navigate(action.to)}
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* ================= Recent AI Alerts ================= */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Recent AI Alerts</h2>

            {notifications.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>
                No notifications yet.
              </p>
            ) : (
              notifications.map((item, index) => (
                <div
                  key={item._id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '14px 0',
                    borderBottom:
                      index !== notifications.length - 1
                        ? '1px solid var(--color-border)'
                        : 'none',
                  }}
                >
                  <span style={{ fontSize: '18px' }}>🔔</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p style={{ margin: 0 }}>{item.message}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default StudentDashboard