import { Link } from 'react-router-dom'
import { HashLink } from 'react-router-hash-link'
import { FiShield, FiGithub, FiTwitter } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

const Footer = () => {
  const { user } = useAuth()

  return (
    <footer
      style={{
        background: 'var(--color-bg-secondary)',
        borderTop: '1px solid var(--color-border)',
        padding: 'var(--space-12) 0 var(--space-8)',
      }}
    >
      <div className="container">

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))',
            gap: 'var(--space-10)',
            marginBottom: 'var(--space-10)',
          }}
        >

          {/* Logo */}
          <div>

            <HashLink
              smooth
              to="/#top"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontWeight: 800,
                fontSize: 'var(--text-xl)',
                marginBottom: 'var(--space-3)',
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <FiShield
                style={{
                  color: 'var(--color-primary)',
                }}
              />

              <span>
                EduShield <span className="gradient-text">AI</span>
              </span>

            </HashLink>

            <p
              style={{
                fontSize: 'var(--text-sm)',
                lineHeight: 1.7,
              }}
            >
              AI-powered student wellbeing and risk prediction platform helping
              schools and universities identify at-risk students early and
              provide timely interventions.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h4
              style={{
                marginBottom: 'var(--space-4)',
                fontSize: 'var(--text-sm)',
                fontWeight: 700,
                color: 'var(--color-text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Quick Links
            </h4>

            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)',
                listStyle: 'none',
                padding: 0,
                margin: 0,
              }}
            >

              <li>
                <HashLink smooth to="/#top">
                  Home
                </HashLink>
              </li>

              <li>
                <HashLink smooth to="/#features">
                  Features
                </HashLink>
              </li>

              <li>
                <Link to="/about">
                  About
                </Link>
              </li>

              {!user && (
                <>
                  <li>
                    <Link to="/login">
                      Login
                    </Link>
                  </li>

                  <li>
                    <Link to="/login">
                      Dashboard
                    </Link>
                  </li>
                </>
              )}

            </ul>

          </div>

          {/* Mission */}
          <div>

            <h4
              style={{
                marginBottom: 'var(--space-4)',
                fontSize: 'var(--text-sm)',
                fontWeight: 700,
                color: 'var(--color-text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Our Mission
            </h4>

            <p
              style={{
                fontSize: 'var(--text-sm)',
                lineHeight: 1.7,
              }}
            >
              Empower educational institutions with AI-driven insights that
              improve academic performance, student wellbeing, and timely
              counselor support.
            </p>

          </div>

        </div>

        {/* Bottom Footer */}
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'var(--space-6)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
          }}
        >

          <p
            style={{
              fontSize: 'var(--text-sm)',
            }}
          >
            © 2026 EduShield AI. Built for smarter and safer education.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 'var(--space-4)',
              fontSize: '1.2rem',
            }}
          >

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--color-text-secondary)',
              }}
            >
              <FiGithub />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--color-text-secondary)',
              }}
            >
              <FiTwitter />
            </a>

          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer