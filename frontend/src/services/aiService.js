import api from './api'

export const getAllLatestRiskAssessments = async () => {
  const response = await api.get('/risk-assessments/latest-all')
  return response.data
}

export const runAssessment = async (studentId) => {
  const response = await api.post(`/ai/assess/${studentId}`)
  return response.data
}

export const assessAllStudents = async () => {
  const response = await api.post('/ai/assess-all')
  return response.data
}
