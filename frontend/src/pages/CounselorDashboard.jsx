import { useEffect, useMemo, useState } from 'react'

import DashboardLayout from '../components/layout/DashboardLayout'

import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'

import RiskDistribution from '../components/charts/RiskDistribution'
import CounselorAttendanceChart from '../components/charts/CounselorAttendanceChart'

import { getMe } from '../services/authService'
import { getAllStudents } from '../services/studentService'
import { getAllLatestRiskAssessments, assessAllStudents } from '../services/aiService'
import { getSessionsByCounselor } from '../services/counselingSessionService'

const riskBadgeType = (level) =>
  level === 'High' ? 'danger' : level === 'Medium' ? 'medium' : 'success'

const priorityBadgeType = (priority) =>
  priority === 'High' ? 'high' : priority === 'Medium' ? 'medium' : 'low'

const isToday = (dateString) => {
  const d = new Date(dateString)
  const now = new Date()
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  )
}

const CounselorDashboard = () => {
  const [counselor, setCounselor] = useState(null)
  const [students, setStudents] = useState([])
  const [assessments, setAssessments] = useState([])
  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isAssessing, setIsAssessing] = useState(false)
  const [assessmentStatus, setAssessmentStatus] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const meRes = await getMe()
        setCounselor(meRes.user)

        try {
          const studentsRes = await getAllStudents()
          setStudents(studentsRes.students)
        } catch (studentsErr) {
          setStudents([])
        }

        try {
          const assessmentsRes = await getAllLatestRiskAssessments()
          setAssessments(assessmentsRes.assessments)
        } catch (assessmentsErr) {
          setAssessments([])
        }

        try {
          const sessionsRes = await getSessionsByCounselor(meRes.user._id)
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

  // Latest assessment lookup keyed by student id
  const assessmentByStudent = useMemo(() => {
    const map = {}
    assessments.forEach((a) => {
      if (a.student?._id) map[a.student._id] = a
    })
    return map
  }, [assessments])

  const riskCounts = useMemo(() => {
    const counts = { low: 0, medium: 0, high: 0 }
    assessments.forEach((a) => {
      if (a.riskLevel === 'High') counts.high += 1
      else if (a.riskLevel === 'Medium') counts.medium += 1
      else if (a.riskLevel === 'Low') counts.low += 1
    })
    return counts
  }, [assessments])

  const completedSessions = sessions.filter((s) => s.status === 'Completed')
  const todaysSessions = sessions.filter((s) => isToday(s.scheduledAt))
  const upcomingSessions = sessions
    .filter((s) => s.status === 'Scheduled' && new Date(s.scheduledAt) >= new Date())
    .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
    .slice(0, 5)

  // Students ranked by risk, worst first, for the attention table
  const studentsRequiringAttention = students
    .map((s) => ({ student: s, assessment: assessmentByStudent[s._id] }))
    .filter((row) => row.assessment)
    .sort((a, b) => (b.assessment.riskScore || 0) - (a.assessment.riskScore || 0))
    .slice(0, 8)

  const attendanceBelowThreshold = students.filter((s) => s.attendance < 75).length
  const topRisk = studentsRequiringAttention[0]

  const handleRunAssessment = async () => {
    setIsAssessing(true)
    setAssessmentStatus('')
    try {
      await assessAllStudents()
      const assessmentsRes = await getAllLatestRiskAssessments()
      setAssessments(assessmentsRes.assessments)
      setAssessmentStatus(`Assessment complete — ${assessmentsRes.assessments.length} student(s) assessed.`)
    } catch (err) {
      setAssessmentStatus(err.response?.data?.message || 'Unable to run AI assessment.')
    } finally {
      setIsAssessing(false)
    }
  }

  const stats = [
    { title: 'Total Students', value: students.length, color: '#3B82F6', icon: '🎓' },
    { title: 'High Risk', value: riskCounts.high, color: '#EF4444', icon: '⚠️' },
    { title: 'Meetings Today', value: todaysSessions.length, color: '#F59E0B', icon: '📅' },
    { title: 'Completed Sessions', value: completedSessions.length, color: '#10B981', icon: '✅' },
  ]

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

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="page-header">
        <h1 className="page-header__title">
          Welcome{' '}
          <span className="gradient-text">{counselor?.name}</span>
        </h1>

        <p className="page-header__subtitle">
          Monitor student wellbeing, prioritize high-risk students, and
          provide timely interventions with AI assistance.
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

      {/* Main Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '30px',
          marginTop: '40px',
        }}
      >
        {/* LEFT SECTION */}
        <div>
          {/* Risk Distribution */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '12px' }}>
              <h2>Overall Risk Distribution</h2>

              <button
                className="btn btn--primary"
                onClick={handleRunAssessment}
                disabled={isAssessing}
                style={{ opacity: isAssessing ? 0.7 : 1 }}
              >
                {isAssessing ? 'Running Assessment...' : 'Run AI Assessment'}
              </button>
            </div>

            {assessmentStatus && (
              <p style={{ marginBottom: '15px', color: assessmentStatus.startsWith('Assessment complete') ? '#10B981' : '#EF4444' }}>
                {assessmentStatus}
              </p>
            )}

            <p
              style={{
                color: 'var(--color-text-secondary)',
                marginBottom: '20px',
              }}
            >
              AI classification of assessed students based on academic,
              attendance and wellbeing indicators.
            </p>

            <RiskDistribution counts={riskCounts} />
          </div>

          {/* Students Table */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>
              Students Requiring Attention
            </h2>

            {studentsRequiringAttention.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>
                No students have been assessed yet.
              </p>
            ) : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Department</th>
                      <th>Risk</th>
                      <th>Attendance</th>
                      <th>Stress</th>
                    </tr>
                  </thead>

                  <tbody>
                    {studentsRequiringAttention.map(({ student, assessment }) => (
                      <tr key={student._id}>
                        <td>{student.name}</td>
                        <td>{student.department?.name || 'N/A'}</td>

                        <td>
                          <Badge type={riskBadgeType(assessment.riskLevel)}>
                            {assessment.riskLevel}
                          </Badge>
                        </td>

                        <td>{student.attendance}%</td>
                        <td>{assessment.stressLevel || 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* AI Insights */}
          <div className="card" style={{ marginTop: '30px', marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>AI Insights</h2>

            <div style={{ display: 'grid', gap: '14px' }}>
              {topRisk && (
                <div
                  style={{
                    padding: '14px',
                    borderRadius: '10px',
                    background: 'var(--color-bg-secondary)',
                  }}
                >
                  <h4 style={{ marginBottom: '8px', color: 'var(--color-primary)' }}>
                    Immediate Attention
                  </h4>
                  <p style={{ lineHeight: '1.7', color: 'var(--color-text-secondary)' }}>
                    {topRisk.student.name}: {topRisk.assessment.reason || 'Flagged as the highest current risk score.'}
                  </p>
                </div>
              )}

              <div
                style={{
                  padding: '14px',
                  borderRadius: '10px',
                  background: 'var(--color-bg-secondary)',
                }}
              >
                <h4 style={{ marginBottom: '8px', color: 'var(--color-primary)' }}>
                  Attendance Alert
                </h4>
                <p style={{ lineHeight: '1.7', color: 'var(--color-text-secondary)' }}>
                  {attendanceBelowThreshold} student{attendanceBelowThreshold === 1 ? '' : 's'} {attendanceBelowThreshold === 1 ? 'has' : 'have'} dropped below the 75% attendance threshold.
                </p>
              </div>

              {studentsRequiringAttention.length === 0 && !topRisk && (
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  Run an AI assessment to see insights here.
                </p>
              )}
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>
              Upcoming Counseling Sessions
            </h2>

            {upcomingSessions.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>
                No upcoming sessions scheduled.
              </p>
            ) : (
              upcomingSessions.map((session) => (
                <div
                  key={session._id}
                  style={{
                    padding: '16px',
                    marginBottom: '14px',
                    borderRadius: '12px',
                    borderLeft: `5px solid ${
                      session.priority === 'High'
                        ? '#EF4444'
                        : session.priority === 'Medium'
                        ? '#F59E0B'
                        : '#10B981'
                    }`,
                    background: 'var(--color-bg-secondary)',
                  }}
                >
                  <h4 style={{ marginBottom: '6px' }}>
                    {session.student?.name || 'Student'}
                  </h4>

                  <p style={{ color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
                    {new Date(session.scheduledAt).toLocaleString()} • {session.mode}
                  </p>

                  <Badge type={priorityBadgeType(session.priority)}>
                    {session.priority} Priority • {session.status}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div>
          {/* Attendance */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>
              Average Student Attendance
            </h2>

            <CounselorAttendanceChart students={students} />
          </div>

          {/* Today's Summary */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Today's Summary</h2>

            <p style={{ lineHeight: '1.9' }}>
              {students.length} student{students.length === 1 ? '' : 's'} on record,{' '}
              {riskCounts.high} currently High Risk and {riskCounts.medium} Medium Risk.{' '}
              {todaysSessions.length} counseling session{todaysSessions.length === 1 ? '' : 's'} scheduled for today.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default CounselorDashboard
