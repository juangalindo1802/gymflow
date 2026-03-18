import apiClient from '../api/client'

export async function getClasses(params = {}) {
  const response = await apiClient.get('/classes', { params })
  return response.data.data
}

export async function createClass(payload) {
  const response = await apiClient.post('/classes', payload)
  return response.data.data
}

export async function updateClass(id, payload) {
  const response = await apiClient.put(`/classes/${id}`, payload)
  return response.data.data
}

export async function deleteClass(id) {
  const response = await apiClient.delete(`/classes/${id}`)
  return response.data
}
