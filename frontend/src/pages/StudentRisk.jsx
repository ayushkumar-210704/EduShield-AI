import { useEffect, useState } from 'react'
import { FiAlertTriangle, FiTrendingUp, FiBookOpen, FiCalendar, FiHeart } from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getMe } from '../services/authService'
import { getMyLatestRisk, getMyRiskHistory } from '../services/riskService'
import { getMyNotifications } from '../services/notificationService'
import { getMySessions } from '../services/counselingSessionService'

const riskTextColor = (level) =>
  level === 'High' ? '#EF4444' : level === 'Medium' || level === 'Moderate' ? '#F59E0B' : '#10B981'

const StudentRisk = () => {
  const [profile, setProfile] = useState(null)
  const [riskData, setRiskData] = useState(null)
  const [history, setHistory] = useState([])
  const [notifications, setNotifications] = useState([])
  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const meRes = await getMe()
        setProfile(meRes.user)

        try {
          const riskRes = await getMyLatestRisk(meRes.user._id)
          setRiskData(riskRes.assessment)
        } catch (e) {
          setRiskData(null)
        }

        try {
          const historyRes = await getMyRiskHistory(meRes.user._id)
          setHistory(historyRes.assessments || [])
        } catch (e) {
          setHistory([])
        }

        try {
          const notifRes = await getMyNotifications()
          setNotifications(notifRes.notifications || [])
        } catch (e) {
          setNotifications([])
        }

        try {
          const sessionsRes = await getMySessions(meRes.user._id)
          setSessions(sessionsRes.sessions || [])
        } catch (e) {
          setSessions([])
        }
      } catch (err) {
        setError('Unable to load your risk analysis. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading your risk analysis...</p>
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

  if (!riskData) {
    return (
      <DashboardLayout>
        <div className="page-header">
          <h1 className="page-header__title">
            Student <span className="gradient-text">Risk Analysis</span>
          </h1>
        </div>
        <div className="card">
          <p style={{ color: 'var(--color-text-secondary)' }}>
            No AI risk assessment has been run for your profile yet. Check back after your counselor or administrator runs one.
          </p>
        </div>
      </DashboardLayout>
    )
  }

  const upcomingSession = sessions
    .filter((s) => s.status === 'Scheduled' && new Date(s.scheduledAt) >= new Date())
    .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))[0]

  const recommendations = []
  if (riskData.attendanceRisk === 'High' || riskData.attendanceRisk === 'Medium') {
    recommendations.push('Work on improving your attendance to reduce academic risk.')
  }
  if (riskData.academicRisk === 'High' || riskData.academicRisk === 'Medium') {
    recommendations.push('Consider reaching out to your department for academic support.')
  }
  if (riskData.mentalHealthRisk === 'High' || riskData.mentalHealthRisk === 'Medium') {
    recommendations.push('Consider booking a session with your assigned counselor.')
  }
  if (recommendations.length === 0) {
    recommendations.push('Keep up the good work — no urgent action needed right now.')
  }

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-header__title">
          Student <span className="gradient-text">Risk Analysis</span>
        </h1>

        <p className="page-header__subtitle">
          Monitor your academic wellbeing using AI-powered insights.
        </p>
      </div>

      {/* OVERALL RISK */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '40px', flexWrap: 'wrap', marginBottom: '35px' }}>
        <div style={{ flex: 1, minWidth: '320px' }}>
          <h2 style={{ marginBottom: '12px' }}>Overall Risk Assessment</h2>

          <p style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
            Latest AI assessment was completed on{' '}
            <strong>{new Date(riskData.createdAt).toLocaleDateString()}</strong>. Your overall
            academic wellbeing indicates a <strong>{riskData.riskLevel}</strong> risk profile.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '18px' }}>
            <div style={{ padding: '18px', borderRadius: '12px', background: 'var(--color-bg-secondary)' }}>
              <h4 style={{ marginBottom: '8px' }}>Wellbeing Score</h4>
              <h2 style={{ color: '#10B981' }}>{riskData.wellbeingScore ?? 'N/A'}{riskData.wellbeingScore != null ? '%' : ''}</h2>
            </div>

            <div style={{ padding: '18px', borderRadius: '12px', background: 'var(--color-bg-secondary)' }}>
              <h4 style={{ marginBottom: '8px' }}>Stress Level</h4>
              <h2 style={{ color: '#F59E0B' }}>{riskData.stressLevel || 'N/A'}</h2>
            </div>
          </div>
        </div>

        {/* Circular Risk Score */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minWidth: '240px', alignSelf: 'center', padding: '20px' }}>
          <div
            style={{
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: `conic-gradient(${riskTextColor(riskData.riskLevel)} ${riskData.riskScore}%, rgba(255,255,255,.08) ${riskData.riskScore}%)`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <div style={{ width: '135px', height: '135px', borderRadius: '50%', background: 'var(--color-bg-secondary)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <h1 style={{ margin: 0, color: riskTextColor(riskData.riskLevel), fontSize: '2.2rem', lineHeight: 1, fontWeight: '700' }}>
                {riskData.riskScore}%
              </h1>
              <span style={{ marginTop: '8px', color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                {riskData.riskLevel} Risk
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '22px', marginBottom: '35px' }}>
        <div className="card">
          <FiBookOpen size={28} color="#6366F1" />
          <h3 style={{ marginTop: '18px' }}>Academic Risk</h3>
          <h2 style={{ color: '#6366F1' }}>{riskData.academicRisk || 'N/A'}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Based on semester performance.</p>
        </div>

        <div className="card">
          <FiCalendar size={28} color="#F59E0B" />
          <h3 style={{ marginTop: '18px' }}>Attendance Risk</h3>
          <h2 style={{ color: '#F59E0B' }}>{riskData.attendanceRisk || 'N/A'}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Attendance behaviour analysis.</p>
        </div>

        <div className="card">
          <FiHeart size={28} color="#EC4899" />
          <h3 style={{ marginTop: '18px' }}>Mental Health Risk</h3>
          <h2 style={{ color: '#EC4899' }}>{riskData.mentalHealthRisk || 'N/A'}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Current wellbeing assessment.</p>
        </div>

        <div className="card">
          <FiTrendingUp size={28} color="#10B981" />
          <h3 style={{ marginTop: '18px' }}>Stress Level</h3>
          <h2 style={{ color: '#10B981' }}>{riskData.stressLevel || 'N/A'}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>AI behavioural analysis.</p>
        </div>
      </div>

      {/* AI INSIGHTS + RECOMMENDATIONS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '35px' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
            <FiAlertTriangle size={24} color="#F59E0B" />
            <h2>AI Insights</h2>
          </div>

          <div style={{ padding: '14px', marginBottom: '14px', borderRadius: '12px', background: 'var(--color-bg-secondary)' }}>
            {riskData.reason || 'No detailed reasoning was recorded for this assessment.'}
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Recommendations</h2>

          {recommendations.map((item) => (
            <div key={item} style={{ marginBottom: '18px', padding: '16px', borderLeft: '4px solid var(--color-primary)', background: 'var(--color-bg-secondary)', borderRadius: '10px' }}>
              <p style={{ color: 'var(--color-text-secondary)' }}>{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RISK SCORE HISTORY */}
      {history.length > 0 && (
        <div className="card" style={{ marginBottom: '35px' }}>
          <h2 style={{ marginBottom: '25px' }}>Risk Score History</h2>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: '220px', gap: '18px', overflowX: 'auto' }}>
            {[...history].reverse().slice(-8).map((item) => (
              <div key={item._id} style={{ flex: 1, minWidth: '60px', textAlign: 'center' }}>
                <div
                  style={{
                    height: `${item.riskScore * 2}px`,
                    background: 'linear-gradient(180deg,#6366F1,#4F46E5)',
                    borderRadius: '12px 12px 0 0',
                    marginBottom: '12px',
                  }}
                />
                <strong style={{ fontSize: '0.8rem' }}>{new Date(item.createdAt).toLocaleDateString()}</strong>
                <p style={{ marginTop: '8px', fontWeight: '600' }}>{item.riskScore}%</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RISK FACTORS */}
      {riskData.riskFactors?.length > 0 && (
        <div className="card" style={{ marginBottom: '35px' }}>
          <h2 style={{ marginBottom: '25px' }}>Risk Factors Breakdown</h2>

          {riskData.riskFactors.map((factor, index) => (
            <div key={index} style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', gap: '20px' }}>
                <div>
                  <strong>{factor.factor}</strong>
                  {factor.description && (
                    <p style={{ marginTop: '6px', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{factor.description}</p>
                  )}
                </div>

                <div style={{ textAlign: 'right' }}>
                  {factor.score != null && <strong>{factor.score}%</strong>}
                  <div style={{ fontSize: '.9rem', color: riskTextColor(factor.risk), fontWeight: '600', marginTop: '4px' }}>
                    {factor.risk}
                  </div>
                </div>
              </div>

              {factor.score != null && (
                <div style={{ width: '100%', height: '10px', background: 'var(--color-border)', borderRadius: '20px', overflow: 'hidden' }}>
                  <div style={{ width: `${factor.score}%`, height: '100%', background: riskTextColor(factor.risk) }} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* RECENT AI ALERTS */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '25px' }}>Recent Alerts</h2>

        {notifications.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>No notifications yet.</p>
        ) : (
          notifications.slice(0, 5).map((alert) => (
            <div key={alert._id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', marginBottom: '16px', borderRadius: '12px', background: 'var(--color-bg-secondary)' }}>
              <FiAlertTriangle size={22} color="#F59E0B" />
              <div>
                <strong>{alert.title}</strong>
                <p style={{ marginTop: '6px', color: 'var(--color-text-secondary)' }}>{alert.message}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* COUNSELOR DETAILS */}
      <div className="card">
        <h2 style={{ marginBottom: '25px' }}>Assigned Counselor</h2>

        {!profile.assignedCounselor ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>No counselor assigned yet.</p>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h3 style={{ marginBottom: '8px' }}>{profile.assignedCounselor.name}</h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Next Session: {upcomingSession ? new Date(upcomingSession.scheduledAt).toLocaleString() : 'None scheduled'}
              </p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default StudentRisk
