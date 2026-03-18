import * as planService from '../services/membershipPlan.service.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

export const getPlans = catchAsync(async (req, res) => {
  const data = await planService.listPlans(req.query)
  return sendSuccess(res, { message: 'Plans fetched successfully', data })
})

export const getPlan = catchAsync(async (req, res) => {
  const data = await planService.getPlanById(req.params.id)
  return sendSuccess(res, { message: 'Plan fetched successfully', data })
})

export const createPlan = catchAsync(async (req, res) => {
  const data = await planService.createPlan(req.body)
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Plan created successfully',
    data,
  })
})

export const updatePlan = catchAsync(async (req, res) => {
  const data = await planService.updatePlan(req.params.id, req.body)
  return sendSuccess(res, { message: 'Plan updated successfully', data })
})

export const deletePlan = catchAsync(async (req, res) => {
  await planService.deletePlan(req.params.id)
  return sendSuccess(res, { message: 'Plan deleted successfully' })
})
