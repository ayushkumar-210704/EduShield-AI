export const riskModelData = {
  model: {
    name: 'EduShield AI Risk Prediction Model',
    version: 'v1.0',
    accuracy: 94.2,
    lastTrained: '2026-07-28',
  },

  factors: [
    {
      factor: 'Attendance',
      weight: 30,
      contribution: 18,
      status: 'Medium',
    },
    {
      factor: 'Academic Performance',
      weight: 30,
      contribution: 10,
      status: 'Low',
    },
    {
      factor: 'Assignment Completion',
      weight: 15,
      contribution: 4,
      status: 'Low',
    },
    {
      factor: 'Wellbeing Assessment',
      weight: 15,
      contribution: 6,
      status: 'Low',
    },
    {
      factor: 'Behavior Pattern',
      weight: 10,
      contribution: 4,
      status: 'Low',
    },
  ],

  thresholds: {
    low: {
      min: 0,
      max: 40,
      label: 'Low Risk',
      color: '#10B981',
    },
    medium: {
      min: 41,
      max: 70,
      label: 'Medium Risk',
      color: '#F59E0B',
    },
    high: {
      min: 71,
      max: 100,
      label: 'High Risk',
      color: '#EF4444',
    },
  },

  aiSummary: {
    currentRisk: 'Low',
    confidence: '94%',
    explanation:
      'The student demonstrates stable academic performance with good assignment completion. Attendance requires improvement but overall wellbeing indicators remain positive.',
  },

  futurePrediction: {
    nextMonth: 'Low',
    nextSemester: 'Low',
    probabilityOfImprovement: '89%',
  },
}