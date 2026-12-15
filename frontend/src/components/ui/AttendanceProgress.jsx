const AttendanceProgress = ({ attendance = 0 }) => {
  const getColor = () => {
    if (attendance >= 85) return '#10B981'
    if (attendance >= 75) return '#3B82F6'
    if (attendance >= 65) return '#F59E0B'
    return '#EF4444'
  }

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}
      >
        <span
          style={{
            fontWeight: '600',
            color: 'var(--color-text)',
          }}
        >
          Attendance
        </span>

        <span
          style={{
            color: getColor(),
            fontWeight: '700',
          }}
        >
          {attendance}%
        </span>
      </div>

      <div
        style={{
          width: '100%',
          height: '10px',
          background: '#E5E7EB',
          borderRadius: '999px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${attendance}%`,
            height: '100%',
            background: getColor(),
            borderRadius: '999px',
            transition: 'width 0.4s ease',
          }}
        />
      </div>
    </div>
  )
}

export default AttendanceProgress