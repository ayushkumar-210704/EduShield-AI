export const settingsData = {
  account: {
    fullName: 'Dr. Rajesh Kumar',
    email: 'admin@edushield.ai',
    phone: '+91 9876543200',
    employeeId: 'EMP-ADM-001',
    designation: 'Institute Administrator',
    department: 'Administration',
  },

  security: {
    twoFactorAuthentication: true,
    loginAlerts: true,
    passwordLastChanged: '2026-07-18',
    sessionTimeout: '30 Minutes',
  },

  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,

    systemAlerts: true,
    riskAlerts: true,
    counselorUpdates: true,
    reportNotifications: true,
    studentRegistrations: true,
  },

  dashboard: {
    defaultView: 'Institution Overview',
    autoRefresh: true,
    refreshInterval: '5 Minutes',
    analyticsCards: true,
  },

  appearance: {
    theme: 'System',
    fontSize: 'Medium',
    compactMode: false,
  },

  privacy: {
    activityLogging: true,
    auditTrail: true,
    allowDataExport: true,
  },

  institution: {
    instituteName: 'IIMT Engineering College',
    timezone: 'Asia/Kolkata',
    language: 'English',
    dateFormat: 'DD-MM-YYYY',
  },

  aiSettings: {
    aiMonitoring: true,
    automaticRiskPrediction: true,
    reportGeneration: true,
    predictionFrequency: 'Daily',
    confidenceThreshold: 90,
  },

  support: {
    helpDesk: 'support@edushield.ai',
    technicalSupport: '+91 1800-000-000',
  },
}