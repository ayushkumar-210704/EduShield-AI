import { useEffect, useState } from 'react'
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiShield,
  FiEdit,
  FiAward,
  FiClock,
  FiHome,
  FiCheckCircle,
  FiXCircle,
  FiBook,
  FiTarget,
} from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getMe } from '../services/authService'
import { getAllStudents } from '../services/studentService'
import { getAllCounselors } from '../services/counselorService'
import { getAllDepartments } from '../services/departmentService'
import { getAllReports } from '../services/adminService'
import { getAllLatestRiskAssessments } from '../services/aiService'
import { updateMyProfile } from '../services/profileService'

const permissionLabels = [
  { key: 'manageStudents', label: 'Manage Students' },
  { key: 'manageCounselors', label: 'Manage Counselors' },
  { key: 'manageDepartments', label: 'Manage Departments' },
  { key: 'generateReports', label: 'Generate Reports' },
  { key: 'viewAnalytics', label: 'View Analytics' },
  { key: 'manageSystem', label: 'System Configuration' },
]

const AdminProfile = () => {
  const [profile, setProfile] = useState(null)
  const [counts, setCounts] = useState({ students: 0, counselors: 0, departments: 0, reports: 0, highRisk: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState({ phone: '', address: '', office: '', workingHours: '' })
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const meRes = await getMe()
        setProfile(meRes.user)
        setForm({
          phone: meRes.user.phone || '',
          address: meRes.user.address || '',
          office: meRes.user.office || '',
          workingHours: meRes.user.workingHours || '',
        })

        const [studentsRes, counselorsRes, departmentsRes, reportsRes, assessmentsRes] = await Promise.allSettled([
          getAllStudents(),
          getAllCounselors(),
          getAllDepartments(),
          getAllReports(),
          getAllLatestRiskAssessments(),
        ])

        setCounts({
          students: studentsRes.status === 'fulfilled' ? studentsRes.value.students.length : 0,
          counselors: counselorsRes.status === 'fulfilled' ? counselorsRes.value.counselors.length : 0,
          departments: departmentsRes.status === 'fulfilled' ? departmentsRes.value.departments.length : 0,
          reports: reportsRes.status === 'fulfilled' ? reportsRes.value.reports.length : 0,
          highRisk:
            assessmentsRes.status === 'fulfilled'
              ? assessmentsRes.value.assessments.filter((a) => a.riskLevel === 'High').length
              : 0,
        })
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px', color: 'var(--color-text)' }}>
            Administrator Profile
          </h1>

          <p style={{ color: 'var(--color-text-secondary)' }}>
            Manage administrator information and institutional access.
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
      <div className="card" style={{ display: 'flex', gap: '35px', alignItems: 'center', marginBottom: '35px' }}>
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
            fontSize: '3rem',
            fontWeight: '700',
          }}
        >
          {profile.name?.charAt(0)}
        </div>

        <div>
          <h2 style={{ marginBottom: '8px' }}>{profile.name}</h2>

          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
            {profile.designation || 'Administrator'}
          </p>

          <span style={{ padding: '6px 14px', borderRadius: '20px', background: '#DBEAFE', color: '#2563EB', fontWeight: '600' }}>
            {profile.status || 'Active'}
          </span>
        </div>
      </div>

      {isEditing && (
        <div className="card" style={{ marginBottom: '35px' }}>
          <h2 style={{ marginBottom: '20px' }}>Edit Contact Details</h2>

          {saveError && <p style={{ color: '#EF4444', marginBottom: '14px' }}>{saveError}</p>}

          <div style={{ display: 'grid', gap: '16px', maxWidth: '420px' }}>
            {['phone', 'address', 'office', 'workingHours'].map((field) => (
              <div key={field}>
                <label style={{ display: 'block', marginBottom: '6px', textTransform: 'capitalize' }}>
                  {field === 'workingHours' ? 'Working Hours' : field}
                </label>
                <input
                  type="text"
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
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
            ))}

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
              <div><strong>Employee ID</strong><div>{profile.employeeId}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiUser color="#6366F1" />
              <div><strong>Name</strong><div>{profile.name}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiMail color="#6366F1" />
              <div><strong>Email</strong><div>{profile.email}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiPhone color="#6366F1" />
              <div><strong>Phone</strong><div>{profile.phone || 'Not set'}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiMapPin color="#6366F1" />
              <div><strong>Location</strong><div>{profile.address || 'Not set'}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiBook color="#6366F1" />
              <div><strong>Qualification</strong><div>{profile.qualification || 'Not set'}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiBriefcase color="#6366F1" />
              <div><strong>Department</strong><div>{profile.department || 'Not set'}</div></div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Professional Information</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiBriefcase color="#10B981" />
              <div><strong>Designation</strong><div>{profile.designation || 'Not set'}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiShield color="#10B981" />
              <div><strong>Experience</strong><div>{profile.experience || 0} years</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiHome color="#10B981" />
              <div><strong>Office</strong><div>{profile.office || 'Not set'}</div></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <FiClock color="#10B981" />
              <div><strong>Working Hours</strong><div>{profile.workingHours || 'Not set'}</div></div>
            </div>
          </div>
        </div>
      </div>

      {/* RESPONSIBILITIES */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '22px' }}>Responsibilities</h2>

        {(profile.responsibilities || []).length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>None listed.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {profile.responsibilities.map((item) => (
              <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <FiTarget color="#6366F1" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PERMISSIONS */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '22px' }}>Permissions & Access</h2>

        <div style={{ lineHeight: '2' }}>
          {permissionLabels.map(({ key, label }) => (
            <p key={key} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {profile.permissions?.[key] ? <FiCheckCircle color="#10B981" /> : <FiXCircle color="#EF4444" />}
              {label}
            </p>
          ))}
        </div>
      </div>

      {/* INSTITUTION OVERVIEW */}
      <h2 style={{ marginBottom: '18px' }}>Institution Overview</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '22px', marginBottom: '35px' }}>
        <div className="card">
          <h3 style={{ color: '#6366F1' }}>Total Students</h3>
          <h1>{counts.students}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Registered students</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#10B981' }}>Counselors</h3>
          <h1>{counts.counselors}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Active counselors</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#F59E0B' }}>Departments</h3>
          <h1>{counts.departments}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Academic departments</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#EF4444' }}>High Risk</h3>
          <h1>{counts.highRisk}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Currently flagged students</p>
        </div>
      </div>

      {/* SYSTEM STATISTICS */}
      <h2 style={{ marginBottom: '18px' }}>System Statistics</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '22px', marginBottom: '35px' }}>
        <div className="card">
          <h3 style={{ color: '#6366F1' }}>Reports Generated</h3>
          <h1>{counts.reports}</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>All time</p>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '22px' }}>Achievements</h2>

        {(profile.achievements || []).length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>None listed.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {profile.achievements.map((achievement, index) => (
              <div key={index} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <FiAward color="#F59E0B" />
                <div>
                  <strong>{achievement.title}</strong>
                  <div style={{ color: 'var(--color-text-secondary)' }}>{achievement.year}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ABOUT THE SYSTEM */}
      <div className="card">
        <h2 style={{ marginBottom: '22px' }}>About EduShield AI</h2>

        <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
          EduShield AI is an intelligent student wellbeing and academic
          analytics platform designed to help educational institutions
          identify at-risk students, support counselors with AI-powered
          insights, and enable administrators to make data-driven
          decisions through centralized dashboards and predictive
          analytics.
        </p>
      </div>
    </DashboardLayout>
  )
}

export default AdminProfile
