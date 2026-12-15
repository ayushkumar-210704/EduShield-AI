import { useEffect, useState } from 'react'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getMe } from '../services/authService'
import { updateMyProfile, changeMyPassword } from '../services/profileService'

const cardStyle = {
  background: 'var(--color-bg-secondary)',
  border: '1px solid var(--color-border)',
  borderRadius: '14px',
  padding: '24px',
  marginBottom: '24px',
}

const sectionTitle = { fontSize: '1.2rem', marginBottom: '18px', color: 'var(--color-primary)', fontWeight: '600' }

const inputStyle = {
  width: '100%',
  padding: '12px',
  marginTop: '8px',
  marginBottom: '18px',
  borderRadius: '8px',
  border: '1px solid var(--color-border)',
  background: 'var(--color-bg)',
  color: 'var(--color-text)',
}

const labelStyle = { fontWeight: '500' }

const AdminSettings = () => {
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    department: '',
    designation: '',
    office: '',
    workingHours: '',
    employeeId: '',
  })
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })

  const [isLoading, setIsLoading] = useState(true)
  const [profileStatus, setProfileStatus] = useState('')
  const [passwordStatus, setPasswordStatus] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getMe()
        setProfileForm({
          name: res.user.name || '',
          email: res.user.email || '',
          phone: res.user.phone || '',
          address: res.user.address || '',
          department: res.user.department || '',
          designation: res.user.designation || '',
          office: res.user.office || '',
          workingHours: res.user.workingHours || '',
          employeeId: res.user.employeeId || '',
        })
      } catch (err) {
        setProfileStatus('Unable to load your settings.')
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  const handleProfileChange = (e) => setProfileForm({ ...profileForm, [e.target.name]: e.target.value })
  const handlePasswordChange = (e) => setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value })

  const handleProfileSubmit = async (e) => {
    e.preventDefault()
    setProfileStatus('')
    try {
      await updateMyProfile({
        name: profileForm.name,
        phone: profileForm.phone,
        address: profileForm.address,
        department: profileForm.department,
        designation: profileForm.designation,
        office: profileForm.office,
        workingHours: profileForm.workingHours,
      })
      setProfileStatus('Profile updated successfully.')
    } catch (err) {
      setProfileStatus(err.response?.data?.message || 'Unable to save changes.')
    }
  }

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()
    setPasswordStatus('')

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordStatus('New password and confirmation do not match.')
      return
    }

    try {
      await changeMyPassword(passwordForm.currentPassword, passwordForm.newPassword)
      setPasswordStatus('Password changed successfully.')
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setPasswordStatus(err.response?.data?.message || 'Unable to change password.')
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading your settings...</p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <h1 style={{ marginBottom: '30px' }}>Administrator Settings</h1>

      <form onSubmit={handleProfileSubmit}>
        <div style={cardStyle}>
          <h2 style={sectionTitle}>Profile Information</h2>

          <label style={labelStyle}>Full Name</label>
          <input type="text" name="name" value={profileForm.name} onChange={handleProfileChange} style={inputStyle} />

          <label style={labelStyle}>Email Address</label>
          <input type="email" value={profileForm.email} disabled style={{ ...inputStyle, opacity: 0.7, cursor: 'not-allowed' }} />

          <label style={labelStyle}>Phone Number</label>
          <input type="text" name="phone" value={profileForm.phone} onChange={handleProfileChange} style={inputStyle} />

          <label style={labelStyle}>Address</label>
          <input type="text" name="address" value={profileForm.address} onChange={handleProfileChange} style={inputStyle} />

          <label style={labelStyle}>Department</label>
          <input type="text" name="department" value={profileForm.department} onChange={handleProfileChange} style={inputStyle} />

          <label style={labelStyle}>Designation</label>
          <input type="text" name="designation" value={profileForm.designation} onChange={handleProfileChange} style={inputStyle} />

          <label style={labelStyle}>Office</label>
          <input type="text" name="office" value={profileForm.office} onChange={handleProfileChange} style={inputStyle} />

          <label style={labelStyle}>Working Hours</label>
          <input type="text" name="workingHours" value={profileForm.workingHours} onChange={handleProfileChange} style={inputStyle} />

          <label style={labelStyle}>Employee ID</label>
          <input type="text" value={profileForm.employeeId} disabled style={{ ...inputStyle, opacity: 0.7, cursor: 'not-allowed' }} />

          {profileStatus && (
            <p style={{ color: profileStatus.includes('success') ? '#10B981' : '#EF4444', marginBottom: '10px' }}>
              {profileStatus}
            </p>
          )}

          <button type="submit" className="btn btn--primary" style={{ padding: '12px 24px' }}>
            Save Profile
          </button>
        </div>
      </form>

      <form onSubmit={handlePasswordSubmit}>
        <div style={cardStyle}>
          <h2 style={sectionTitle}>Change Password</h2>

          <label style={labelStyle}>Current Password</label>
          <input type="password" name="currentPassword" value={passwordForm.currentPassword} onChange={handlePasswordChange} style={inputStyle} />

          <label style={labelStyle}>New Password</label>
          <input type="password" name="newPassword" value={passwordForm.newPassword} onChange={handlePasswordChange} style={inputStyle} />

          <label style={labelStyle}>Confirm Password</label>
          <input type="password" name="confirmPassword" value={passwordForm.confirmPassword} onChange={handlePasswordChange} style={inputStyle} />

          {passwordStatus && (
            <p style={{ color: passwordStatus.includes('success') ? '#10B981' : '#EF4444', marginBottom: '10px' }}>
              {passwordStatus}
            </p>
          )}

          <button type="submit" className="btn btn--primary" style={{ padding: '12px 24px' }}>
            Change Password
          </button>
        </div>
      </form>
    </DashboardLayout>
  )
}

export default AdminSettings
