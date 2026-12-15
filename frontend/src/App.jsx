import { BrowserRouter, Routes, Route } from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import AboutPage from './pages/AboutPage'

import StudentDashboard from './pages/StudentDashboard'
import CounselorDashboard from './pages/CounselorDashboard'
import AdminDashboard from './pages/AdminDashboard'

import StudentRisk from './pages/StudentRisk'
import CounselorRisk from './pages/CounselorRisk'
import AdminRisk from './pages/AdminRisk'

import StudentAcademics from './pages/StudentAcademics'

import StudentProfile from './pages/StudentProfile'
import CounselorProfile from './pages/CounselorProfile'
import AdminProfile from './pages/AdminProfile'

import StudentSettings from './pages/StudentSettings'
import CounselorSettings from './pages/CounselorSettings'
import AdminSettings from './pages/AdminSettings'

import CounselorStudents from './pages/CounselorStudents'
import AdminStudents from './pages/AdminStudents'

import NotFoundPage from './pages/NotFoundPage'
import RiskAnalysis from './pages/RiskAnalysis'

import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/about"
          element={<AboutPage />}
        />

        <Route
          path="/risk-analysis"
          element={<RiskAnalysis />}
        />

        {/* ================= STUDENT ================= */}

        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student-risk"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentRisk />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student-academics"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentAcademics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student-profile"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student-settings"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentSettings />
            </ProtectedRoute>
          }
        />

        {/* ================= COUNSELOR ================= */}

        <Route
          path="/counselor-dashboard"
          element={
            <ProtectedRoute allowedRole="counselor">
              <CounselorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/counselor-risk"
          element={
            <ProtectedRoute allowedRole="counselor">
              <CounselorRisk />
            </ProtectedRoute>
          }
        />

        <Route
          path="/counselor-students"
          element={
            <ProtectedRoute allowedRole="counselor">
              <CounselorStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/counselor-profile"
          element={
            <ProtectedRoute allowedRole="counselor">
              <CounselorProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/counselor-settings"
          element={
            <ProtectedRoute allowedRole="counselor">
              <CounselorSettings />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ================= */}

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-risk"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminRisk />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-students"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-profile"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-settings"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminSettings />
            </ProtectedRoute>
          }
        />

        {/* ================= 404 ================= */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App