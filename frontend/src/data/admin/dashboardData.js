export const dashboardData = {
  admin: {
    id: 'ADM001',
    name: 'Dr. Rajesh Kumar',
    designation: 'Institute Administrator',
    department: 'Administration',
    email: 'admin@edushield.ai',
    phone: '+91 9876543200',
    profileImage: '',
  },

  statistics: {
    totalStudents: 1248,
    totalCounselors: 18,
    highRiskStudents: 64,
    mediumRiskStudents: 282,
    lowRiskStudents: 902,
    activeCounselingSessions: 91,
    departments: 7,
  },

  institutionHealth: {
    wellbeingScore: 81,
    attendanceAverage: 84,
    cgpaAverage: 7.92,
    predictionAccuracy: 94,
  },

  departmentSummary: [
    {
      department: 'Computer Science & Engineering',
      students: 320,
      attendance: '84%',
      risk: 'High',
    },
    {
      department: 'Information Technology',
      students: 205,
      attendance: '88%',
      risk: 'Medium',
    },
    {
      department: 'Artificial Intelligence & Data Science',
      students: 168,
      attendance: '91%',
      risk: 'Low',
    },
    {
      department: 'Electronics & Communication',
      students: 192,
      attendance: '86%',
      risk: 'Medium',
    },
    {
      department: 'Mechanical Engineering',
      students: 143,
      attendance: '90%',
      risk: 'Low',
    },
    {
      department: 'Civil Engineering',
      students: 120,
      attendance: '89%',
      risk: 'Low',
    },
    {
      department: 'Electrical Engineering',
      students: 100,
      attendance: '87%',
      risk: 'Low',
    },
  ],

  recentActivity: [
    {
      id: 1,
      type: 'AI Prediction',
      message: 'Monthly institutional risk report generated.',
      time: '30 min ago',
    },
    {
      id: 2,
      type: 'Counselor',
      message:
        'New counselor assigned to Computer Science department.',
      time: '2 hours ago',
    },
    {
      id: 3,
      type: 'Student',
      message: '15 new students registered this week.',
      time: 'Today',
    },
    {
      id: 4,
      type: 'Analytics',
      message: 'Semester performance report published.',
      time: 'Yesterday',
    },
  ],

  quickActions: [
    'Manage Students',
    'Manage Counselors',
    'Generate Reports',
    'View Analytics',
    'Institution Settings',
  ],

  platformStatus: [
    {
      title: 'AI Engine',
      description: 'Operational • 94% Prediction Accuracy',
      color: '#10B981',
    },
    {
      title: 'Database',
      description: 'Last synchronized 12 minutes ago',
      color: '#3B82F6',
    },
    {
      title: 'Active Sessions',
      description: '96 users currently online',
      color: '#F59E0B',
    },
  ],

  summary: {
    message:
      'EduShield AI is operating normally across all departments. Student wellbeing has improved this month while the number of high-risk students remains stable. Continue monitoring counselor workload and prioritize intervention for newly identified high-risk students.',
  },
};