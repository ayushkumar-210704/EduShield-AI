import api from './api'

export const updateMyProfile = async (profileData) => {
  const response = await api.put('/profile/me', profileData)
  return response.data
}

export const changeMyPassword = async (currentPassword, newPassword) => {
  const response = await api.put('/profile/change-password', {
    currentPassword,
    newPassword,
  })
  return response.data
}
