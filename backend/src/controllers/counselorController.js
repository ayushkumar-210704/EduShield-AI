const Counselor = require('../models/Counselor')

// @desc    Get all counselors
// @route   GET /api/counselors
const getAllCounselors = async (req, res) => {
  try {
    const counselors = await Counselor.find()

    res.status(200).json({
      success: true,
      count: counselors.length,
      counselors,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get single counselor by ID
// @route   GET /api/counselors/:id
const getCounselorById = async (req, res) => {
  try {
    const counselor = await Counselor.findById(req.params.id)

    if (!counselor) {
      return res.status(404).json({
        success: false,
        message: 'Counselor not found',
      })
    }

    res.status(200).json({
      success: true,
      counselor,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Create a new counselor
// @route   POST /api/counselors
const createCounselor = async (req, res) => {
  try {
    const counselor = await Counselor.create(req.body)

    counselor.password = undefined

    res.status(201).json({
      success: true,
      counselor,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Update a counselor
// @route   PUT /api/counselors/:id
const updateCounselor = async (req, res) => {
  try {
    const counselor = await Counselor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )

    if (!counselor) {
      return res.status(404).json({
        success: false,
        message: 'Counselor not found',
      })
    }

    res.status(200).json({
      success: true,
      counselor,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Delete a counselor
// @route   DELETE /api/counselors/:id
const deleteCounselor = async (req, res) => {
  try {
    const counselor = await Counselor.findByIdAndDelete(req.params.id)

    if (!counselor) {
      return res.status(404).json({
        success: false,
        message: 'Counselor not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Counselor deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getAllCounselors,
  getCounselorById,
  createCounselor,
  updateCounselor,
  deleteCounselor,
}