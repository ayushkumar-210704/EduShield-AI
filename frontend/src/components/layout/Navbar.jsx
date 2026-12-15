import { Link, NavLink, useNavigate } from 'react-router-dom'
import { HashLink } from 'react-router-hash-link'
import { FiShield, FiMenu, FiX } from 'react-icons/fi'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'

const Navbar = () => {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const goToDashboard = () => {
  if (!user) return

  switch (user.role) {
    case 'student':
      navigate('/student-dashboard')
      break

    case 'counselor':
      navigate('/counselor-dashboard')
      break

    case 'admin':
      navigate('/admin-dashboard')
      break

    default:
      navigate('/')
  }
}

  // Logout handler
  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <nav className="navbar">

      {/* Logo */}
      <HashLink smooth to="/#top" className="navbar__logo">
        <FiShield className="navbar__logo-icon" />
        <span>
          EduShield <span className="gradient-text">AI</span>
        </span>
      </HashLink>

      {/* Navigation */}
      <ul className="navbar__links">

        <li>
          <HashLink
            smooth
            to="/#top"
            className="navbar__link"
          >
            Home
          </HashLink>
        </li>

        {user && (
         <li>
           <button
             onClick={goToDashboard}
             className="navbar__link"
             style={{
               background: 'none',
               border: 'none',
               cursor: 'pointer',
               color: 'inherit',
               font: 'inherit',
             }}
           >
             Dashboard
           </button>
         </li>
       )}

        <li>
          <HashLink
            smooth
            to="/#features"
            className="navbar__link"
          >
            Features
          </HashLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'active' : ''}`
            }
          >
            About
          </NavLink>
        </li>

      </ul>

      {/* Right Side */}
      <div className="navbar__actions">

        {user ? (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>

            <Link to="/login">
              <Button variant="primary" size="sm">
                Get Started
              </Button>
            </Link>
          </>
        )}

        <ThemeToggle />
      </div>

      {/* Mobile Menu Button */}
      <button
        className="navbar__hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: 'var(--color-text)',
          fontSize: '1.5rem',
          cursor: 'pointer',
        }}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

    </nav>
  )
}

export default Navbar