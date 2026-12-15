const Report = require('../models/Report')

// @desc    Create a report
// @route   POST /api/reports
const createReport = async (req, res) => {
  try {
    const report = await Report.create({
      ...req.body,
      generatedBy: req.user.id,
    })

    res.status(201).json({
      success: true,
      report,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get all reports
// @route   GET /api/reports
const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('generatedBy', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: reports.length,
      reports,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get a report by ID
// @route   GET /api/reports/:id
const getReportById = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id).populate(
      'generatedBy',
      'name email'
    )

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found',
      })
    }

    res.status(200).json({
      success: true,
      report,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Delete a report
// @route   DELETE /api/reports/:id
const deleteReport = async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id)

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Report deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createReport,
  getAllReports,
  getReportById,
  deleteReport,
}