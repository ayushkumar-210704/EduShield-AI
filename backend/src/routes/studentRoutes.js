const express = require('express')
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController')
const { protect, authorize } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/', protect, authorize('admin', 'counselor'), getAllStudents)
router.get('/:id', protect, authorize('admin', 'counselor'), getStudentById)
router.post('/', protect, authorize('admin'), createStudent)
router.put('/:id', protect, authorize('admin'), updateStudent)
router.delete('/:id', protect, authorize('admin'), deleteStudent)

module.exports = router