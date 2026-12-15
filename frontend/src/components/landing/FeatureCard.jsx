const FeatureCard = ({
  icon,
  title,
  description,
  color = 'var(--color-primary)',
}) => (
  <div
    className="card card--hover"
    style={{
      textAlign: 'center',
      padding: 'var(--space-8)',
      height: '100%',
    }}
  >
    <div
      style={{
        width: 72,
        height: 72,
        borderRadius: '20px',
        background: `${color}22`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        margin: '0 auto var(--space-5)',
        border: `1px solid ${color}44`,
      }}
    >
      {icon}
    </div>

    <h3
      style={{
        fontSize: 'var(--text-lg)',
        marginBottom: 'var(--space-3)',
      }}
    >
      {title}
    </h3>

    <p
      style={{
        fontSize: 'var(--text-sm)',
        lineHeight: 1.8,
      }}
    >
      {description}
    </p>
  </div>
)

export default FeatureCard