import { getDashboardMetrics } from '../services/dashboard.service.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

export const getDashboard = catchAsync(async (_req, res) => {
  const data = await getDashboardMetrics()
  return sendSuccess(res, {
    message: 'Dashboard metrics fetched successfully',
    data,
  })
})
