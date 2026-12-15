require('dotenv').config()
const mongoose = require('mongoose')
const connectDB = require('../config/db')

const Department = require('../models/Department')
const Student = require('../models/Student')
const Counselor = require('../models/Counselor')
const Admin = require('../models/Admin')

const seed = async () => {
  await connectDB()

  // Department
  let department = await Department.findOne({ code: 'CSE' })
  if (!department) {
    department = await Department.create({
      name: 'Computer Science & Engineering',
      code: 'CSE',
    })
    console.log('Department created:', department.name)
  } else {
    console.log('Department already exists:', department.name)
  }

  // Admin
  let admin = await Admin.findOne({ email: 'admin@edushield.ai' })
  if (!admin) {
    admin = await Admin.create({
      name: 'Dr. Rajesh Kumar',
      email: 'admin@edushield.ai',
      password: 'admin123',
      employeeId: 'EMP-ADM-001',
      department: 'Administration',
      designation: 'Institute Administrator',
    })
    console.log('Admin created')
  } else {
    // Account already existed (possibly seeded by an earlier version of this
    // script with different credentials) - force the password back to the
    // documented value so the known login always works.
    admin.password = 'admin123'
    await admin.save()
    console.log('Admin already exists - password reset to documented value')
  }

  // Counselor
  let counselor = await Counselor.findOne({
    email: 'meera.kapoor@edushield.ai',
  })
  if (!counselor) {
    counselor = await Counselor.create({
      name: 'Dr. Meera Kapoor',
      email: 'meera.kapoor@edushield.ai',
      password: 'counselor123',
      employeeId: 'EMP-CNS-001',
      department: 'Student Wellness Cell',
      designation: 'Student Counselor',
    })
    console.log('Counselor created')
  } else {
    counselor.password = 'counselor123'
    await counselor.save()
    console.log('Counselor already exists - password reset to documented value')
  }

  // Student
  let student = await Student.findOne({
    email: 'rahul.sharma@example.com',
  })
  if (!student) {
    student = await Student.create({
      name: 'Rahul Sharma',
      email: 'rahul.sharma@example.com',
      password: 'student123',
      rollNumber: 'CS22041',
      department: department._id,
      semester: 6,
    })
    console.log('Student created')
  } else {
    student.password = 'student123'
    await student.save()
    console.log('Student already exists - password reset to documented value')
  }

  console.log('Seeding complete.')
  await mongoose.connection.close()
  process.exit(0)
}

seed()
