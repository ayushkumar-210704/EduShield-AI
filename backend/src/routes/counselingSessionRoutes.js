const express = require('express')
const {
  createSession,
  getSessionsByStudent,
  getSessionsByCounselor,
  updateSession,
  deleteSession,
} = require('../controllers/counselingSessionController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', protect, authorize('admin', 'counselor'), createSession)
router.get('/student/:studentId', protect, getSessionsByStudent)
router.get(
  '/counselor/:counselorId',
  protect,
  authorize('admin', 'counselor'),
  getSessionsByCounselor
)
router.put('/:id', protect, authorize('admin', 'counselor'), updateSession)
router.delete('/:id', protect, authorize('admin', 'counselor'), deleteSession)

module.exports = router