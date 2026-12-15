const express = require('express')
const { runAssessment, assessAllStudents } = require('../controllers/aiController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.post(
  '/assess/:studentId',
  protect,
  authorize('admin', 'counselor'),
  runAssessment
)
router.post('/assess-all', protect, authorize('admin'), assessAllStudents)

module.exports = router