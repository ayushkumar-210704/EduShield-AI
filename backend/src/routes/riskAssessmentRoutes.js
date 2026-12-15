const express = require('express')
const {
  createRiskAssessment,
  getAssessmentsByStudent,
  getLatestAssessment,
  getLatestAssessmentsForAll,
  deleteRiskAssessment,
} = require('../controllers/riskAssessmentController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', protect, authorize('admin', 'counselor'), createRiskAssessment)
router.get(
  '/latest-all',
  protect,
  authorize('admin', 'counselor'),
  getLatestAssessmentsForAll
)
router.get('/student/:studentId', protect, getAssessmentsByStudent)
router.get('/student/:studentId/latest', protect, getLatestAssessment)
router.delete('/:id', protect, authorize('admin'), deleteRiskAssessment)

module.exports = router