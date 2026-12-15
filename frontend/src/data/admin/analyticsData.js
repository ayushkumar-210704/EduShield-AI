export const analyticsData = {
  overview: {
    totalStudents: 1248,
    totalCounselors: 18,
    totalDepartments: 7,
    overallWellbeing: 81,
    predictionAccuracy: 94,
    averageAttendance: 84,
    averageCGPA: 7.92,
  },

  riskDistribution: {
    low: 902,
    medium: 282,
    high: 64,
  },

  departmentAnalytics: [
    {
      department: 'Computer Science & Engineering',
      students: 320,
      attendance: 86,
      cgpa: 8.12,
      highRisk: 18,
    },
    {
      department: 'Information Technology',
      students: 205,
      attendance: 83,
      cgpa: 7.91,
      highRisk: 12,
    },
    {
      department: 'Artificial Intelligence & Data Science',
      students: 168,
      attendance: 89,
      cgpa: 8.44,
      highRisk: 7,
    },
    {
      department: 'Electronics & Communication',
      students: 192,
      attendance: 81,
      cgpa: 7.54,
      highRisk: 10,
    },
    {
      department: 'Mechanical Engineering',
      students: 143,
      attendance: 79,
      cgpa: 7.33,
      highRisk: 8,
    },
    {
      department: 'Civil Engineering',
      students: 120,
      attendance: 85,
      cgpa: 7.88,
      highRisk: 5,
    },
    {
      department: 'Electrical Engineering',
      students: 100,
      attendance: 84,
      cgpa: 7.72,
      highRisk: 4,
    },
  ],

  semesterAnalytics: [
    {
      semester: '1st',
      students: 180,
      averageCGPA: 8.10,
      attendance: 88,
    },
    {
      semester: '3rd',
      students: 210,
      averageCGPA: 7.82,
      attendance: 84,
    },
    {
      semester: '5th',
      students: 365,
      averageCGPA: 7.95,
      attendance: 82,
    },
    {
      semester: '7th',
      students: 493,
      averageCGPA: 7.80,
      attendance: 81,
    },
  ],

  monthlyTrend: [
    {
      month: 'Jan',
      attendance: 82,
      wellbeing: 76,
      risk: 46,
    },
    {
      month: 'Feb',
      attendance: 83,
      wellbeing: 77,
      risk: 44,
    },
    {
      month: 'Mar',
      attendance: 84,
      wellbeing: 79,
      risk: 42,
    },
    {
      month: 'Apr',
      attendance: 83,
      wellbeing: 80,
      risk: 41,
    },
    {
      month: 'May',
      attendance: 85,
      wellbeing: 81,
      risk: 39,
    },
    {
      month: 'Jun',
      attendance: 84,
      wellbeing: 81,
      risk: 38,
    },
  ],

  aiInsights: [
    'Institution-wide wellbeing has improved by 6% compared to last semester.',
    'Attendance is the strongest predictor of academic risk.',
    'Semester 7 students require the highest counseling support.',
    'AI prediction accuracy remains above 94%.',
    'Computer Science department has the highest number of active counseling cases.',
  ],

  generatedReports: [
    {
      id: 'RPT001',
      title: 'Monthly Risk Analysis',
      generatedOn: '2026-08-01',
    },
    {
      id: 'RPT002',
      title: 'Department Performance Report',
      generatedOn: '2026-07-28',
    },
    {
      id: 'RPT003',
      title: 'Attendance Analytics',
      generatedOn: '2026-07-20',
    },
  ],
}