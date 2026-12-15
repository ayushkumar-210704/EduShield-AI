import { useEffect, useState } from 'react'
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiAward,
  FiEdit,
} from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getMe } from '../services/authService'
import { getSessionsByCounselor } from '../services/counselingSessionService'
import { getAllStudents } from '../services/studentService'
import { updateMyProfile } from '../services/profileService'

const CounselorProfile = () => {
  const [profile, setProfile] = useState(null)
  const [studentsAssigned, setStudentsAssigned] = useState(0)
  const [completedSessions, setCompletedSessions] = useState(0)
  const [activeCases, setActiveCases] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({ phone: '', address: '' })
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const meRes = await getMe()
        setProfile(meRes.user)
        setForm({ phone: meRes.user.phone || '', address: meRes.user.address || '' })

        try {
          const studentsRes = await getAllStudents()
          setStudentsAssigned(studentsRes.students.length)
        } catch (studentsErr) {
          setStudentsAssigned(0)
        }

        try {
          const sessionsRes = await getSessionsByCounselor(meRes.user._id)
          const sessions = sessionsRes.sessions
          setCompletedSessions(sessions.filter((s) => s.status === 'Completed').length)
          const activeStudentIds = new Set(
            sessions
              .filter((s) => s.status === 'Scheduled')
              .map((s) => s.student?._id)
          )
          setActiveCases(activeStudentIds.size)
        } catch (sessionsErr) {
          setCompletedSessions(0)
          setActiveCases(0)
        }
      } catch (err) {
        setError('Unable to load your profile. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  const handleSave = async () => {
    setSaveError('')
    try {
      const res = await updateMyProfile(form)
      setProfile(res.user)
      setIsEditing(false)
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Unable to save changes.')
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading your profile...</p>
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
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '35px',
        }}
      >
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px', color: 'var(--color-text)' }}>
            Counselor Profile
          </h1>

          <p style={{ color: 'var(--color-text-secondary)' }}>
            View and manage your professional profile.
          </p>
        </div>

        <button
          className="btn btn--primary"
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          onClick={() => setIsEditing((v) => !v)}
        >
          <FiEdit />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* PROFILE CARD */}
      <div
        className="card"
        style={{ display: 'flex', gap: '35px', alignItems: 'center', marginBottom: '35px' }}
      >
        <div
          style={{
            width: '130px',
            height: '130px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg,#6366F1,#4F46E5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#fff',
            fontSize: '2.8rem',
            fontWeight: '700',
            flexShrink: 0,
          }}
        >
          {(profile.name || '')
            .split(' ')
            .map((word) => word[0])
            .slice(0, 2)
            .join('')}
        </div>

        <div>
          <h2 style={{ marginBottom: '8px' }}>{profile.name}</h2>

          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
            {profile.designation || 'Counselor'}
          </p>

          <span
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              background: '#DBEAFE',
              color: '#2563EB',
              fontWeight: '600',
            }}
          >
            {profile.status || 'Active'}
          </span>
        </div>
      </div>

      {isEditing && (
        <div className="card" style={{ marginBottom: '35px' }}>
          <h2 style={{ marginBottom: '20px' }}>Edit Contact Details</h2>

          {saveError && <p style={{ color: '#EF4444', marginBottom: '14px' }}>{saveError}</p>}

          <div style={{ display: 'grid', gap: '16px', maxWidth: '420px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '6px' }}>Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg)',
                  color: 'var(--color-text)',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '6px' }}>Address</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg)',
                  color: 'var(--color-text)',
                }}
              />
            </div>

            <button className="btn btn--primary" onClick={handleSave} style={{ width: 'fit-content' }}>
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* INFORMATION */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '35px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Personal Information</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiUser color="#6366F1" />
              <div>
                <strong>Name</strong>
                <div>{profile.name}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiMail color="#6366F1" />
              <div>
                <strong>Email</strong>
                <div>{profile.email}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiPhone color="#6366F1" />
              <div>
                <strong>Phone</strong>
                <div>{profile.phone || 'Not set'}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiMapPin color="#6366F1" />
              <div>
                <strong>Location</strong>
                <div>{profile.address || 'Not set'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Professional Information</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiBriefcase color="#10B981" />
              <div>
                <strong>Department</strong>
                <div>{profile.department}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiAward color="#10B981" />
              <div>
                <strong>Experience</strong>
                <div>{profile.experience} years</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiAward color="#10B981" />
              <div>
                <strong>Qualification</strong>
                <div>{profile.qualification || 'Not set'}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiAward color="#10B981" />
              <div>
                <strong>Employee ID</strong>
                <div>{profile.employeeId}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SPECIALIZATION */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '35px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Specialization</h2>

          {(profile.specialization || []).length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>None listed.</p>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {profile.specialization.map((item) => (
                <span
                  key={item}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '24px',
                    background: 'rgba(99,102,241,.10)',
                    color: '#6366F1',
                    fontWeight: '600',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Certifications</h2>

          {(profile.certifications || []).length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>None listed.</p>
          ) : (
            <div style={{ lineHeight: '2' }}>
              {profile.certifications.map((certificate) => (
                <p key={certificate}>✔ {certificate}</p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* WORKLOAD */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px', marginBottom: '35px' }}>
        <div className="card">
          <h3 style={{ color: '#6366F1' }}>Total Students</h3>
          <h1>{studentsAssigned}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Currently monitored</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#10B981' }}>Counseling Sessions</h3>
          <h1>{completedSessions}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Completed overall</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#F59E0B' }}>Active Cases</h3>
          <h1>{activeCases}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Under active monitoring</p>
        </div>
      </div>

      {/* AVAILABILITY */}
      <div className="card">
        <h2 style={{ marginBottom: '22px' }}>Availability</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '24px' }}>
          <div>
            <strong>Working Days</strong>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              {profile.availability?.workingDays || 'Not set'}
            </p>
          </div>

          <div>
            <strong>Working Hours</strong>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              {profile.workingHours || 'Not set'}
            </p>
          </div>

          <div>
            <strong>Email Support</strong>
            <p style={{ color: '#10B981', fontWeight: '600' }}>
              {profile.availability?.emailSupport || 'Not set'}
            </p>
          </div>

          <div>
            <strong>Emergency Support</strong>
            <p style={{ color: '#F59E0B', fontWeight: '600' }}>
              {profile.availability?.emergencySupport || 'Not set'}
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default CounselorProfile
