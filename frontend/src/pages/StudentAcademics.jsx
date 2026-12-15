import { useEffect, useState } from 'react'
import { FiBook, FiCalendar, FiAward, FiTrendingUp } from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'
import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'

import { getMe } from '../services/authService'
import { getMyLatestRisk } from '../services/riskService'

const StudentAcademics = () => {
  const [profile, setProfile] = useState(null)
  const [riskData, setRiskData] = useState(null)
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
        } catch (riskErr) {
          setRiskData(null)
        }
      } catch (err) {
        setError('Unable to load your academic overview. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading your academic overview...</p>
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
    { title: 'Current CGPA', value: profile.cgpa, icon: <FiAward />, color: '#6366F1' },
    { title: 'Attendance', value: `${profile.attendance}%`, icon: <FiCalendar />, color: '#F59E0B' },
    { title: 'Semester', value: `${profile.semester}${profile.semester === 1 ? 'st' : profile.semester === 2 ? 'nd' : profile.semester === 3 ? 'rd' : 'th'}`, icon: <FiBook />, color: '#10B981' },
    { title: 'Department', value: profile.department?.name || 'N/A', icon: <FiTrendingUp />, color: '#EC4899' },
  ]

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-header__title">
          Academic <span className="gradient-text">Performance</span>
        </h1>

        <p className="page-header__subtitle">
          Monitor your academic standing, attendance and AI-powered risk
          assessment.
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid-4">
        {stats.map((item) => (
          <StatCard key={item.title} title={item.title} value={item.value} color={item.color} icon={item.icon} />
        ))}
      </div>

      {/* AI ACADEMIC SUMMARY */}
      <div className="card" style={{ marginTop: '35px' }}>
        <h2 style={{ marginBottom: '20px' }}>AI Academic Summary</h2>

        <p style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
          {riskData
            ? riskData.reason || `Your overall risk level is currently ${riskData.riskLevel}, based on your CGPA and attendance.`
            : 'No AI risk assessment has been run for your profile yet. Check back after your counselor or administrator runs one.'}
        </p>

        <div style={{ display: 'grid', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', border: '1px solid var(--color-border)', borderRadius: '10px' }}>
            <span>CGPA</span>
            <Badge type={profile.cgpa >= 7.5 ? 'success' : profile.cgpa >= 6 ? 'medium' : 'danger'}>{profile.cgpa}</Badge>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', border: '1px solid var(--color-border)', borderRadius: '10px' }}>
            <span>Attendance</span>
            <Badge type={profile.attendance >= 85 ? 'success' : profile.attendance >= 75 ? 'medium' : 'danger'}>{profile.attendance}%</Badge>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', border: '1px solid var(--color-border)', borderRadius: '10px' }}>
            <span>Overall Risk Level</span>
            <Badge type={riskData?.riskLevel === 'High' ? 'danger' : riskData?.riskLevel === 'Medium' ? 'medium' : 'success'}>
              {riskData ? riskData.riskLevel : 'Not Assessed'}
            </Badge>
          </div>
        </div>
      </div>

      {/* RISK FACTORS */}
      {riskData?.riskFactors?.length > 0 && (
        <div className="card" style={{ marginTop: '30px' }}>
          <h2 style={{ marginBottom: '20px' }}>Risk Factor Details</h2>

          <div style={{ display: 'grid', gap: '14px' }}>
            {riskData.riskFactors.map((item) => (
              <div
                key={item.factor}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px', border: '1px solid var(--color-border)', borderRadius: '10px' }}
              >
                <span>{item.factor}</span>
                <Badge type={item.risk === 'High' ? 'danger' : item.risk === 'Medium' ? 'medium' : 'success'}>{item.risk}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

export default StudentAcademics
