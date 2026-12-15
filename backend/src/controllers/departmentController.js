const Department = require('../models/Department')

// @desc    Get all departments
// @route   GET /api/departments
const getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({ name: 1 })

    res.status(200).json({
      success: true,
      count: departments.length,
      departments,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Create a new department
// @route   POST /api/departments
const createDepartment = async (req, res) => {
  try {
    const department = await Department.create(req.body)

    res.status(201).json({
      success: true,
      department,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = { getAllDepartments, createDepartment }
