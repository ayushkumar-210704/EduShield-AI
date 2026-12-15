const CounselingSession = require('../models/CounselingSession')

// @desc    Create a new counseling session
// @route   POST /api/counseling-sessions
const createSession = async (req, res) => {
  try {
    const session = await CounselingSession.create(req.body)

    res.status(201).json({
      success: true,
      session,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get all sessions for a student
// @route   GET /api/counseling-sessions/student/:studentId
const getSessionsByStudent = async (req, res) => {
  try {
    if (req.user.role === 'student' && req.user.id !== req.params.studentId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view this data',
      })
    }

    const sessions = await CounselingSession.find({
      student: req.params.studentId,
    })
      .populate('counselor', 'name email')
      .sort({ scheduledAt: -1 })

    res.status(200).json({
      success: true,
      count: sessions.length,
      sessions,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get all sessions for a counselor
// @route   GET /api/counseling-sessions/counselor/:counselorId
const getSessionsByCounselor = async (req, res) => {
  try {
    if (
      req.user.role === 'counselor' &&
      req.user.id !== req.params.counselorId
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view this data',
      })
    }

    const sessions = await CounselingSession.find({
      counselor: req.params.counselorId,
    })
      .populate('student', 'name email rollNumber')
      .sort({ scheduledAt: -1 })

    res.status(200).json({
      success: true,
      count: sessions.length,
      sessions,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Update a counseling session
// @route   PUT /api/counseling-sessions/:id
const updateSession = async (req, res) => {
  try {
    const existing = await CounselingSession.findById(req.params.id)

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Session not found',
      })
    }

    if (
      req.user.role === 'counselor' &&
      req.user.id !== existing.counselor.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to modify this session',
      })
    }

    const session = await CounselingSession.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )

    res.status(200).json({
      success: true,
      session,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Delete a counseling session
// @route   DELETE /api/counseling-sessions/:id
const deleteSession = async (req, res) => {
  try {
    const existing = await CounselingSession.findById(req.params.id)

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Session not found',
      })
    }

    if (
      req.user.role === 'counselor' &&
      req.user.id !== existing.counselor.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this session',
      })
    }

    await CounselingSession.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: 'Session deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createSession,
  getSessionsByStudent,
  getSessionsByCounselor,
  updateSession,
  deleteSession,
}