import * as memberService from '../services/member.service.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

export const getMembers = catchAsync(async (req, res) => {
  const data = await memberService.listMembers(req.query)
  return sendSuccess(res, { message: 'Members fetched successfully', data })
})

export const getMember = catchAsync(async (req, res) => {
  const data = await memberService.getMemberById(req.params.id)
  return sendSuccess(res, { message: 'Member fetched successfully', data })
})

export const createMember = catchAsync(async (req, res) => {
  const data = await memberService.createMember(req.body)
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Member created successfully',
    data,
  })
})

export const updateMember = catchAsync(async (req, res) => {
  const data = await memberService.updateMember(req.params.id, req.body)
  return sendSuccess(res, { message: 'Member updated successfully', data })
})

export const deleteMember = catchAsync(async (req, res) => {
  await memberService.deleteMember(req.params.id)
  return sendSuccess(res, { message: 'Member deleted successfully' })
})
