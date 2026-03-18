import * as classService from '../services/class.service.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

export const getClasses = catchAsync(async (req, res) => {
  const data = await classService.listClasses(req.query)
  return sendSuccess(res, { message: 'Classes fetched successfully', data })
})

export const getClass = catchAsync(async (req, res) => {
  const data = await classService.getClassById(req.params.id)
  return sendSuccess(res, { message: 'Class fetched successfully', data })
})

export const createClass = catchAsync(async (req, res) => {
  const data = await classService.createClass(req.body)
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Class created successfully',
    data,
  })
})

export const updateClass = catchAsync(async (req, res) => {
  const data = await classService.updateClass(req.params.id, req.body)
  return sendSuccess(res, { message: 'Class updated successfully', data })
})

export const deleteClass = catchAsync(async (req, res) => {
  await classService.deleteClass(req.params.id)
  return sendSuccess(res, { message: 'Class deleted successfully' })
})
