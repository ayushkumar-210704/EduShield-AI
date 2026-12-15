const express = require('express')
const {
  createReport,
  getAllReports,
  getReportById,
  deleteReport,
} = require('../controllers/reportController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', protect, authorize('admin'), createReport)
router.get('/', protect, authorize('admin'), getAllReports)
router.get('/:id', protect, authorize('admin'), getReportById)
router.delete('/:id', protect, authorize('admin'), deleteReport)

module.exports = router