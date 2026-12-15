const express = require('express')
const {
  updateMyProfile,
  changeMyPassword,
} = require('../controllers/profileController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.put('/me', protect, updateMyProfile)
router.put('/change-password', protect, changeMyPassword)

module.exports = router