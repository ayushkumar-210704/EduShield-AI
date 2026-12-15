import { NavLink, useNavigate } from 'react-router-dom'
import {
  FiHome,
  FiUsers,
  FiBarChart2,
  FiUser,
  FiSettings,
  FiLogOut,
  FiAlertTriangle,
} from 'react-icons/fi'

import { useAuth } from '../../context/AuthContext'

const routes = {
  student: {
    dashboard: '/student-dashboard',
    risk: '/student-risk',
    academics: '/student-academics',
    profile: '/student-profile',
    settings: '/student-settings',
  },

  counselor: {
    dashboard: '/counselor-dashboard',
    risk: '/counselor-risk',
    students: '/counselor-students',
    profile: '/counselor-profile',
    settings: '/counselor-settings',
  },

  admin: {
    dashboard: '/admin-dashboard',
    risk: '/admin-risk',
    students: '/admin-students',
    profile: '/admin-profile',
    settings: '/admin-settings',
  },
}

const Sidebar = ({ role }) => {
  const current = routes[role]

  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const sidebarStyle = {
    width: '250px',
    minHeight: '100%',
    background: 'var(--color-bg-secondary)',
    borderRight: '1px solid var(--color-border)',
    padding: '24px 20px',
    position: 'sticky',
    top: '80px',
  }

  const headingStyle = {
    fontSize: '0.8rem',
    color: 'var(--color-text-secondary)',
    textTransform: 'uppercase',
    marginBottom: '16px',
    letterSpacing: '1px',
  }

  const linkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    marginBottom: '10px',
    borderRadius: '10px',
    textDecoration: 'none',
    color: isActive ? '#ffffff' : 'var(--color-text)',
    background: isActive
      ? 'var(--color-primary)'
      : 'transparent',
    transition: '0.3s',
    fontWeight: 500,
  })

  return (
    <aside style={sidebarStyle}>

      <h3 style={headingStyle}>
        Navigation
      </h3>

      {/* ================= STUDENT ================= */}

      {user?.role === 'student' && (
        <>

          <NavLink
            to={current.dashboard}
            style={linkStyle}
          >
            <FiHome />
            Dashboard
          </NavLink>

          <NavLink
            to={current.risk}
            style={linkStyle}
          >
            <FiAlertTriangle />
            AI Risk Analysis
          </NavLink>

          <NavLink
            to={current.academics}
            style={linkStyle}
          >
            <FiBarChart2 />
            My Academics
          </NavLink>

          <NavLink
            to={current.profile}
            style={linkStyle}
          >
            <FiUser />
            Profile
          </NavLink>

          <NavLink
            to={current.settings}
            style={linkStyle}
          >
            <FiSettings />
            Settings
          </NavLink>

        </>
      )}

      {/* ================= COUNSELOR ================= */}

      {user?.role === 'counselor' && (
        <>

          <NavLink
            to={current.dashboard}
            style={linkStyle}
          >
            <FiHome />
            Dashboard
          </NavLink>

          <NavLink
            to={current.risk}
            style={linkStyle}
          >
            <FiAlertTriangle />
            Risk Analysis
          </NavLink>

          <NavLink
            to={current.students}
            style={linkStyle}
          >
            <FiUsers />
            Students
          </NavLink>

          <NavLink
            to={current.profile}
            style={linkStyle}
          >
            <FiUser />
            Profile
          </NavLink>

          <NavLink
            to={current.settings}
            style={linkStyle}
          >
            <FiSettings />
            Settings
          </NavLink>

        </>
      )}

            {/* ================= ADMIN ================= */}

      {user?.role === 'admin' && (
        <>

          <NavLink
            to={current.dashboard}
            style={linkStyle}
          >
            <FiHome />
            Dashboard
          </NavLink>

          <NavLink
            to={current.risk}
            style={linkStyle}
          >
            <FiAlertTriangle />
            Risk Analysis
          </NavLink>

          <NavLink
            to={current.students}
            style={linkStyle}
          >
            <FiUsers />
            Students
          </NavLink>

          {/* Analytics page can be added later */}

          <NavLink
            to={current.dashboard}
            style={linkStyle}
          >
            <FiBarChart2 />
            Analytics
          </NavLink>

          <NavLink
            to={current.profile}
            style={linkStyle}
          >
            <FiUser />
            Profile
          </NavLink>

          <NavLink
            to={current.settings}
            style={linkStyle}
          >
            <FiSettings />
            Settings
          </NavLink>

        </>
      )}

      <div
        style={{
          marginTop: '40px',
          borderTop: '1px solid var(--color-border)',
          paddingTop: '20px',
        }}
      >

        <button
          onClick={handleLogout}
          className="btn btn--secondary"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
          }}
        >
          <FiLogOut />
          Logout
        </button>

      </div>

    </aside>
  )
}

export default Sidebar