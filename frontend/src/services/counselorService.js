import api from './api'

export const getAllCounselors = async () => {
  const response = await api.get('/counselors')
  return response.data
}

export const getCounselorById = async (counselorId) => {
  const response = await api.get(`/counselors/${counselorId}`)
  return response.data
}

export const createCounselor = async (counselorData) => {
  const response = await api.post('/counselors', counselorData)
  return response.data
}

export const updateCounselor = async (counselorId, counselorData) => {
  const response = await api.put(`/counselors/${counselorId}`, counselorData)
  return response.data
}

export const deleteCounselor = async (counselorId) => {
  const response = await api.delete(`/counselors/${counselorId}`)
  return response.data
}
