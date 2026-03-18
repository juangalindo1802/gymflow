import * as membershipService from '../services/membership.service.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

export const getMemberships = catchAsync(async (req, res) => {
  const data = await membershipService.listMemberships(req.query)
  return sendSuccess(res, { message: 'Memberships fetched successfully', data })
})

export const getMembership = catchAsync(async (req, res) => {
  const data = await membershipService.getMembershipById(req.params.id)
  return sendSuccess(res, { message: 'Membership fetched successfully', data })
})

export const createMembership = catchAsync(async (req, res) => {
  const data = await membershipService.createMembership(req.body)
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Membership created successfully',
    data,
  })
})

export const updateMembership = catchAsync(async (req, res) => {
  const data = await membershipService.updateMembership(req.params.id, req.body)
  return sendSuccess(res, { message: 'Membership updated successfully', data })
})

export const deleteMembership = catchAsync(async (req, res) => {
  await membershipService.deleteMembership(req.params.id)
  return sendSuccess(res, { message: 'Membership deleted successfully' })
})
