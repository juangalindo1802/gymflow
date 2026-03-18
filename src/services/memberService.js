import apiClient from '../api/client'

export async function getMembers(params = {}) {
  const response = await apiClient.get('/members', { params })
  return response.data.data
}

export async function createMember(payload) {
  const response = await apiClient.post('/members', payload)
  return response.data.data
}

export async function updateMember(id, payload) {
  const response = await apiClient.put(`/members/${id}`, payload)
  return response.data.data
}

export async function deleteMember(id) {
  const response = await apiClient.delete(`/members/${id}`)
  return response.data
}
