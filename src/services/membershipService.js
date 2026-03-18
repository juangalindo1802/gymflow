import apiClient from '../api/client'

export async function getMemberships(params = {}) {
  const response = await apiClient.get('/memberships', { params })
  return response.data.data
}

export async function createMembership(payload) {
  const response = await apiClient.post('/memberships', payload)
  return response.data.data
}

export async function updateMembership(id, payload) {
  const response = await apiClient.put(`/memberships/${id}`, payload)
  return response.data.data
}

export async function deleteMembership(id) {
  const response = await apiClient.delete(`/memberships/${id}`)
  return response.data
}
