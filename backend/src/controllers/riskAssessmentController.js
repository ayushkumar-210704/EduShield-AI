const RiskAssessment = require('../models/RiskAssessment')

// @desc    Create a new risk assessment
// @route   POST /api/risk-assessments
const createRiskAssessment = async (req, res) => {
  try {
    const assessment = await RiskAssessment.create(req.body)

    res.status(201).json({
      success: true,
      assessment,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get full assessment history for a student
// @route   GET /api/risk-assessments/student/:studentId
const getAssessmentsByStudent = async (req, res) => {
  try {
    if (req.user.role === 'student' && req.user.id !== req.params.studentId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view this data',
      })
    }

    const assessments = await RiskAssessment.find({
      student: req.params.studentId,
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: assessments.length,
      assessments,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get the most recent assessment for a student
// @route   GET /api/risk-assessments/student/:studentId/latest
const getLatestAssessment = async (req, res) => {
  try {
    if (req.user.role === 'student' && req.user.id !== req.params.studentId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view this data',
      })
    }

    const assessment = await RiskAssessment.findOne({
      student: req.params.studentId,
    }).sort({ createdAt: -1 })

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'No risk assessment found for this student',
      })
    }

    res.status(200).json({
      success: true,
      assessment,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get the latest assessment for every student (for dashboards/analytics)
// @route   GET /api/risk-assessments/latest-all
const getLatestAssessmentsForAll = async (req, res) => {
  try {
    const assessments = await RiskAssessment.aggregate([
      { $sort: { student: 1, createdAt: -1 } },
      {
        $group: {
          _id: '$student',
          assessment: { $first: '$$ROOT' },
        },
      },
      { $replaceRoot: { newRoot: '$assessment' } },
    ])

    await RiskAssessment.populate(assessments, {
      path: 'student',
      select: 'name rollNumber department attendance cgpa assignedCounselor',
      populate: { path: 'department', select: 'name code' },
    })

    res.status(200).json({
      success: true,
      count: assessments.length,
      assessments,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Delete a risk assessment
// @route   DELETE /api/risk-assessments/:id
const deleteRiskAssessment = async (req, res) => {
  try {
    const assessment = await RiskAssessment.findByIdAndDelete(req.params.id)

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Risk assessment not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Risk assessment deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createRiskAssessment,
  getAssessmentsByStudent,
  getLatestAssessment,
  getLatestAssessmentsForAll,
  deleteRiskAssessment,
}