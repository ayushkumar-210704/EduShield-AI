const express = require('express')
const {
  getAllDepartments,
  createDepartment,
} = require('../controllers/departmentController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/', protect, getAllDepartments)
router.post('/', protect, authorize('admin'), createDepartment)

module.exports = router
