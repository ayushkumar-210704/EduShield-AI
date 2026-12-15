import { useEffect, useMemo, useState } from 'react'
import { FiUsers, FiSearch, FiMail, FiCalendar } from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getMe } from '../services/authService'
import { getAllStudents } from '../services/studentService'
import { getAllLatestRiskAssessments } from '../services/aiService'
import { getSessionsByCounselor, createSession } from '../services/counselingSessionService'

const riskColor = (level) =>
  level === 'High' ? '#EF4444' : level === 'Medium' ? '#F59E0B' : '#10B981'

const modalOverlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,.55)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
}

const modalCardStyle = {
  background: 'var(--color-bg-secondary)',
  borderRadius: '16px',
  padding: '28px',
  width: '100%',
  maxWidth: '420px',
}

const modalInputStyle = {
  width: '100%',
  padding: '10px 14px',
  marginTop: '6px',
  marginBottom: '16px',
  borderRadius: '10px',
  border: '1px solid var(--color-border)',
  background: 'var(--color-bg)',
  color: 'var(--color-text)',
}

const emptySessionForm = { scheduledAt: '', mode: 'Offline', priority: 'Low', notes: '' }

const CounselorStudents = () => {
  const [search, setSearch] = useState('')
  const [students, setStudents] = useState([])
  const [assessments, setAssessments] = useState([])
  const [sessions, setSessions] = useState([])
  const [counselorId, setCounselorId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [scheduleFor, setScheduleFor] = useState(null) // student object or null
  const [sessionForm, setSessionForm] = useState(emptySessionForm)
  const [formError, setFormError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const studentsRes = await getAllStudents()
        setStudents(studentsRes.students)

        try {
          const assessmentsRes = await getAllLatestRiskAssessments()
          setAssessments(assessmentsRes.assessments)
        } catch (assessmentsErr) {
          setAssessments([])
        }

        try {
          const meRes = await getMe()
          setCounselorId(meRes.user._id)
          const sessionsRes = await getSessionsByCounselor(meRes.user._id)
          setSessions(sessionsRes.sessions)
        } catch (sessionsErr) {
          setSessions([])
        }
      } catch (err) {
        setError('Unable to load students. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }

    loadStudents()
  }, [])

  const assessmentByStudent = useMemo(() => {
    const map = {}
    assessments.forEach((a) => {
      if (a.student?._id) map[a.student._id] = a
    })
    return map
  }, [assessments])

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      (student.rollNumber || '').toLowerCase().includes(search.toLowerCase())
  )

  const totalStudents = students.length
  const highRisk = assessments.filter((a) => a.riskLevel === 'High').length
  const mediumRisk = assessments.filter((a) => a.riskLevel === 'Medium').length
  const lowRisk = assessments.filter((a) => a.riskLevel === 'Low').length

  const recentSessions = [...sessions]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4)

  const openScheduleModal = (student) => {
    setScheduleFor(student)
    setSessionForm(emptySessionForm)
    setFormError('')
  }

  const closeScheduleModal = () => {
    setScheduleFor(null)
    setSessionForm(emptySessionForm)
    setFormError('')
  }

  const handleScheduleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setIsSaving(true)
    try {
      const res = await createSession({
        student: scheduleFor._id,
        counselor: counselorId,
        scheduledAt: new Date(sessionForm.scheduledAt).toISOString(),
        mode: sessionForm.mode,
        priority: sessionForm.priority,
        notes: sessionForm.notes,
      })
      setSessions((prev) => [res.session, ...prev])
      closeScheduleModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Unable to schedule session.')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading students...</p>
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
      {/* HEADER */}
      <div style={{ marginBottom: '35px' }}>
        <h1
          style={{
            fontSize: '2rem',
            marginBottom: '8px',
            color: 'var(--color-text)',
          }}
        >
          Student Management
        </h1>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          Monitor academic performance and student wellbeing.
        </p>
      </div>

      {/* SEARCH */}
      <div
        className="card"
        style={{
          marginBottom: '30px',
          display: 'flex',
          gap: '18px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            padding: '12px 16px',
          }}
        >
          <FiSearch color="#6366F1" />

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              marginLeft: '12px',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'var(--color-text)',
            }}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="card">
        <h2 style={{ marginBottom: '25px' }}>Students</h2>

        {filteredStudents.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>
            No students found.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '14px', textAlign: 'left' }}>Student</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Roll No.</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Department</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Semester</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Attendance</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>CGPA</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Risk</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => {
                  const assessment = assessmentByStudent[student._id]
                  return (
                    <tr key={student._id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '18px 14px' }}>{student.name}</td>
                      <td style={{ textAlign: 'center' }}>{student.rollNumber}</td>
                      <td style={{ textAlign: 'center' }}>{student.department?.name || 'N/A'}</td>
                      <td style={{ textAlign: 'center' }}>{student.semester}</td>
                      <td style={{ textAlign: 'center' }}>{student.attendance}%</td>
                      <td style={{ textAlign: 'center' }}>{student.cgpa}</td>

                      <td
                        style={{
                          textAlign: 'center',
                          fontWeight: '600',
                          color: assessment ? riskColor(assessment.riskLevel) : 'var(--color-text-secondary)',
                        }}
                      >
                        {assessment ? assessment.riskLevel : 'Not Assessed'}
                      </td>

                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                          <a
                            href={`mailto:${student.email}`}
                            className="btn btn--secondary"
                            style={{ display: 'inline-flex', alignItems: 'center', padding: '8px 10px' }}
                            title="Email student"
                          >
                            <FiMail />
                          </a>

                          <button
                            className="btn btn--primary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 12px' }}
                            onClick={() => openScheduleModal(student)}
                            title="Schedule a counseling session"
                          >
                            <FiCalendar />
                            Schedule
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* QUICK STATISTICS */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          gap: '22px',
          marginTop: '35px',
          marginBottom: '35px',
        }}
      >
        <div className="card">
          <FiUsers size={28} color="#6366F1" />
          <h3 style={{ marginTop: '18px' }}>Total Students</h3>
          <h2 style={{ color: '#6366F1' }}>{totalStudents}</h2>
        </div>

        <div className="card">
          <FiUsers size={28} color="#EF4444" />
          <h3 style={{ marginTop: '18px' }}>High Risk</h3>
          <h2 style={{ color: '#EF4444' }}>{highRisk}</h2>
        </div>

        <div className="card">
          <FiUsers size={28} color="#F59E0B" />
          <h3 style={{ marginTop: '18px' }}>Medium Risk</h3>
          <h2 style={{ color: '#F59E0B' }}>{mediumRisk}</h2>
        </div>

        <div className="card">
          <FiUsers size={28} color="#10B981" />
          <h3 style={{ marginTop: '18px' }}>Low Risk</h3>
          <h2 style={{ color: '#10B981' }}>{lowRisk}</h2>
        </div>
      </div>

      {/* RECENT SESSIONS */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '22px' }}>Recent Counseling Activity</h2>

        {recentSessions.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>
            No counseling sessions recorded yet.
          </p>
        ) : (
          recentSessions.map((session) => (
            <div
              key={session._id}
              style={{
                padding: '14px',
                marginBottom: '14px',
                borderRadius: '10px',
                background: 'var(--color-bg-secondary)',
              }}
            >
              <strong>{session.student?.name || 'Student'}</strong>
              <br />
              {session.status} {' • '} {new Date(session.scheduledAt).toLocaleString()}
            </div>
          ))
        )}
      </div>

      {/* SCHEDULE SESSION MODAL */}
      {scheduleFor && (
        <div style={modalOverlayStyle} onClick={closeScheduleModal}>
          <form style={modalCardStyle} onClick={(e) => e.stopPropagation()} onSubmit={handleScheduleSubmit}>
            <h2 style={{ marginBottom: '6px' }}>Schedule Session</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '18px' }}>
              with {scheduleFor.name}
            </p>

            {formError && <p style={{ color: '#EF4444', marginBottom: '12px' }}>{formError}</p>}

            <label>Date & Time</label>
            <input
              required
              type="datetime-local"
              value={sessionForm.scheduledAt}
              onChange={(e) => setSessionForm({ ...sessionForm, scheduledAt: e.target.value })}
              style={modalInputStyle}
            />

            <label>Mode</label>
            <select
              value={sessionForm.mode}
              onChange={(e) => setSessionForm({ ...sessionForm, mode: e.target.value })}
              style={modalInputStyle}
            >
              <option value="Offline">Offline</option>
              <option value="Online">Online</option>
            </select>

            <label>Priority</label>
            <select
              value={sessionForm.priority}
              onChange={(e) => setSessionForm({ ...sessionForm, priority: e.target.value })}
              style={modalInputStyle}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <label>Notes (optional)</label>
            <textarea
              rows={3}
              value={sessionForm.notes}
              onChange={(e) => setSessionForm({ ...sessionForm, notes: e.target.value })}
              style={{ ...modalInputStyle, resize: 'vertical' }}
            />

            <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
              <button type="button" className="btn btn--secondary" style={{ flex: 1 }} onClick={closeScheduleModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary" style={{ flex: 1 }} disabled={isSaving}>
                {isSaving ? 'Scheduling...' : 'Schedule Session'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

export default CounselorStudents
