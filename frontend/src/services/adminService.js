import api from './api'

export const getAllReports = async () => {
  const response = await api.get('/reports')
  return response.data
}

export const getReportById = async (reportId) => {
  const response = await api.get(`/reports/${reportId}`)
  return response.data
}

export const createReport = async (reportData) => {
  const response = await api.post('/reports', reportData)
  return response.data
}

export const deleteReport = async (reportId) => {
  const response = await api.delete(`/reports/${reportId}`)
  return response.data
}
