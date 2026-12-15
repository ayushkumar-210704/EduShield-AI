const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const adminSchema = new mongoose.Schema(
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
    office: {
      type: String,
      trim: true,
    },
    workingHours: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    achievements: [
      {
        title: { type: String, trim: true },
        year: { type: String, trim: true },
      },
    ],
    permissions: {
      manageStudents: { type: Boolean, default: true },
      manageCounselors: { type: Boolean, default: true },
      manageDepartments: { type: Boolean, default: true },
      generateReports: { type: Boolean, default: true },
      viewAnalytics: { type: Boolean, default: true },
      manageSystem: { type: Boolean, default: true },
    },
  },
  {
    timestamps: true,
  }
)

adminSchema.pre('save', async function () {
  if (!this.isModified('password')) return

  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

adminSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}

module.exports = mongoose.model('Admin', adminSchema)