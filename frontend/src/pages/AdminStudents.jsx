import { useEffect, useMemo, useState } from 'react'
import { FiUsers, FiSearch, FiFilter, FiEdit2, FiTrash2 } from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getAllStudents, updateStudent, deleteStudent } from '../services/studentService'
import { getAllLatestRiskAssessments } from '../services/aiService'

const riskColor = (level) =>
  level === 'High' ? '#EF4444' : level === 'Medium' ? '#F59E0B' : '#10B981'

const modalOverlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,.55)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
}

const modalCardStyle = {
  background: 'var(--color-bg-secondary)',
  borderRadius: '16px',
  padding: '28px',
  width: '100%',
  maxWidth: '420px',
}

const modalInputStyle = {
  width: '100%',
  padding: '10px 14px',
  marginTop: '6px',
  marginBottom: '16px',
  borderRadius: '10px',
  border: '1px solid var(--color-border)',
  background: 'var(--color-bg)',
  color: 'var(--color-text)',
}

const emptyEditForm = { attendance: '', cgpa: '', semester: '', accountStatus: 'Active' }

const AdminStudents = () => {
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All')
  const [students, setStudents] = useState([])
  const [assessments, setAssessments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [editingStudent, setEditingStudent] = useState(null)
  const [editForm, setEditForm] = useState(emptyEditForm)
  const [formError, setFormError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const studentsRes = await getAllStudents()
        setStudents(studentsRes.students)

        try {
          const assessmentsRes = await getAllLatestRiskAssessments()
          setAssessments(assessmentsRes.assessments)
        } catch (e) {
          setAssessments([])
        }
      } catch (err) {
        setError('Unable to load student records. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [])

  const assessmentByStudent = useMemo(() => {
    const map = {}
    assessments.forEach((a) => {
      if (a.student?._id) map[a.student._id] = a
    })
    return map
  }, [assessments])

  const departmentOptions = [
    ...new Set(students.map((s) => s.department?.name).filter(Boolean)),
  ]

  const openEditModal = (student) => {
    setEditingStudent(student)
    setEditForm({
      attendance: student.attendance ?? '',
      cgpa: student.cgpa ?? '',
      semester: student.semester ?? '',
      accountStatus: student.accountStatus || 'Active',
    })
    setFormError('')
  }

  const closeEditModal = () => {
    setEditingStudent(null)
    setEditForm(emptyEditForm)
    setFormError('')
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setIsSaving(true)
    try {
      const res = await updateStudent(editingStudent._id, {
        attendance: Number(editForm.attendance),
        cgpa: Number(editForm.cgpa),
        semester: Number(editForm.semester),
        accountStatus: editForm.accountStatus,
      })
      setStudents((prev) => prev.map((s) => (s._id === res.student._id ? res.student : s)))
      closeEditModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Unable to update student.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteStudent = async (student) => {
    const confirmed = window.confirm(
      `Permanently delete ${student.name} (${student.rollNumber})? This removes their account and cannot be undone. If they've just left the college, consider setting their status to "Inactive" via Edit instead.`
    )
    if (!confirmed) return

    try {
      await deleteStudent(student._id)
      setStudents((prev) => prev.filter((s) => s._id !== student._id))
    } catch (err) {
      window.alert(err.response?.data?.message || 'Unable to delete student.')
    }
  }

  const filteredStudents = students.filter((student) => {
    const searchValue = search.toLowerCase()
    const matchesSearch =
      student.name.toLowerCase().includes(searchValue) ||
      (student.rollNumber || '').toLowerCase().includes(searchValue)
    const matchesDepartment = department === 'All' || student.department?.name === department
    return matchesSearch && matchesDepartment
  })

  const totalStudents = students.length
  const highRiskStudents = assessments.filter((a) => a.riskLevel === 'High').length
  const averageAttendance = totalStudents
    ? students.reduce((total, s) => total + (s.attendance || 0), 0) / totalStudents
    : 0
  const averageCgpa = totalStudents
    ? students.reduce((total, s) => total + (s.cgpa || 0), 0) / totalStudents
    : 0

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading student records...</p>
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px', color: '#EF4444' }}>{error}</p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}
      <div style={{ marginBottom: '35px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px', color: 'var(--color-text)' }}>
          Institution Student Records
        </h1>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          Monitor student performance and wellbeing across the institution.
        </p>
      </div>

      {/* SEARCH & FILTER */}
      <div
        className="card"
        style={{ marginBottom: '30px', display: 'flex', gap: '18px', alignItems: 'center' }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            padding: '12px 16px',
          }}
        >
          <FiSearch color="#6366F1" />

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              marginLeft: '12px',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'var(--color-text)',
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FiFilter color="#6366F1" />

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            style={{
              padding: '12px',
              borderRadius: '10px',
              border: '1px solid var(--color-border)',
              background: 'var(--color-bg-secondary)',
              color: 'var(--color-text)',
              outline: 'none',
            }}
          >
            <option value="All">All Departments</option>

            {departmentOptions.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* STUDENTS TABLE */}
      <div className="card">
        <h2 style={{ marginBottom: '24px' }}>Student Records</h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '14px', textAlign: 'left' }}>Student</th>
                <th style={{ padding: '14px', textAlign: 'center' }}>Roll No.</th>
                <th style={{ padding: '14px', textAlign: 'center' }}>Department</th>
                <th style={{ padding: '14px', textAlign: 'center' }}>Attendance</th>
                <th style={{ padding: '14px', textAlign: 'center' }}>CGPA</th>
                <th style={{ padding: '14px', textAlign: 'center' }}>Risk</th>
                <th style={{ padding: '14px', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: 'var(--color-text-secondary)' }}>
                    No students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => {
                  const assessment = assessmentByStudent[student._id]
                  return (
                    <tr key={student._id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '18px 14px' }}>{student.name}</td>
                      <td style={{ textAlign: 'center' }}>{student.rollNumber}</td>
                      <td style={{ textAlign: 'center' }}>{student.department?.name || 'N/A'}</td>
                      <td style={{ textAlign: 'center' }}>{student.attendance}%</td>
                      <td style={{ textAlign: 'center' }}>{student.cgpa}</td>
                      <td
                        style={{
                          textAlign: 'center',
                          fontWeight: '600',
                          color: assessment ? riskColor(assessment.riskLevel) : 'var(--color-text-secondary)',
                        }}
                      >
                        {assessment ? assessment.riskLevel : 'Not Assessed'}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                          <button
                            className="btn btn--secondary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 12px' }}
                            onClick={() => openEditModal(student)}
                          >
                            <FiEdit2 />
                            Edit
                          </button>

                          <button
                            className="btn btn--secondary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 12px', color: '#EF4444' }}
                            onClick={() => handleDeleteStudent(student)}
                          >
                            <FiTrash2 />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* INSTITUTION SUMMARY */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          gap: '22px',
          marginTop: '35px',
          marginBottom: '35px',
        }}
      >
        <div className="card">
          <FiUsers size={28} color="#6366F1" />
          <h3 style={{ marginTop: '18px' }}>Total Students</h3>
          <h2 style={{ color: '#6366F1' }}>{totalStudents}</h2>
        </div>

        <div className="card">
          <FiUsers size={28} color="#EF4444" />
          <h3 style={{ marginTop: '18px' }}>High Risk</h3>
          <h2 style={{ color: '#EF4444' }}>{highRiskStudents}</h2>
        </div>

        <div className="card">
          <FiUsers size={28} color="#F59E0B" />
          <h3 style={{ marginTop: '18px' }}>Average Attendance</h3>
          <h2 style={{ color: '#F59E0B' }}>{averageAttendance.toFixed(1)}%</h2>
        </div>

        <div className="card">
          <FiUsers size={28} color="#10B981" />
          <h3 style={{ marginTop: '18px' }}>Average CGPA</h3>
          <h2 style={{ color: '#10B981' }}>{averageCgpa.toFixed(2)}</h2>
        </div>
      </div>

      {/* EDIT STUDENT MODAL */}
      {editingStudent && (
        <div style={modalOverlayStyle} onClick={closeEditModal}>
          <form style={modalCardStyle} onClick={(e) => e.stopPropagation()} onSubmit={handleEditSubmit}>
            <h2 style={{ marginBottom: '6px' }}>Edit Student Record</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '18px' }}>
              {editingStudent.name} • {editingStudent.rollNumber}
            </p>

            {formError && <p style={{ color: '#EF4444', marginBottom: '12px' }}>{formError}</p>}

            <label>Attendance (%)</label>
            <input
              required
              type="number"
              min="0"
              max="100"
              value={editForm.attendance}
              onChange={(e) => setEditForm({ ...editForm, attendance: e.target.value })}
              style={modalInputStyle}
            />

            <label>CGPA</label>
            <input
              required
              type="number"
              min="0"
              max="10"
              step="0.01"
              value={editForm.cgpa}
              onChange={(e) => setEditForm({ ...editForm, cgpa: e.target.value })}
              style={modalInputStyle}
            />

            <label>Semester</label>
            <input
              required
              type="number"
              min="1"
              max="8"
              value={editForm.semester}
              onChange={(e) => setEditForm({ ...editForm, semester: e.target.value })}
              style={modalInputStyle}
            />

            <label>Account Status</label>
            <select
              value={editForm.accountStatus}
              onChange={(e) => setEditForm({ ...editForm, accountStatus: e.target.value })}
              style={modalInputStyle}
            >
              <option value="Active">Active</option>
              <option value="Under Observation">Under Observation</option>
              <option value="Inactive">Inactive</option>
            </select>

            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>
              Note: this updates the student's stored values directly. Risk level won't
              change until "Run AI Assessment" is triggered again from the Dashboard.
            </p>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" className="btn btn--secondary" style={{ flex: 1 }} onClick={closeEditModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary" style={{ flex: 1 }} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

export default AdminStudents
