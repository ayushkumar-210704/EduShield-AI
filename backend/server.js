const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./src/config/db')
require('./src/models')
const healthRoutes = require('./src/routes/healthRoutes')
const authRoutes = require('./src/routes/authRoutes')
const studentRoutes = require('./src/routes/studentRoutes')
const counselorRoutes = require('./src/routes/counselorRoutes')
const riskAssessmentRoutes = require('./src/routes/riskAssessmentRoutes')
const counselingSessionRoutes = require('./src/routes/counselingSessionRoutes')
const notificationRoutes = require('./src/routes/notificationRoutes')
const reportRoutes = require('./src/routes/reportRoutes')
const profileRoutes = require('./src/routes/profileRoutes')
const aiRoutes = require('./src/routes/aiRoutes')
const departmentRoutes = require('./src/routes/departmentRoutes')

const app = express()

// Connect to MongoDB
connectDB()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/counselors', counselorRoutes)
app.use('/api/risk-assessments', riskAssessmentRoutes)
app.use('/api/counseling-sessions', counselingSessionRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/departments', departmentRoutes)


// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'EduShield AI Backend is running',
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  })
})

// Error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err.stack)

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`EduShield AI Backend running on port ${PORT}`)
})