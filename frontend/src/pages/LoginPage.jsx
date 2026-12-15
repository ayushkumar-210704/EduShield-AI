import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FiShield,
  FiMail,
  FiLock,
  FiArrowRight,
  FiCheckCircle,
} from 'react-icons/fi'

import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student',
  })

  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleRoleChange = (role) => {
    setFormData({
      ...formData,
      role,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login(formData.email, formData.password, formData.role)

      if (formData.role === 'student') {
        navigate('/student-dashboard')
      } else if (formData.role === 'counselor') {
        navigate('/counselor-dashboard')
      } else {
        navigate('/admin-dashboard')
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Login failed. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'var(--color-bg)',
        padding: '40px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1280px',
          minHeight: '640px',
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          background: 'var(--color-surface)',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,.12)',
        }}
      >

        {/* LEFT PANEL */}

        <div
          style={{
            background:
              'linear-gradient(135deg,#6C63FF,#4F46E5)',
            color: 'white',
            padding: '70px 60px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >

          <div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '50px',
              }}
            >
              <FiShield size={42} />

              <div>

                <h1
                  style={{
                    margin: 0,
                    fontSize: '34px',
                    fontWeight: 700,
                  }}
                >
                  EduShield AI
                </h1>

                <p
                  style={{
                    color: 'rgba(255,255,255,.75)',
                    marginTop: '6px',
                  }}
                >
                  Smart Student Wellbeing Platform
                </p>

              </div>

            </div>

            <h2
              style={{
                fontSize: '38px',
                lineHeight: '1.2',
                marginBottom: '25px',
              }}
            >
              Empowering
              <br />
              Students Through
              <br />
              AI & Analytics
            </h2>

            <p
              style={{
                fontSize: '17px',
                lineHeight: '1.8',
                color: 'rgba(255,255,255,.88)',
                maxWidth: '420px',
              }}
            >
              Predict academic risks, monitor student
              wellbeing, support counselors and help
              institutions make better decisions using
              real-time AI powered insights.
            </p>

          </div>

          <div>

            {[
              'AI Risk Prediction',
              'Smart Counseling Support',
              'Attendance Analytics',
              'Student Wellbeing Monitoring',
            ].map((item) => (

              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  marginBottom: '18px',
                  fontSize: '16px',
                }}
              >
                <FiCheckCircle size={20} />
                <span>{item}</span>
              </div>

            ))}

            <div
              style={{
                marginTop: '40px',
                paddingTop: '30px',
                borderTop: '1px solid rgba(255,255,255,.2)',
                opacity: '.95',
                lineHeight: '1.8',
                fontSize: '15px',
              }}
            >
              "Supporting every student through intelligent
              insights and timely intervention."
            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div
          style={{
            padding: '60px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >

          <h1
            style={{
              marginBottom: '10px',
              fontSize: '34px',
              color: 'var(--color-text)',
            }}
          >
            Welcome Back 👋
          </h1>

          <p
            style={{
              color: 'var(--color-text-secondary)',
              marginBottom: '35px',
            }}
          >
            Sign in to continue to EduShield AI
          </p>

          <form onSubmit={handleSubmit}>

            {error && (
              <div
                style={{
                  marginBottom: '22px',
                  padding: '14px 16px',
                  borderRadius: '10px',
                  background: 'rgba(239,68,68,.10)',
                  color: '#EF4444',
                  fontSize: '14px',
                }}
              >
                {error}
              </div>
            )}

            {/* EMAIL */}

            <div style={{ marginBottom: '22px' }}>

              <label
                style={{
                  display: 'block',
                  marginBottom: '10px',
                  fontWeight: '600',
                  color: 'var(--color-text)',
                }}
              >
                Email Address
              </label>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  transition: '.25s',
                }}
              >
                <FiMail color="#6C63FF" />

                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input"
                  style={{
                    border: 'none',
                    boxShadow: 'none',
                    width: '100%',
                    marginLeft: '10px',
                    background: 'transparent',
                    color: 'var(--color-text)',
                  }}
                />
              </div>

            </div>

            {/* PASSWORD */}

            <div style={{ marginBottom: '28px' }}>

              <label
                style={{
                  display: 'block',
                  marginBottom: '10px',
                  fontWeight: '600',
                  color: 'var(--color-text)',
                }}
              >
                Password
              </label>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  transition: '.25s',
                }}
              >
                <FiLock color="#6C63FF" />

                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="input"
                  style={{
                    border: 'none',
                    boxShadow: 'none',
                    width: '100%',
                    marginLeft: '10px',
                    background: 'transparent',
                    color: 'var(--color-text)',
                  }}
                />
              </div>

            </div>

            {/* ROLE */}

            <div style={{ marginBottom: '30px' }}>

              <label
                style={{
                  display: 'block',
                  marginBottom: '14px',
                  fontWeight: 600,
                  color: 'var(--color-text)',
                }}
              >
                Login As
              </label>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3,1fr)',
                  gap: '12px',
                }}
              >

                {[
                  {
                    key: 'student',
                    label: 'Student',
                    icon: '🎓',
                  },
                  {
                    key: 'counselor',
                    label: 'Counselor',
                    icon: '🩺',
                  },
                  {
                    key: 'admin',
                    label: 'Admin',
                    icon: '🛡️',
                  },
                ].map((role) => (

                  <div
                    key={role.key}
                    onClick={() => handleRoleChange(role.key)}
                    style={{
                      cursor: 'pointer',
                      padding: '18px',
                      borderRadius: '14px',
                      textAlign: 'center',
                      border:
                        formData.role === role.key
                          ? '2px solid #6C63FF'
                          : '1px solid var(--color-border)',
                      background:
                        formData.role === role.key
                          ? 'rgba(108,99,255,.10)'
                          : 'var(--color-card)',
                      transform:
                        formData.role === role.key
                          ? 'translateY(-3px)'
                          : 'none',
                      transition: 'all .25s ease',
                    }}
                  >

                    <div
                      style={{
                        fontSize: '28px',
                        marginBottom: '10px',
                      }}
                    >
                      {role.icon}
                    </div>

                    <div
                      style={{
                        fontWeight: 600,
                        color: 'var(--color-text)',
                      }}
                    >
                      {role.label}
                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* BUTTONS */}
                        <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
              style={{
                width: '100%',
                height: '54px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '10px',
                borderRadius: '12px',
                fontSize: '16px',
              }}
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
              <FiArrowRight />
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => navigate('/')}
              style={{
                width: '100%',
                marginTop: '14px',
                height: '50px',
                borderRadius: '12px',
              }}
            >
              ← Back to Home
            </button>

          </form>

          {/* Need Help? */}

          <div
            style={{
              marginTop: '36px',
              padding: '24px',
              borderRadius: '18px',
              background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border)',
            }}
          >

            <h3
              style={{
                marginBottom: '22px',
                color: 'var(--color-text)',
              }}
            >
              Need Help?
            </h3>

            <div
              style={{
                display: 'flex',
                gap: '14px',
                marginBottom: '20px',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontSize: '22px' }}>🎓</span>

              <div>

                <div
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginBottom: '4px',
                  }}
                >
                  Students
                </div>

                <div
                  style={{
                    color: 'var(--color-text-secondary)',
                    lineHeight: '1.6',
                  }}
                >
                  Use your institute email and password to sign in.
                </div>

              </div>

            </div>

            <div
              style={{
                display: 'flex',
                gap: '14px',
                marginBottom: '20px',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontSize: '22px' }}>🩺</span>

              <div>

                <div
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginBottom: '4px',
                  }}
                >
                  Counselors
                </div>

                <div
                  style={{
                    color: 'var(--color-text-secondary)',
                    lineHeight: '1.6',
                  }}
                >
                  Contact the system administrator to receive your account.
                </div>

              </div>

            </div>

            <div
              style={{
                display: 'flex',
                gap: '14px',
                marginBottom: '24px',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontSize: '22px' }}>🛡️</span>

              <div>

                <div
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginBottom: '4px',
                  }}
                >
                  Administrators
                </div>

                <div
                  style={{
                    color: 'var(--color-text-secondary)',
                    lineHeight: '1.6',
                  }}
                >
                  Access is restricted to authorized institutional personnel.
                </div>

              </div>

            </div>

            <div
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: '18px',
              }}
            >

              <div
                style={{
                  fontWeight: 600,
                  color: 'var(--color-text)',
                  marginBottom: '6px',
                }}
              >
                Forgot your password?
              </div>

              <div
                style={{
                  color: 'var(--color-text-secondary)',
                  lineHeight: '1.6',
                }}
              >
                Please contact your institution administrator to reset your credentials.
              </div>

            </div>

          </div>

          <div
            style={{
              marginTop: '24px',
              textAlign: 'center',
              fontSize: '14px',
              color: 'var(--color-text-secondary)',
            }}
          >
            Need help?{' '}
            <Link
              to="/about"
              style={{
                color: '#6C63FF',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Learn more about EduShield AI
            </Link>
          </div>

        </div>

      </div>

    </div>
  )
}

export default LoginPage