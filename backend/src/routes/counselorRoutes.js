const express = require('express')
const {
  getAllCounselors,
  getCounselorById,
  createCounselor,
  updateCounselor,
  deleteCounselor,
} = require('../controllers/counselorController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/', protect, authorize('admin'), getAllCounselors)
router.get('/:id', protect, authorize('admin'), getCounselorById)
router.post('/', protect, authorize('admin'), createCounselor)
router.put('/:id', protect, authorize('admin'), updateCounselor)
router.delete('/:id', protect, authorize('admin'), deleteCounselor)

module.exports = router