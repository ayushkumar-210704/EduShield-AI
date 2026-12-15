export const studentDashboardData = {
  student: {
    id: "STU001",
    name: "Ayush Kumar",
    email: "ayush@example.com",
    rollNumber: "2022CSE001",
    department: "Computer Science & Engineering",
    semester: 8,
    section: "A",
  },

  overview: {
    attendance: 86,
    cgpa: 8.42,
    creditsEarned: 142,
    totalCredits: 160,
    riskLevel: "Low",
  },

  stats: [
    {
      title: "Risk Level",
      value: "Low",
      badge: "success",
      color: "#F59E0B",
      icon: "⚠️",
    },
    {
      title: "Attendance",
      value: "86%",
      color: "#3B82F6",
      icon: "📅",
    },
    {
      title: "CGPA",
      value: 8.42,
      color: "#10B981",
      icon: "🎓",
    },
    {
      title: "Credits",
      value: "142/160",
      color: "#6C63FF",
      icon: "📚",
    },
  ],

  overviewTable: [
    ["Attendance", "86%"],
    ["CGPA", "8.42"],
    ["Risk Level", "Low"],
    ["Department", "Computer Science & Engineering"],
    ["Semester", "8th Semester"],
    ["Credits Earned", "142/160"],
  ],

  attendance: {
    present: 112,
    absent: 18,
    totalClasses: 130,
    percentage: 86,
  },

  performance: {
    assignmentsCompleted: 28,
    assignmentsPending: 2,
    quizzesCompleted: 11,
    projectsCompleted: 4,
  },

  recentActivities: [
    {
      id: 1,
      title: "Completed DBMS Assignment",
      date: "05 Aug 2026",
    },
    {
      id: 2,
      title: "Counseling Session Completed",
      date: "02 Aug 2026",
    },
    {
      id: 3,
      title: "AI Risk Assessment Updated",
      date: "30 Jul 2026",
    },
  ],

  upcomingTasks: [
    {
      id: 1,
      title: "Software Engineering Presentation",
      due: "10 Aug 2026",
    },
    {
      id: 2,
      title: "Compiler Design Practical",
      due: "13 Aug 2026",
    },
    {
      id: 3,
      title: "Mini Project Review",
      due: "15 Aug 2026",
    },
  ],

  riskFactors: [
    {
      factor: "Attendance",
      status: "Good",
    },
    {
      factor: "Academic Performance",
      status: "Good",
    },
    {
      factor: "Counseling",
      status: "Normal",
    },
  ],

  recommendations: [
    "Maintain attendance above 85%.",
    "Complete pending assignments before deadlines.",
    "Continue consistent academic performance.",
  ],

  notifications: [
    "Completed DBMS Assignment",
    "Counseling Session Completed",
    "AI Risk Assessment Updated",
  ],

  quickActions: [
    "Book Counseling",
    "View Attendance",
    "Download Report",
  ],
}