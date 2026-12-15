import api from './api'

export const getMyLatestRisk = async (studentId) => {
  const response = await api.get(
    `/risk-assessments/student/${studentId}/latest`
  )
  return response.data
}

export const getMyRiskHistory = async (studentId) => {
  const response = await api.get(`/risk-assessments/student/${studentId}`)
  return response.data
}
