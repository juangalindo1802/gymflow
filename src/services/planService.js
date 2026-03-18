import apiClient from '../api/client'

export async function getPlans(params = {}) {
  const response = await apiClient.get('/plans', { params })
  return response.data.data
}

export async function createPlan(payload) {
  const response = await apiClient.post('/plans', payload)
  return response.data.data
}

export async function updatePlan(id, payload) {
  const response = await apiClient.put(`/plans/${id}`, payload)
  return response.data.data
}

export async function deletePlan(id) {
  const response = await apiClient.delete(`/plans/${id}`)
  return response.data
}
