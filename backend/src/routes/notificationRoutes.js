const express = require('express')
const {
  createNotification,
  getMyNotifications,
  markAsRead,
  deleteNotification,
} = require('../controllers/notificationController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', protect, authorize('admin', 'counselor'), createNotification)
router.get('/me', protect, getMyNotifications)
router.put('/:id/read', protect, markAsRead)
router.delete('/:id', protect, deleteNotification)

module.exports = router