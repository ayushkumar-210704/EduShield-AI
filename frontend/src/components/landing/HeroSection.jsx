import { Link } from 'react-router-dom'
import { FiArrowRight, FiShield } from 'react-icons/fi'

const HeroSection = () => (
  <section
    style={{
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'center',
      padding: 'var(--space-20) 0',
      background:
        'radial-gradient(ellipse at 60% 0%, rgba(37,99,235,0.12) 0%, transparent 60%)',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    {/* Background Glow */}
    <div
      style={{
        position: 'absolute',
        width: 450,
        height: 450,
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)',
        bottom: -120,
        left: -120,
        pointerEvents: 'none',
      }}
    />

    <div
      className="container"
      style={{
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--space-16)',
          alignItems: 'center',
        }}
      >
        {/* LEFT SIDE */}

        <div className="animate-fade-up">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 16px',
              borderRadius: '999px',
              background: 'rgba(37,99,235,.12)',
              border: '1px solid rgba(37,99,235,.25)',
              color: 'var(--color-primary)',
              fontWeight: 600,
              marginBottom: 'var(--space-6)',
            }}
          >
            <FiShield />
            AI Powered Student Wellbeing
          </div>

          <h1
            style={{
              fontSize: 'clamp(3rem,5vw,4.8rem)',
              marginBottom: 'var(--space-6)',
              lineHeight: 1.08,
              maxWidth: '650px',
            }}
          >
            AI-Powered
            <span className="gradient-text">
              {' '}
              Student Success
            </span>
            <br />
            Starts Here
          </h1>

          <p
            style={{
              fontSize: 'var(--text-lg)',
              marginBottom: 'var(--space-8)',
              maxWidth: 560,
              lineHeight: 1.8,
            }}
          >
            EduShield AI predicts academic, emotional and attendance risks
            before they become serious, empowering counselors and institutions
            to deliver timely interventions and improve student success.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 'var(--space-4)',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/login">
              <button className="btn btn--primary btn--lg">
                Get Started
                <FiArrowRight />
              </button>
            </Link>

            <Link to="/risk-analysis">
              <button className="btn btn--secondary btn--lg">
                View Demo
              </button>
            </Link>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 'var(--space-8)',
              marginTop: 'var(--space-10)',
              flexWrap: 'wrap',
            }}
          >
            {[
              ['5000+', 'Students Protected'],
              ['96%', 'Prediction Accuracy'],
              ['50+', 'Institutions'],
            ].map(([number, label]) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: 'var(--text-2xl)',
                    fontWeight: 800,
                    color: 'var(--color-primary)',
                  }}
                >
                  {number}
                </div>

                <div
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 430,
              height: 430,
              background:
                'radial-gradient(circle at 50% 50%, rgba(37,99,235,.12) 0%, transparent 70%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'float 4s ease-in-out infinite',
            }}
          >
            <div
              style={{
                background: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-strong)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-6)',
                width: 350,
                boxShadow:
                  '0 25px 70px rgba(37,99,235,.18)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 'var(--space-5)',
                }}
              >
                <FiShield
                  size={22}
                  style={{
                    color: 'var(--color-primary)',
                  }}
                />

                <strong>EduShield AI</strong>
              </div>

              <div
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-primary)',
                  marginBottom: 'var(--space-5)',
                  fontWeight: 600,
                }}
              >
                Live Student Risk Dashboard
              </div>

              {[
                ['Attendance', '82%', '#22C55E'],
                ['CGPA', '8.10', '#2563EB'],
                ['Risk Level', 'Low (18%)', '#22C55E'],
                ['Counselling', 'Scheduled', '#F59E0B'],
              ].map(([label, value, color]) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <span>{label}</span>

                  <span
                    style={{
                      color,
                      fontWeight: 700,
                    }}
                  >
                    {value}
                  </span>
                </div>
              ))}

              <div
                style={{
                  marginTop: 'var(--space-5)',
                  padding: '14px',
                  background: 'rgba(37,99,235,.08)',
                  borderRadius: '12px',
                  textAlign: 'center',
                  color: '#2563EB',
                  fontWeight: 700,
                }}
              >
                🤖 AI Recommendation Ready
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default HeroSection