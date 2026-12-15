const features = [
  {
    title: 'Early Risk Detection',
    description:
      'Identify students who may require academic, emotional, or behavioural support before problems become critical.',
    icon: '🎯',
  },
  {
    title: 'AI-Powered Analytics',
    description:
      'Analyze attendance, academic performance, and behavioural patterns to generate meaningful insights.',
    icon: '🤖',
  },
  {
    title: 'Secure Student Data',
    description:
      'Protect confidential student information with role-based access and secure data management.',
    icon: '🔒',
  },
]

const WhyChooseUs = () => (
  <section
    className="section"
    style={{ background: 'var(--color-bg-secondary)' }}
  >
    <div className="container">
      <h2 className="section-title">
        Why Choose <span className="gradient-text">EduShield AI</span>?
      </h2>

      <p className="section-subtitle">
        A smart platform designed to help educational institutions identify,
        monitor, and support students through AI-driven insights.
      </p>

      <div className="grid-3">
        {features.map((item) => (
          <div
            key={item.title}
            className="card card--hover"
            style={{
              textAlign: 'center',
              padding: 'var(--space-8)',
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                margin: '0 auto var(--space-5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--color-primary-glow)',
                fontSize: '2rem',
                border: '1px solid var(--color-border-strong)',
              }}
            >
              {item.icon}
            </div>

            <h3
              style={{
                fontSize: 'var(--text-xl)',
                marginBottom: 'var(--space-3)',
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: 'var(--text-sm)',
                lineHeight: 1.8,
              }}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default WhyChooseUs