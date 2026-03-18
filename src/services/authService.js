import apiClient from '../api/client'

export async function loginRequest(payload) {
  const response = await apiClient.post('/auth/login', payload)
  return response.data.data
}

export async function registerRequest(payload) {
  const response = await apiClient.post('/auth/register', payload)
  return response.data.data
}

export async function meRequest() {
  const response = await apiClient.get('/auth/me')
  return response.data.data
}

export async function logoutRequest() {
  const response = await apiClient.post('/auth/logout')
  return response.data
}
