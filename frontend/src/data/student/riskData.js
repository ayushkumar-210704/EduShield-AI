export const riskData = {
  overview: {
    overallRisk: "Low",
    riskScore: 28,
    wellbeingScore: 82,
    stressLevel: "Moderate",
    attendanceRisk: "Low",
    academicRisk: "Low",
    mentalHealthRisk: "Low",
    lastAssessment: "05 Aug 2026",
  },

  riskFactors: [
    {
      id: 1,
      title: "Attendance",
      score: 86,
      risk: "Low",
      description:
        "Attendance is above the recommended threshold.",
    },
    {
      id: 2,
      title: "Academic Performance",
      score: 84,
      risk: "Low",
      description:
        "Academic performance is consistent across subjects.",
    },
    {
      id: 3,
      title: "Assignment Completion",
      score: 93,
      risk: "Low",
      description:
        "Assignments are submitted before deadlines.",
    },
    {
      id: 4,
      title: "Stress Level",
      score: 62,
      risk: "Moderate",
      description:
        "Slight increase in stress detected during assessment weeks.",
    },
    {
      id: 5,
      title: "Sleep Pattern",
      score: 72,
      risk: "Moderate",
      description:
        "Average sleep duration is slightly below the recommended level.",
    },
  ],

  aiFindings: [
    "Attendance has improved consistently over the last month.",
    "Academic performance remains stable with no sudden decline.",
    "Stress level increases before examinations.",
    "No significant behavioural anomalies detected.",
    "Overall wellbeing has improved compared to the previous assessment.",
  ],

  recommendations: [
    "Maintain attendance above 85%.",
    "Continue submitting assignments on time.",
    "Practice stress management before examinations.",
    "Sleep for at least 7–8 hours daily.",
    "Schedule monthly counseling sessions for preventive support.",
  ],

  alerts: [
    {
      id: 1,
      level: "Info",
      message: "AI detected improved attendance this month.",
    },
    {
      id: 2,
      level: "Warning",
      message:
        "Stress level may increase during upcoming examinations.",
    },
  ],

  history: [
    {
      month: "Mar",
      riskScore: 46,
    },
    {
      month: "Apr",
      riskScore: 40,
    },
    {
      month: "May",
      riskScore: 36,
    },
    {
      month: "Jun",
      riskScore: 33,
    },
    {
      month: "Jul",
      riskScore: 30,
    },
    {
      month: "Aug",
      riskScore: 28,
    },
  ],

  counselor: {
    name: "Dr. Meera Kapoor",
    nextSession: "12 Aug 2026",
    status: "Scheduled",
  },
}