import apiClient from '../api/client'

export async function getPayments(params = {}) {
  const response = await apiClient.get('/payments', { params })
  return response.data.data
}

export async function createPayment(payload) {
  const response = await apiClient.post('/payments', payload)
  return response.data.data
}

export async function updatePayment(id, payload) {
  const response = await apiClient.put(`/payments/${id}`, payload)
  return response.data.data
}

export async function deletePayment(id) {
  const response = await apiClient.delete(`/payments/${id}`)
  return response.data
}
