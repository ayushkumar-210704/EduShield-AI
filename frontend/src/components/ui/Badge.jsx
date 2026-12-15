const colors = {
  high: {
    background: '#FEE2E2',
    color: '#DC2626',
  },
  medium: {
    background: '#FEF3C7',
    color: '#D97706',
  },
  low: {
    background: '#DCFCE7',
    color: '#16A34A',
  },
  active: {
    background: '#DBEAFE',
    color: '#2563EB',
  },
}

const Badge = ({ children, type = 'active' }) => {
  const style = colors[type] || colors.active

  return (
    <span
      style={{
        padding: '6px 12px',
        borderRadius: '999px',
        fontSize: '0.8rem',
        fontWeight: 600,
        background: style.background,
        color: style.color,
      }}
    >
      {children}
    </span>
  )
}

export default Badge