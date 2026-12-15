import React from 'react'

const SemesterPerformanceChart = () => {
  const semesters = [
    { semester: 'Sem 1', cgpa: 7.2 },
    { semester: 'Sem 2', cgpa: 7.5 },
    { semester: 'Sem 3', cgpa: 7.8 },
    { semester: 'Sem 4', cgpa: 8.0 },
    { semester: 'Sem 5', cgpa: 8.2 },
    { semester: 'Sem 6', cgpa: 8.4 },
  ]

  return (
    <div
      style={{
        padding: '20px',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        background: 'var(--color-bg-secondary)',
      }}
    >
      <h3 style={{ marginBottom: '20px' }}>
        Semester Performance
      </h3>

      {semesters.map((item) => (
        <div
          key={item.semester}
          style={{ marginBottom: '16px' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '6px',
            }}
          >
            <span>{item.semester}</span>
            <strong>{item.cgpa}</strong>
          </div>

          <div
            style={{
              height: '10px',
              background: '#E5E7EB',
              borderRadius: '10px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${(item.cgpa / 10) * 100}%`,
                height: '100%',
                background: '#6366F1',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default SemesterPerformanceChart