const StatCard = ({
  title,
  value,
  color = 'var(--color-primary)',
  icon,
}) => {
  return (
    <div
      className="card card--hover"
      style={{
        padding: '25px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <div
          style={{
            fontSize: '1rem',
            color: 'var(--color-text-secondary)',
            fontWeight: 600,
          }}
        >
          {title}
        </div>

        <div
          style={{
            width: 55,
            height: 55,
            borderRadius: '14px',
            background: `${color}22`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '1.5rem',
          }}
        >
          {icon}
        </div>
      </div>

      <div
        style={{
          fontSize: '2rem',
          fontWeight: 700,
        }}
      >
        {value}
      </div>
    </div>
  )
}

export default StatCard