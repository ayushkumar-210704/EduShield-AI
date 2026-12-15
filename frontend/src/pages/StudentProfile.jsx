import { useEffect, useState } from 'react'
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiBook,
  FiAward,
  FiEdit,
  FiShield,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'
import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'

import { getMe } from '../services/authService'
import { getMyLatestRisk } from '../services/riskService'
import { updateMyProfile } from '../services/profileService'

const StudentProfile = () => {
  const [profile, setProfile] = useState(null)
  const [riskData, setRiskData] = useState(null)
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
          const riskRes = await getMyLatestRisk(meRes.user._id)
          setRiskData(riskRes.assessment)
        } catch (riskErr) {
          setRiskData(null)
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

  const stats = [
    { title: 'Current CGPA', value: profile.cgpa, icon: <FiAward />, color: '#6366F1' },
    { title: 'Attendance', value: `${profile.attendance}%`, icon: <FiBook />, color: '#3B82F6' },
    { title: 'Skills', value: (profile.skills || []).length, icon: <FiShield />, color: '#F59E0B' },
    { title: 'Achievements', value: (profile.achievements || []).length, icon: <FiAward />, color: '#10B981' },
  ]

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div>
          <h1 className="page-header__title">
            Student <span className="gradient-text">Profile</span>
          </h1>

          <p className="page-header__subtitle">
            View and manage your personal, academic and institutional
            information.
          </p>
        </div>

        <button className="btn btn--primary" onClick={() => setIsEditing((v) => !v)}>
          <FiEdit />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid-4">
        {stats.map((item) => (
          <StatCard key={item.title} title={item.title} value={item.value} icon={item.icon} color={item.color} />
        ))}
      </div>

      {isEditing && (
        <div className="card" style={{ marginTop: '35px' }}>
          <h2 style={{ marginBottom: '20px' }}>Edit Contact Details</h2>

          {saveError && <p style={{ color: '#EF4444', marginBottom: '14px' }}>{saveError}</p>}

          <div style={{ display: 'grid', gap: '16px', maxWidth: '420px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '6px' }}>Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '6px' }}>Address</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)' }}
              />
            </div>

            <button className="btn btn--primary" onClick={handleSave} style={{ width: 'fit-content' }}>
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* MAIN GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginTop: '35px' }}>
        {/* LEFT SECTION */}
        <div>
          {/* PROFILE CARD */}
          <div className="card" style={{ display: 'flex', gap: '30px', alignItems: 'center', marginBottom: '30px' }}>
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
              {(profile.name || '').split(' ').map((w) => w[0]).slice(0, 2).join('')}
            </div>

            <div style={{ flex: 1 }}>
              <h2 style={{ marginBottom: '8px' }}>{profile.name}</h2>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: '6px' }}>{profile.department?.name || 'N/A'}</p>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: '16px' }}>Roll No : {profile.rollNumber}</p>
              <Badge type={profile.accountStatus === 'Active' ? 'success' : profile.accountStatus === 'Under Observation' ? 'medium' : 'danger'}>
                {profile.accountStatus}
              </Badge>
            </div>
          </div>

          {/* PERSONAL INFORMATION */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '22px' }}>Personal Information</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <FiUser color="#6366F1" />
                  <div><strong>Full Name</strong><p>{profile.name}</p></div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <FiMail color="#6366F1" />
                  <div><strong>Email</strong><p>{profile.email}</p></div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <FiPhone color="#6366F1" />
                  <div><strong>Phone</strong><p>{profile.phone || 'Not set'}</p></div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <FiMapPin color="#6366F1" />
                  <div><strong>Address</strong><p>{profile.address || 'Not set'}</p></div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <strong>Date of Birth</strong>
                  <p>{profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString() : 'Not set'}</p>
                </div>

                <div>
                  <strong>Blood Group</strong>
                  <p>{profile.bloodGroup || 'Not set'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* ACADEMIC INFORMATION */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '22px' }}>Academic Information</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px' }}>
              <div><strong>Department</strong><p>{profile.department?.name || 'N/A'}</p></div>
              <div><strong>Semester</strong><p>{profile.semester}</p></div>
              <div><strong>Section</strong><p>{profile.section || 'Not set'}</p></div>
              <div><strong>Registration No.</strong><p>{profile.registrationNumber || 'Not set'}</p></div>
              <div><strong>CGPA</strong><p>{profile.cgpa}</p></div>
              <div><strong>Attendance</strong><p>{profile.attendance}%</p></div>
            </div>
          </div>

          {/* SKILLS */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Skills</h2>

            {(profile.skills || []).length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>No skills listed yet.</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {profile.skills.map((skill) => (
                  <span key={skill} style={{ padding: '10px 18px', borderRadius: '24px', background: 'rgba(99,102,241,.10)', color: '#6366F1', fontWeight: '600' }}>
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* EMERGENCY CONTACT */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Emergency Contact</h2>

            {!profile.emergencyContact?.name ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>No emergency contact on file.</p>
            ) : (
              <div style={{ display: 'grid', gap: '18px' }}>
                <div><strong>Name</strong><p>{profile.emergencyContact.name}</p></div>
                <div><strong>Relationship</strong><p>{profile.emergencyContact.relation}</p></div>
                <div><strong>Phone</strong><p>{profile.emergencyContact.phone}</p></div>
              </div>
            )}
          </div>

          {/* ACHIEVEMENTS */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Achievements</h2>

            {(profile.achievements || []).length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>No achievements listed yet.</p>
            ) : (
              profile.achievements.map((achievement) => (
                <div key={achievement} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '14px 0', borderBottom: '1px solid var(--color-border)' }}>
                  <FiAward size={18} color="#10B981" style={{ marginTop: '3px' }} />
                  <span>{achievement}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div>
          {/* AI PROFILE SUMMARY */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>AI Profile Summary</h2>

            <p style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
              {riskData
                ? riskData.reason || `Your overall risk level is currently ${riskData.riskLevel}.`
                : 'No AI risk assessment has been run for your profile yet.'}
            </p>

            <div style={{ display: 'grid', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', border: '1px solid var(--color-border)', borderRadius: '10px' }}>
                <span>Risk Level</span>
                <Badge type={riskData?.riskLevel === 'High' ? 'danger' : riskData?.riskLevel === 'Medium' ? 'medium' : 'success'}>
                  {riskData ? riskData.riskLevel : 'Not Assessed'}
                </Badge>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', border: '1px solid var(--color-border)', borderRadius: '10px' }}>
                <span>Account Status</span>
                <Badge type={profile.accountStatus === 'Active' ? 'success' : 'medium'}>{profile.accountStatus}</Badge>
              </div>
            </div>
          </div>

          {/* ACCOUNT STATUS */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Account Status</h2>

            <div style={{ display: 'grid', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FiCheckCircle size={18} color="#10B981" />
                <span>Student account verified</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FiShield size={18} color="#6366F1" />
                <span>EduShield AI monitoring enabled</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FiUsers size={18} color="#F59E0B" />
                <span>
                  {profile.assignedCounselor
                    ? `Assigned counselor: ${profile.assignedCounselor.name}`
                    : 'No counselor assigned yet'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default StudentProfile
