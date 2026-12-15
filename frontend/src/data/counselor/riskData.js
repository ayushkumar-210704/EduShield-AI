export const riskData = {
  summary: {
    totalStudents: 156,
    lowRisk: 104,
    mediumRisk: 44,
    highRisk: 8,
    averageRiskScore: 39,
    lastUpdated: '2026-08-06',
    immediateCases: 8,
    counselingSessions: 12,
    successfulRecoveries: 31,
  },

  highRiskStudents: [
    {
      id: 'STU003',
      name: 'Amit Verma',
      department: 'Information Technology',
      semester: 7,
      attendance: 67,
      riskScore: 86,
      reason: 'Low attendance and declining academic performance',
      status: 'Urgent',
    },
    {
      id: 'STU011',
      name: 'Neha Sharma',
      department: 'Computer Science & Engineering',
      semester: 5,
      attendance: 68,
      riskScore: 81,
      reason: 'Poor wellbeing assessment',
      status: 'Immediate Follow-up',
    },
    {
      id: 'STU027',
      name: 'Karan Singh',
      department: 'Artificial Intelligence & Data Science',
      semester: 3,
      attendance: 63,
      riskScore: 76,
      reason: 'Multiple missed assignments',
      status: 'Pending Session',
    },
  ],

  weeklyTrend: [
    {
      label: 'Mon',
      value: 18,
    },
    {
      label: 'Tue',
      value: 21,
    },
    {
      label: 'Wed',
      value: 17,
    },
    {
      label: 'Thu',
      value: 24,
    },
    {
      label: 'Fri',
      value: 19,
    },
  ],

  riskFactors: [
    {
      factor: 'Attendance',
      percentage: 34,
    },
    {
      factor: 'Academic Performance',
      percentage: 29,
    },
    {
      factor: 'Assignment Completion',
      percentage: 17,
    },
    {
      factor: 'Wellbeing',
      percentage: 13,
    },
    {
      factor: 'Behaviour Pattern',
      percentage: 7,
    },
  ],

  aiInsights: [
    'Attendance remains the largest contributor to student risk.',
    'Most high-risk students belong to Semester 7.',
    'Overall institutional wellbeing has improved compared to last month.',
    'Assignment completion has increased by 8% this semester.',
  ],

  recommendations: [
    {
      title: 'Schedule Counseling',
      text: 'Arrange one-to-one sessions for all high-risk students.',
    },
    {
      title: 'Notify Faculty',
      text: 'Inform faculty advisors regarding attendance concerns.',
    },
    {
      title: 'Monitor Assignments',
      text: 'Track overdue submissions before the next evaluation.',
    },
    {
      title: 'Parent Communication',
      text: 'Contact guardians if risk remains high for two consecutive weeks.',
    },
  ],
}