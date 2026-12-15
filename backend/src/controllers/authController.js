const Student = require('../models/Student')
const Counselor = require('../models/Counselor')
const Admin = require('../models/Admin')
const generateToken = require('../utils/generateToken')

const roleModels = {
  student: Student,
  counselor: Counselor,
  admin: Admin,
}

const login = async (req, res) => {
  try {
    const { email, password, role } = req.body

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'Email, password and role are required',
      })
    }

    const Model = roleModels[role]

    if (!Model) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role',
      })
    }

    const user = await Model.findOne({ email }).select('+password')

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    const isMatch = await user.comparePassword(password)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    const token = generateToken(user._id, role)

    user.password = undefined

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role,
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

const getMe = async (req, res) => {
  try {
    const Model = roleModels[req.user.role]
    let query = Model.findById(req.user.id)

    if (req.user.role === 'student') {
      query = query
        .populate('department', 'name code')
        .populate('assignedCounselor', 'name email designation')
    }

    const user = await query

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
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = { login, getMe }