const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const counselorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false,
    },
    employeeId: {
      type: String,
      required: [true, 'Employee ID is required'],
      unique: true,
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    designation: {
      type: String,
      trim: true,
    },
    qualification: {
      type: String,
      trim: true,
    },
    experience: {
      type: Number,
      default: 0,
    },
    phone: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    profileImage: {
      type: String,
      default: '',
    },
    specialization: {
      type: [String],
      default: [],
    },
    workingHours: {
      type: String,
      trim: true,
    },
    office: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
    certifications: {
      type: [String],
      default: [],
    },
    achievements: [
      {
        title: { type: String, trim: true },
        year: { type: String, trim: true },
      },
    ],
    availability: {
      workingDays: { type: String, trim: true },
      emailSupport: { type: String, trim: true },
      emergencySupport: { type: String, trim: true },
    },
  },
  {
    timestamps: true,
  }
)

counselorSchema.pre('save', async function () {
  if (!this.isModified('password')) return

  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

counselorSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}

module.exports = mongoose.model('Counselor', counselorSchema)