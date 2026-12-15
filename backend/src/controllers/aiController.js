const Student = require('../models/Student')
const RiskAssessment = require('../models/RiskAssessment')
const { calculateRisk } = require('../utils/riskEngine')

// Shared helper: computes risk and saves a RiskAssessment for one student.
// Used by both the single-student and bulk assessment routes below,
// so the two never drift apart from each other.
const createAssessmentForStudent = async (student) => {
  const result = calculateRisk(student)

  const assessment = await RiskAssessment.create({
    student: student._id,
    riskScore: result.riskScore,
    riskLevel: result.riskLevel,
    academicRisk: result.academicRisk,
    attendanceRisk: result.attendanceRisk,
    reason: result.insights[0] || 'AI-generated assessment',
    source: 'AI',
    riskFactors: [
      {
        factor: 'Attendance',
        score: Math.round(100 - result.attendanceRiskScore),
        risk: result.attendanceRisk,
        description: `Attendance recorded at ${student.attendance}%.`,
      },
      {
        factor: 'Academic Performance',
        score: Math.round(100 - result.academicRiskScore),
        risk: result.academicRisk,
        description: `CGPA recorded at ${student.cgpa}.`,
      },
    ],
  })

  return { assessment, result }
}

// @desc    Run an AI risk assessment for one student and save the result
// @route   POST /api/ai/assess/:studentId
const runAssessment = async (req, res) => {
  try {
    const student = await Student.findById(req.params.studentId)

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      })
    }

    const { assessment, result } = await createAssessmentForStudent(student)

    res.status(201).json({
      success: true,
      confidence: result.confidence,
      insights: result.insights,
      recommendations: result.recommendations,
      assessment,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Run an AI risk assessment for every student
// @route   POST /api/ai/assess-all
const assessAllStudents = async (req, res) => {
  try {
    const students = await Student.find()

    const summary = { totalAssessed: 0, low: 0, medium: 0, high: 0 }
    const highRiskStudents = []

    for (const student of students) {
      const { result } = await createAssessmentForStudent(student)

      summary.totalAssessed += 1
      if (result.riskLevel === 'Low') summary.low += 1
      if (result.riskLevel === 'Medium') summary.medium += 1
      if (result.riskLevel === 'High') summary.high += 1

      if (result.riskLevel === 'High') {
        highRiskStudents.push({
          id: student._id,
          name: student.name,
          riskScore: result.riskScore,
        })
      }
    }

    res.status(201).json({
      success: true,
      summary,
      highRiskStudents,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = { runAssessment, assessAllStudents }