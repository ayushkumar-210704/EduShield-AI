import api from './api'

export const getMySessions = async (studentId) => {
  const response = await api.get(`/counseling-sessions/student/${studentId}`)
  return response.data
}

export const getSessionsByCounselor = async (counselorId) => {
  const response = await api.get(`/counseling-sessions/counselor/${counselorId}`)
  return response.data
}

export const createSession = async (sessionData) => {
  const response = await api.post('/counseling-sessions', sessionData)
  return response.data
}

export const updateSession = async (sessionId, sessionData) => {
  const response = await api.put(`/counseling-sessions/${sessionId}`, sessionData)
  return response.data
}

export const deleteSession = async (sessionId) => {
  const response = await api.delete(`/counseling-sessions/${sessionId}`)
  return response.data
}
