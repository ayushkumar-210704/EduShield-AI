import { useEffect, useMemo, useState } from 'react'
import {
  FiAlertTriangle,
  FiTrendingUp,
  FiUsers,
  FiActivity,
  FiPieChart,
  FiBookOpen,
  FiFileText,
  FiCalendar,
} from 'react-icons/fi'

import DashboardLayout from '../components/layout/DashboardLayout'

import { getAllStudents } from '../services/studentService'
import { getAllCounselors } from '../services/counselorService'
import { getAllLatestRiskAssessments } from '../services/aiService'
import { getAllReports } from '../services/adminService'

const majorityRisk = (counts) => {
  if (counts.high > 0 && counts.high >= counts.medium) return 'High'
  if (counts.medium > 0) return 'Medium'
  return 'Low'
}

const riskColor = (level) =>
  level === 'High' ? '#EF4444' : level === 'Medium' ? '#F59E0B' : '#10B981'

const AdminRisk = () => {
  const [students, setStudents] = useState([])
  const [counselors, setCounselors] = useState([])
  const [assessments, setAssessments] = useState([])
  const [reports, setReports] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const studentsRes = await getAllStudents()
        setStudents(studentsRes.students)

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
      } catch (err) {
        setError('Unable to load risk analytics. Please try again.')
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

  const riskDistribution = useMemo(() => {
    const counts = { low: 0, medium: 0, high: 0 }
    assessments.forEach((a) => {
      if (a.riskLevel === 'High') counts.high += 1
      else if (a.riskLevel === 'Medium') counts.medium += 1
      else counts.low += 1
    })
    return counts
  }, [assessments])

  const departments = useMemo(() => {
    const groups = {}
    students.forEach((s) => {
      const deptName = s.department?.name || 'Unassigned'
      if (!groups[deptName]) {
        groups[deptName] = { department: deptName, students: 0, attendanceTotal: 0, cgpaTotal: 0, risk: { low: 0, medium: 0, high: 0 } }
      }
      groups[deptName].students += 1
      groups[deptName].attendanceTotal += s.attendance || 0
      groups[deptName].cgpaTotal += s.cgpa || 0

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
      attendance: g.students ? (g.attendanceTotal / g.students).toFixed(1) : '0.0',
      cgpa: g.students ? (g.cgpaTotal / g.students).toFixed(2) : '0.00',
      highRisk: g.risk.high,
      risk: majorityRisk(g.risk),
      percentage: g.students ? `${((g.risk.high / g.students) * 100).toFixed(1)}%` : '0.0%',
    }))
  }, [students, assessmentByStudent])

  const semesterAnalytics = useMemo(() => {
    const groups = {}
    students.forEach((s) => {
      const sem = s.semester || 'N/A'
      if (!groups[sem]) groups[sem] = { semester: sem, students: 0, cgpaTotal: 0, attendanceTotal: 0 }
      groups[sem].students += 1
      groups[sem].cgpaTotal += s.cgpa || 0
      groups[sem].attendanceTotal += s.attendance || 0
    })

    return Object.values(groups)
      .sort((a, b) => a.semester - b.semester)
      .map((g) => ({
        semester: g.semester,
        students: g.students,
        averageCGPA: g.students ? (g.cgpaTotal / g.students).toFixed(2) : '0.00',
        attendance: g.students ? (g.attendanceTotal / g.students).toFixed(1) : '0.0',
      }))
  }, [students])

  const highRiskAssessments = assessments.filter((a) => a.riskLevel === 'High')
  const highRiskDepartments = departments.filter((dept) => dept.risk === 'High').length
  const totalStudents = students.length
  const averageAttendance = totalStudents
    ? (students.reduce((total, s) => total + (s.attendance || 0), 0) / totalStudents).toFixed(1)
    : '0.0'
  const averageCgpa = totalStudents
    ? (students.reduce((total, s) => total + (s.cgpa || 0), 0) / totalStudents).toFixed(2)
    : '0.00'

  if (isLoading) {
    return (
      <DashboardLayout>
        <p style={{ padding: '40px' }}>Loading risk analytics...</p>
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
          Institution Risk Overview
        </h1>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          AI-powered institutional analytics for identifying academic and
          wellbeing risks across departments.
        </p>
      </div>

      {/* SUMMARY */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '22px', marginBottom: '35px' }}>
        <div className="card">
          <FiAlertTriangle size={30} color="#EF4444" />
          <h3 style={{ marginTop: '18px' }}>High Risk Students</h3>
          <h2 style={{ color: '#EF4444' }}>{riskDistribution.high}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Across all departments</p>
        </div>

        <div className="card">
          <FiUsers size={30} color="#6366F1" />
          <h3 style={{ marginTop: '18px' }}>Total Students</h3>
          <h2 style={{ color: '#6366F1' }}>{totalStudents}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Institution wide</p>
        </div>

        <div className="card">
          <FiTrendingUp size={30} color="#10B981" />
          <h3 style={{ marginTop: '18px' }}>Assessed</h3>
          <h2 style={{ color: '#10B981' }}>{assessments.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Students with an AI risk assessment</p>
        </div>

        <div className="card">
          <FiActivity size={30} color="#F59E0B" />
          <h3 style={{ marginTop: '18px' }}>Average Attendance</h3>
          <h2 style={{ color: '#F59E0B' }}>{averageAttendance}%</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Institution wide</p>
        </div>
      </div>

      {/* RISK DISTRIBUTION */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '22px', marginBottom: '35px' }}>
        <div className="card">
          <FiPieChart size={26} color="#10B981" />
          <h3 style={{ marginTop: '14px' }}>Low Risk</h3>
          <h2 style={{ color: '#10B981' }}>{riskDistribution.low}</h2>
        </div>

        <div className="card">
          <FiPieChart size={26} color="#F59E0B" />
          <h3 style={{ marginTop: '14px' }}>Medium Risk</h3>
          <h2 style={{ color: '#F59E0B' }}>{riskDistribution.medium}</h2>
        </div>

        <div className="card">
          <FiPieChart size={26} color="#EF4444" />
          <h3 style={{ marginTop: '14px' }}>High Risk</h3>
          <h2 style={{ color: '#EF4444' }}>{riskDistribution.high}</h2>
        </div>
      </div>

      {/* DEPARTMENT TABLE */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '22px' }}>Department Risk Summary</h2>

        {departments.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>No students on record yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '14px', textAlign: 'left' }}>Department</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Students</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Attendance</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>CGPA</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>High Risk</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Risk Level</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Percentage</th>
                </tr>
              </thead>

              <tbody>
                {departments.map((dept) => (
                  <tr key={dept.department} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '18px 14px' }}>{dept.department}</td>
                    <td style={{ textAlign: 'center' }}>{dept.students}</td>
                    <td style={{ textAlign: 'center' }}>{dept.attendance}%</td>
                    <td style={{ textAlign: 'center' }}>{dept.cgpa}</td>
                    <td style={{ textAlign: 'center' }}>{dept.highRisk}</td>
                    <td style={{ textAlign: 'center', fontWeight: '600', color: riskColor(dept.risk) }}>
                      {dept.risk}
                    </td>
                    <td style={{ textAlign: 'center' }}>{dept.percentage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* AI INSIGHTS + ADMIN ACTIONS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '35px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>AI Generated Insights</h2>

          {highRiskAssessments.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>No high-risk students flagged right now.</p>
          ) : (
            highRiskAssessments.slice(0, 6).map((assessment) => (
              <div
                key={assessment._id}
                style={{ padding: '14px', marginBottom: '14px', borderRadius: '10px', background: 'var(--color-bg-secondary)' }}
              >
                <strong>{assessment.student?.name}</strong>: {assessment.reason || 'Flagged as high risk.'}
              </div>
            ))
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '22px' }}>Recommended Actions</h2>

          {departments.filter((d) => d.risk === 'High').length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>No departments currently need urgent action.</p>
          ) : (
            departments
              .filter((d) => d.risk === 'High')
              .map((dept) => (
                <div
                  key={dept.department}
                  style={{ padding: '16px', marginBottom: '16px', borderLeft: '4px solid #6366F1', borderRadius: '10px', background: 'var(--color-bg-secondary)' }}
                >
                  <strong>Prioritize {dept.department}</strong>
                  <p style={{ marginTop: '8px', color: 'var(--color-text-secondary)' }}>
                    {dept.highRisk} of {dept.students} students in this department are High Risk ({dept.percentage}).
                  </p>
                </div>
              ))
          )}
        </div>
      </div>

      {/* SEMESTER ANALYTICS */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '22px' }}>Semester Analytics</h2>

        {semesterAnalytics.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>No students on record yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '14px', textAlign: 'left' }}>Semester</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Students</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Average CGPA</th>
                  <th style={{ padding: '14px', textAlign: 'center' }}>Attendance</th>
                </tr>
              </thead>

              <tbody>
                {semesterAnalytics.map((sem) => (
                  <tr key={sem.semester} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '18px 14px' }}>
                      <FiBookOpen style={{ marginRight: '8px', verticalAlign: 'middle' }} color="#6366F1" />
                      {sem.semester} Semester
                    </td>
                    <td style={{ textAlign: 'center' }}>{sem.students}</td>
                    <td style={{ textAlign: 'center' }}>{sem.averageCGPA}</td>
                    <td style={{ textAlign: 'center' }}>{sem.attendance}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* GENERATED REPORTS */}
      <div className="card" style={{ marginBottom: '35px' }}>
        <h2 style={{ marginBottom: '22px' }}>Generated Reports</h2>

        {reports.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)' }}>No reports generated yet.</p>
        ) : (
          reports.map((report) => (
            <div
              key={report._id}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px', marginBottom: '14px', borderRadius: '10px', background: 'var(--color-bg-secondary)' }}
            >
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <FiFileText color="#6366F1" />
                <div>
                  <strong>{report.title}</strong>
                  <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>{report.type}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                <FiCalendar />
                {new Date(report.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))
        )}
      </div>

      {/* QUICK OVERVIEW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '22px' }}>
        <div className="card">
          <h3 style={{ color: '#EF4444' }}>Departments at High Risk</h3>
          <h2>{highRiskDepartments}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Immediate administrative attention required.</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#F59E0B' }}>Reports Generated</h3>
          <h2>{reports.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Available for administrative review.</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#6366F1' }}>Average CGPA</h3>
          <h2>{averageCgpa}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Institution wide average.</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#10B981' }}>Total Counselors</h3>
          <h2>{counselors.length}</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>Across {departments.length} departments.</p>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AdminRisk
