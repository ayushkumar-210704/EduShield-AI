// Rule-based risk engine.
// Pure function: no database or network calls here, only math.
// This isolation is intentional — if this ever gets replaced by a
// trained statistical model, only this file needs to change.

const scoreToLevel = (score) => {
  if (score < 35) return 'Low'
  if (score < 65) return 'Medium'
  return 'High'
}

const calculateAttendanceRisk = (attendance) => {
  const a = typeof attendance === 'number' ? attendance : 0

  if (a >= 85) return 0
  if (a >= 75) return ((85 - a) / 10) * 40
  if (a >= 65) return 40 + ((75 - a) / 10) * 30
  return Math.min(100, 70 + ((65 - a) / 65) * 30)
}

const calculateAcademicRisk = (cgpa) => {
  const c = typeof cgpa === 'number' ? cgpa : 0

  if (c >= 7.5) return 0
  if (c >= 6.5) return (7.5 - c) * 35
  if (c >= 5.5) return 35 + (6.5 - c) * 35
  return Math.min(100, 70 + ((5.5 - c) / 5.5) * 30)
}

const calculateRisk = (student) => {
  const attendanceRiskScore = calculateAttendanceRisk(student.attendance)
  const academicRiskScore = calculateAcademicRisk(student.cgpa)

  const riskScore = Math.round(
    attendanceRiskScore * 0.6 + academicRiskScore * 0.4
  )
  const riskLevel = scoreToLevel(riskScore)

  const attendanceRisk = scoreToLevel(attendanceRiskScore)
  const academicRisk = scoreToLevel(academicRiskScore)

  const hasAttendance = student.attendance > 0
  const hasCgpa = student.cgpa > 0

  let confidence = 'Low'
  if (hasAttendance && hasCgpa) confidence = 'High'
  else if (hasAttendance || hasCgpa) confidence = 'Medium'

  const insights = []
  const recommendations = []

  if (attendanceRiskScore > 50) {
    insights.push(
      'Attendance is significantly below the recommended threshold.'
    )
    recommendations.push(
      'Schedule an attendance improvement discussion and notify guardians if the trend continues.'
    )
  }

  if (academicRiskScore > 50) {
    insights.push('Academic performance (CGPA) is below expected levels.')
    recommendations.push(
      'Recommend academic support sessions or peer tutoring.'
    )
  }

  if (riskScore < 35) {
    insights.push('Student is performing well across tracked indicators.')
    recommendations.push(
      'Continue routine monitoring; no immediate action required.'
    )
  }

  return {
    riskScore,
    riskLevel,
    attendanceRiskScore: Math.round(attendanceRiskScore),
    academicRiskScore: Math.round(academicRiskScore),
    attendanceRisk,
    academicRisk,
    confidence,
    insights,
    recommendations,
  }
}

module.exports = { calculateRisk }