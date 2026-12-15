export const dashboardData = {
  counselor: {
    id: 'CNS001',
    name: 'Dr. Meera Kapoor',
    designation: 'Student Counselor',
    department: 'Student Wellness Cell',
    email: 'meera.kapoor@edushield.ai',
    phone: '+91 9876543210',
    profileImage: '',
  },

  statistics: {
    totalStudents: 156,
    activeCases: 24,
    highRiskStudents: 8,
    appointmentsToday: 6,
    pendingReports: 5,
    resolvedCases: 118,
  },

  riskDistribution: {
    low: 104,
    medium: 44,
    high: 8,
  },

  students: [
    {
      id: 1,
      name: 'Rahul Sharma',
      department: 'Computer Science',
      risk: 'High',
      attendance: '68%',
      stress: 'High',
    },
    {
      id: 2,
      name: 'Priya Singh',
      department: 'Electronics',
      risk: 'Medium',
      attendance: '81%',
      stress: 'Moderate',
    },
    {
      id: 3,
      name: 'Aman Verma',
      department: 'Mechanical',
      risk: 'Low',
      attendance: '93%',
      stress: 'Low',
    },
  ],

  upcomingAppointments: [
    {
      id: 'APT001',
      studentId: 'STU001',
      studentName: 'Rahul Sharma',
      time: '10:00 AM',
      mode: 'Offline',
      status: 'Scheduled',
      priority: 'High',
    },
    {
      id: 'APT002',
      studentId: 'STU014',
      studentName: 'Priya Singh',
      time: '11:30 AM',
      mode: 'Online',
      status: 'Scheduled',
      priority: 'Medium',
    },
    {
      id: 'APT003',
      studentId: 'STU026',
      studentName: 'Amit Verma',
      time: '02:00 PM',
      mode: 'Offline',
      status: 'Scheduled',
      priority: 'Low',
    },
  ],

  aiInsights: [
    {
      id: 1,
      title: 'Immediate Attention',
      text: 'Rahul Sharma shows consistently declining attendance and high stress.',
    },
    {
      id: 2,
      title: 'Attendance Alert',
      text: '5 students have dropped below the 75% attendance threshold.',
    },
    {
      id: 3,
      title: 'Positive Trend',
      text: 'Overall student wellbeing has improved by 6% this month.',
    },
  ],

  recentActivity: [
    {
      id: 1,
      type: 'Risk Assessment',
      message: 'AI detected increased stress for Rahul Sharma.',
      time: '20 min ago',
    },
    {
      id: 2,
      type: 'Counseling',
      message: 'Session completed with Priya Singh.',
      time: '1 hour ago',
    },
    {
      id: 3,
      type: 'Attendance',
      message: 'Attendance report updated for Semester 7.',
      time: '3 hours ago',
    },
    {
      id: 4,
      type: 'Academic',
      message: 'Mid-semester marks uploaded.',
      time: 'Yesterday',
    },
  ],

  summary:
    'EduShield AI has identified 8 students requiring immediate monitoring. Attendance has slightly improved this week while overall wellbeing remains stable. Schedule counseling sessions for students classified as High Risk before the next academic review.',

  quickActions: [
    'View High Risk Students',
    'Schedule Counseling',
    'Generate Reports',
    'Send Notifications',
  ],
}