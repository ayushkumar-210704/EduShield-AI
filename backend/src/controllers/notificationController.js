const Notification = require('../models/Notification')

const roleToModel = {
  student: 'Student',
  counselor: 'Counselor',
  admin: 'Admin',
}

// @desc    Create a notification
// @route   POST /api/notifications
const createNotification = async (req, res) => {
  try {
    const notification = await Notification.create(req.body)

    res.status(201).json({
      success: true,
      notification,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Get notifications for the logged-in user
// @route   GET /api/notifications/me
const getMyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      recipient: req.user.id,
      recipientModel: roleToModel[req.user.role],
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: notifications.length,
      notifications,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Mark a notification as read
// @route   PUT /api/notifications/:id/read
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id)

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found',
      })
    }

    if (notification.recipient.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to modify this notification',
      })
    }

    notification.isRead = true
    await notification.save()

    res.status(200).json({
      success: true,
      notification,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// @desc    Delete a notification
// @route   DELETE /api/notifications/:id
const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id)

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found',
      })
    }

    if (
      notification.recipient.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this notification',
      })
    }

    await Notification.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: 'Notification deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createNotification,
  getMyNotifications,
  markAsRead,
  deleteNotification,
}