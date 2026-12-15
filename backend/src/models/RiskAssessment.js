const mongoose = require('mongoose')

const riskAssessmentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: [true, 'Student reference is required'],
    },
    riskScore: {
      type: Number,
      required: [true, 'Risk score is required'],
      min: 0,
      max: 100,
    },
    riskLevel: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      required: [true, 'Risk level is required'],
    },
    wellbeingScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    stressLevel: {
      type: String,
      enum: ['Low', 'Moderate', 'High'],
    },
    academicRisk: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
    },
    attendanceRisk: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
    },
    mentalHealthRisk: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
    },
    riskFactors: [
      {
        factor: { type: String, trim: true },
        score: { type: Number },
        risk: { type: String, enum: ['Low', 'Medium', 'Moderate', 'High'] },
        description: { type: String, trim: true },
      },
    ],
    reason: {
      type: String,
      trim: true,
    },
    source: {
      type: String,
      enum: ['AI', 'Manual'],
      default: 'AI',
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('RiskAssessment', riskAssessmentSchema)