import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import DashboardLayout from '../components/layout/DashboardLayout'

import StatCard from '../components/ui/StatCard'
import Badge from '../components/ui/Badge'

import AnalyticsChart from '../components/charts/AnalyticsChart'
import DepartmentPerformanceChart from '../components/charts/DepartmentPerformanceChart'

import { getMe } from '../services/authService'
import { getAllStudents, createStudent } from '../services/studentService'
import { getAllCounselors, createCounselor } from '../services/counselorService'
import { getAllLatestRiskAssessments, assessAllStudents } from '../services/aiService'
import { getAllReports, createReport } from '../services/adminService'
import { getAllDepartments, createDepartment } from '../services/departmentService'

const quickActions = ['Add Student', 'Add Counselor', 'Add Department', 'Generate Report', 'Run AI Assessment', 'View Analytics']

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
  maxWidth: '440px',
  maxHeight: '85vh',
  overflowY: 'auto',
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

const majorityRisk = (counts) => {
  if (counts.high > 0 && counts.high >= counts.medium) return 'High'
  if (counts.medium > 0) return 'Medium'
  return 'Low'
}

const emptyStudentForm = { name: '', email: '', password: '', rollNumber: '', department: '', semester: '' }
const emptyCounselorForm = { name: '', email: '', password: '', employeeId: '', department: '', designation: '' }
const emptyReportForm = { title: '', type: '', summary: '' }
const emptyDepartmentForm = { name: '', code: '' }

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [admin, setAdmin] = useState(null)
  const [students, setStudents] = useState([])
  const [counselors, setCounselors] = useState([])
  const [assessments, setAssessments] = useState([])
  const [reports, setReports] = useState([])
  const [departments, setDepartments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [activeModal, setActiveModal] = useState(null) // 'student' | 'counselor' | 'report' | null
  const [studentForm, setStudentForm] = useState(emptyStudentForm)
  const [counselorForm, setCounselorForm] = useState(emptyCounselorForm)
  const [reportForm, setReportForm] = useState(emptyReportForm)
  const [departmentForm, setDepartmentForm] = useState(emptyDepartmentForm)
  const [formError, setFormError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const meRes = await getMe()
        setAdmin(meRes.user)

        try {
          const studentsRes = await getAllStudents()
          setStudents(studentsRes.students)
        } catch (e) {
          setStudents([])
        }

        try {
          const counselorsRes = await getAllCounselors()
          setCounselors(counselorsRes.counselors)
        } catch (e) {
          setCounselors([])
        }

        try {
          const assessmentsRes = await getAllLatestRiskAssessments()
          setAssessments(assessmentsRes.assessments)
        } catch (e) {
          setAssessments([])
        }

        try {
          const reportsRes = await getAllReports()
          setReports(reportsRes.reports)
        } catch (e) {
          setReports([])
        }

        try {
          const departmentsRes = await getAllDepartments()
          setDepartments(departmentsRes.departments)
        } catch (e) {
          setDepartments([])
        }
      } catch (err) {
        setError('Unable to load the dashboard. Please try again.')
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

  const highRiskCount = assessments.filter((a) => a.riskLevel === 'High').length

  const departmentSummary = useMemo(() => {
    const groups = {}
    students.forEach((s) => {
      const deptName = s.department?.name || 'Unassigned'
      if (!groups[deptName]) {
        groups[deptName] = { department: deptName, students: 0, attendanceTotal: 0, risk: { low: 0, medium: 0, high: 0 } }
      }
      groups[deptName].students += 1
      groups[deptName].attendanceTotal += s.attendance || 0

      const assessment = assessmentByStudent[s._id]
      if (assessment) {
        if (assessment.riskLevel === 'High') groups[deptName].risk.high += 1
        else if (assessment.riskLevel === 'Medium') groups[deptName].risk.medium += 1
        else groups[deptName].risk.low += 1
      }
    })

    return Object.values(groups).map((g) => ({
      department: g.department,
      students: g.students,
      attendance: g.students ? Math.round(g.attendanceTotal / g.students) : 0,
      risk: majorityRisk(g.risk),
      highRisk: g.risk.high,
    }))
  }, [students, assessmentByStudent])

  const recentActivity = useMemo(() => {
    const fromReports = reports.map((r) => ({
      id: `report-${r._id}`,
      type: 'Report',
      message: r.title,
      time: r.createdAt,
    }))
    const fromAssessments = assessments.map((a) => ({
      id: `assessment-${a._id}`,
      type: 'Risk Assessment',
      message: `${a.student?.name || 'A student'} assessed as ${a.riskLevel} risk`,
      time: a.createdAt,
    }))

    return [...fromReports, ...fromAssessments]
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 5)
  }, [reports, assessments])

  const closeModal = () => {
    setActiveModal(null)
    setFormError('')
    setStudentForm(emptyStudentForm)
    setCounselorForm(emptyCounselorForm)
    setReportForm(emptyReportForm)
    setDepartmentForm(emptyDepartmentForm)
  }

  const [isAssessing, setIsAssessing] = useState(false)
  const [assessmentStatus, setAssessmentStatus] = useState('')

  const handleRunAssessment = async () => {
    setIsAssessing(true)
    setAssessmentStatus('')
    try {
      await assessAllStudents()
      const assessmentsRes = await getAllLatestRiskAssessments()
      setAssessments(assessmentsRes.assessments)
      setAssessmentStatus(`Assessment complete — ${assessmentsRes.assessments.length} student(s) assessed.`)
    } catch (err) {
      setAssessmentStatus(err.response?.data?.message || 'Unable to run AI assessment.')
    } finally {
      setIsAssessing(false)
    }
  }

  const handleQuickAction = (action) => {
    if (action === 'Add Student') setActiveModal('student')
    else if (action === 'Add Counselor') setActiveModal('counselor')
    else if (action === 'Add Department') setActiveModal('department')
    else if (action === 'Generate Report') setActiveModal('report')
    else if (action === 'Run AI Assessment') handleRunAssessment()
    else if (action === 'View Analytics') navigate('/admin-risk')
  }

  const handleCreateStudent = async (e) => {
    e.preventDefault()
    setFormError('')
    setIsSaving(true)
    try {
      const res = await createStudent({
        ...studentForm,
        semester: Number(studentForm.semester),
      })
      setStudents((prev) => [...prev, res.student])
      closeModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Unable to create student.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCreateCounselor = async (e) => {
    e.preventDefault()
    setFormError('')
    setIsSaving(true)
    try {
      const res = await createCounselor(counselorForm)
      setCounselors((prev) => [...prev, res.counselor])
      closeModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Unable to create counselor.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCreateReport = async (e) => {
    e.preventDefault()
    setFormError('')
    setIsSaving(true)
    try {
      const res = await createReport(reportForm)
      setReports((prev) => [res.report, ...prev])
      closeModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Unable to create report.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleCreateDepartment = async (e) => {
    e.preventDefault()
    setFormError('')
    setIsSaving(true)
    try {
      const res = await createDepartment(departmentForm)
      setDepartments((prev) => [...prev, res.department].sort((a, b) => a.name.localeCompare(b.name)))
      closeModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Unable to create department.')
    } finally {
      setIsSaving(false)
    }
  }

  const stats = [
    { title: 'Total Students', value: students.length, color: '#3B82F6', icon: '🎓' },
    { title: 'Counselors', value: counselors.length, color: '#10B981', icon: '👨‍⚕️' },
    { title: 'High Risk', value: <Badge type="danger">{highRiskCount}</Badge>, color: '#EF4444', icon: '⚠️' },
    { title: 'Reports Generated', value: reports.length, color: '#6C63FF', icon: '📄' },
  ]

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading dashboard...</p>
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
      {/* Header */}
      <div className="page-header">
        <h1 className="page-header__title">
          Welcome{' '}
          <span className="gradient-text">{admin?.name}</span>
        </h1>

        <p className="page-header__subtitle">
          Monitor institutional performance, manage users, and oversee
          EduShield AI analytics across departments.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            color={item.color}
            icon={item.icon}
          />
        ))}
      </div>

      {/* Main Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gap: '30px',
          marginTop: '40px',
        }}
      >
        {/* LEFT SECTION */}
        <div>
          {/* Institution Analytics */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '15px' }}>Institution Analytics</h2>

            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
              Real-time count of AI-flagged high-risk students, broken down
              by department.
            </p>

            <AnalyticsChart departments={departmentSummary} />
          </div>

          {/* Department Overview */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '15px' }}>Department Performance Overview</h2>

            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
              Compare departments based on student population, attendance
              and AI-generated institutional risk.
            </p>

            <DepartmentPerformanceChart departments={departmentSummary} />
          </div>

          {/* Department Table */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Department Summary</h2>

            {departmentSummary.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>No students on record yet.</p>
            ) : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Department</th>
                      <th>Students</th>
                      <th>Risk</th>
                      <th>Attendance</th>
                    </tr>
                  </thead>

                  <tbody>
                    {departmentSummary.map((department) => (
                      <tr key={department.department}>
                        <td>{department.department}</td>
                        <td>{department.students}</td>
                        <td>
                          <Badge
                            type={
                              department.risk === 'High'
                                ? 'danger'
                                : department.risk === 'Medium'
                                ? 'medium'
                                : 'success'
                            }
                          >
                            {department.risk}
                          </Badge>
                        </td>
                        <td>{department.attendance}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div>
          {/* Institution Snapshot */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Institution Snapshot</h2>

            <div style={{ display: 'grid', gap: '14px' }}>
              <div
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'var(--color-bg-secondary)',
                  borderLeft: '5px solid #3B82F6',
                }}
              >
                <h4 style={{ marginBottom: '6px' }}>Departments</h4>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  {departmentSummary.length} department{departmentSummary.length === 1 ? '' : 's'} on record.
                </p>
              </div>

              <div
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'var(--color-bg-secondary)',
                  borderLeft: '5px solid #10B981',
                }}
              >
                <h4 style={{ marginBottom: '6px' }}>Assessments</h4>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  {assessments.length} student{assessments.length === 1 ? '' : 's'} currently assessed.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Quick Actions</h2>

            {quickActions.map((action, index) => (
              <button
                key={action}
                className={index === 0 ? 'btn btn--primary' : 'btn btn--secondary'}
                style={{
                  width: '100%',
                  marginBottom: index !== quickActions.length - 1 ? '15px' : 0,
                  opacity: action === 'Run AI Assessment' && isAssessing ? 0.7 : 1,
                }}
                onClick={() => handleQuickAction(action)}
                disabled={action === 'Run AI Assessment' && isAssessing}
              >
                {action === 'Run AI Assessment' && isAssessing ? 'Running Assessment...' : action}
              </button>
            ))}

            {assessmentStatus && (
              <p style={{ marginTop: '12px', color: assessmentStatus.startsWith('Assessment complete') ? '#10B981' : '#EF4444' }}>
                {assessmentStatus}
              </p>
            )}
          </div>

          {/* Recent Activities */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 style={{ marginBottom: '20px' }}>Recent Activities</h2>

            {recentActivity.length === 0 ? (
              <p style={{ color: 'var(--color-text-secondary)' }}>No recent activity.</p>
            ) : (
              recentActivity.map((activity, index) => (
                <div
                  key={activity.id}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                    padding: '14px 0',
                    borderBottom: index !== recentActivity.length - 1 ? '1px solid var(--color-border)' : 'none',
                  }}
                >
                  <span style={{ fontSize: '18px' }}>📌</span>

                  <div>
                    <h4 style={{ marginBottom: '6px', color: 'var(--color-text)' }}>{activity.type}</h4>
                    <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '14px' }}>
                      {activity.message}
                    </p>
                    <p style={{ color: 'var(--color-text-secondary)', marginTop: '6px', fontSize: '13px' }}>
                      {new Date(activity.time).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Administrator Summary */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Today's Summary</h2>

            <p style={{ lineHeight: '1.9' }}>
              {students.length} students across {departmentSummary.length} department{departmentSummary.length === 1 ? '' : 's'},{' '}
              supported by {counselors.length} counselor{counselors.length === 1 ? '' : 's'}.{' '}
              {highRiskCount} student{highRiskCount === 1 ? ' is' : 's are'} currently flagged High Risk.
            </p>
          </div>
        </div>
      </div>

      {/* ADD STUDENT MODAL */}
      {activeModal === 'student' && (
        <div style={modalOverlayStyle} onClick={closeModal}>
          <form style={modalCardStyle} onClick={(e) => e.stopPropagation()} onSubmit={handleCreateStudent}>
            <h2 style={{ marginBottom: '18px' }}>Add Student</h2>

            {formError && <p style={{ color: '#EF4444', marginBottom: '12px' }}>{formError}</p>}

            <label>Full Name</label>
            <input required type="text" value={studentForm.name} onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })} style={modalInputStyle} />

            <label>Email</label>
            <input required type="email" value={studentForm.email} onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })} style={modalInputStyle} />

            <label>Password</label>
            <input required type="password" value={studentForm.password} onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })} style={modalInputStyle} />

            <label>Roll Number</label>
            <input required type="text" value={studentForm.rollNumber} onChange={(e) => setStudentForm({ ...studentForm, rollNumber: e.target.value })} style={modalInputStyle} />

            <label>Department</label>
            <select required value={studentForm.department} onChange={(e) => setStudentForm({ ...studentForm, department: e.target.value })} style={modalInputStyle}>
              <option value="">Select department</option>
              {departments.map((d) => (
                <option key={d._id} value={d._id}>{d.name}</option>
              ))}
            </select>

            <label>Semester</label>
            <input required type="number" min="1" max="8" value={studentForm.semester} onChange={(e) => setStudentForm({ ...studentForm, semester: e.target.value })} style={modalInputStyle} />

            <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
              <button type="button" className="btn btn--secondary" style={{ flex: 1 }} onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn--primary" style={{ flex: 1 }} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Create Student'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD COUNSELOR MODAL */}
      {activeModal === 'counselor' && (
        <div style={modalOverlayStyle} onClick={closeModal}>
          <form style={modalCardStyle} onClick={(e) => e.stopPropagation()} onSubmit={handleCreateCounselor}>
            <h2 style={{ marginBottom: '18px' }}>Add Counselor</h2>

            {formError && <p style={{ color: '#EF4444', marginBottom: '12px' }}>{formError}</p>}

            <label>Full Name</label>
            <input required type="text" value={counselorForm.name} onChange={(e) => setCounselorForm({ ...counselorForm, name: e.target.value })} style={modalInputStyle} />

            <label>Email</label>
            <input required type="email" value={counselorForm.email} onChange={(e) => setCounselorForm({ ...counselorForm, email: e.target.value })} style={modalInputStyle} />

            <label>Password</label>
            <input required type="password" value={counselorForm.password} onChange={(e) => setCounselorForm({ ...counselorForm, password: e.target.value })} style={modalInputStyle} />

            <label>Employee ID</label>
            <input required type="text" value={counselorForm.employeeId} onChange={(e) => setCounselorForm({ ...counselorForm, employeeId: e.target.value })} style={modalInputStyle} />

            <label>Department</label>
            <input type="text" value={counselorForm.department} onChange={(e) => setCounselorForm({ ...counselorForm, department: e.target.value })} style={modalInputStyle} />

            <label>Designation</label>
            <input type="text" value={counselorForm.designation} onChange={(e) => setCounselorForm({ ...counselorForm, designation: e.target.value })} style={modalInputStyle} />

            <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
              <button type="button" className="btn btn--secondary" style={{ flex: 1 }} onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn--primary" style={{ flex: 1 }} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Create Counselor'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* GENERATE REPORT MODAL */}
      {activeModal === 'report' && (
        <div style={modalOverlayStyle} onClick={closeModal}>
          <form style={modalCardStyle} onClick={(e) => e.stopPropagation()} onSubmit={handleCreateReport}>
            <h2 style={{ marginBottom: '18px' }}>Generate Report</h2>

            {formError && <p style={{ color: '#EF4444', marginBottom: '12px' }}>{formError}</p>}

            <label>Title</label>
            <input required type="text" value={reportForm.title} onChange={(e) => setReportForm({ ...reportForm, title: e.target.value })} style={modalInputStyle} />

            <label>Type</label>
            <input type="text" placeholder="e.g. Monthly Risk Summary" value={reportForm.type} onChange={(e) => setReportForm({ ...reportForm, type: e.target.value })} style={modalInputStyle} />

            <label>Summary</label>
            <textarea rows={4} value={reportForm.summary} onChange={(e) => setReportForm({ ...reportForm, summary: e.target.value })} style={{ ...modalInputStyle, resize: 'vertical' }} />

            <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
              <button type="button" className="btn btn--secondary" style={{ flex: 1 }} onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn--primary" style={{ flex: 1 }} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Generate Report'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD DEPARTMENT MODAL */}
      {activeModal === 'department' && (
        <div style={modalOverlayStyle} onClick={closeModal}>
          <form style={modalCardStyle} onClick={(e) => e.stopPropagation()} onSubmit={handleCreateDepartment}>
            <h2 style={{ marginBottom: '18px' }}>Add Department</h2>

            {formError && <p style={{ color: '#EF4444', marginBottom: '12px' }}>{formError}</p>}

            <label>Department Name</label>
            <input
              required
              type="text"
              placeholder="e.g. Electronics & Communication"
              value={departmentForm.name}
              onChange={(e) => setDepartmentForm({ ...departmentForm, name: e.target.value })}
              style={modalInputStyle}
            />

            <label>Department Code</label>
            <input
              required
              type="text"
              placeholder="e.g. ECE"
              value={departmentForm.code}
              onChange={(e) => setDepartmentForm({ ...departmentForm, code: e.target.value.toUpperCase() })}
              style={modalInputStyle}
            />

            <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
              <button type="button" className="btn btn--secondary" style={{ flex: 1 }} onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn--primary" style={{ flex: 1 }} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Add Department'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

export default AdminDashboard
