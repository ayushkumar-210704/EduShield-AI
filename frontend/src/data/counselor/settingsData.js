export const settingsData = {
  account: {
    fullName: 'Dr. Meera Kapoor',
    email: 'meera.kapoor@edushield.ai',
    phone: '+91 9876543210',
    employeeId: 'EMP-CNS-001',
    department: 'Student Wellness Cell',
    designation: 'Student Counselor',
  },

  security: {
    twoFactorAuthentication: true,
    loginAlerts: true,
    passwordLastChanged: '2026-07-12',
  },

  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    highRiskAlerts: true,
    appointmentReminders: true,
    reportNotifications: true,
    studentMessages: true,
  },

  dashboard: {
    defaultView: 'Overview',
    studentsPerPage: 10,
    autoRefresh: true,
    refreshInterval: '5 Minutes',
  },

  appearance: {
    theme: 'System',
    fontSize: 'Medium',
    compactMode: false,
  },

  privacy: {
    showOnlineStatus: true,
    allowStudentMessages: true,
    shareAvailability: true,
  },

  preferences: {
    language: 'English',
    timezone: 'Asia/Kolkata',
    dateFormat: 'DD-MM-YYYY',
  },

  support: {
    helpDesk: 'support@edushield.ai',
    emergencyContact: '+91 1800-000-000',
  },
}