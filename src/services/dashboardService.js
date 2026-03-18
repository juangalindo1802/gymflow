import apiClient from '../api/client'

export async function getDashboardMetrics() {
  const response = await apiClient.get('/dashboard')
  return response.data.data
}
