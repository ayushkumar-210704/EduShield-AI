const Student = require('../models/Student')
const Counselor = require('../models/Counselor')
const Admin = require('../models/Admin')

const roleModels = {
  student: Student,
  counselor: Counselor,
  admin: Admin,
}

// Fields that can never be changed through the general profile update route
const restrictedFields = [
  'password',
  'email',
  'role',
  '_id',
  'employeeId',
  'rollNumber',
]

// @desc    Update my own profile
// @route   PUT /api/profile/me
const updateMyProfile = async (req, res) => {
  try {
    const Model = roleModels[req.user.role]

    const updates = { ...req.body }
    restrictedFields.forEach((field) => delete updates[field])

    const user = await Model.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    })

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    res.status(200).json({
      success: true,
      user,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Change my own password
// @route   PUT /api/profile/change-password
const changeMyPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current and new password are required',
      })
    }

    const Model = roleModels[req.user.role]
    const user = await Model.findById(req.user.id).select('+password')

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      })
    }

    const isMatch = await user.comparePassword(currentPassword)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect',
      })
    }

    user.password = newPassword
    await user.save()

    res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = { updateMyProfile, changeMyPassword }