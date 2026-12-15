const mongoose = require('mongoose')

const counselingSessionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: [true, 'Student reference is required'],
    },
    counselor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Counselor',
      required: [true, 'Counselor reference is required'],
    },
    scheduledAt: {
      type: Date,
      required: [true, 'Scheduled date and time is required'],
    },
    mode: {
      type: String,
      enum: ['Online', 'Offline'],
      default: 'Offline',
    },
    status: {
      type: String,
      enum: ['Scheduled', 'Completed', 'Cancelled', 'No Show'],
      default: 'Scheduled',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Low',
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('CounselingSession', counselingSessionSchema)