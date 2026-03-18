import * as paymentService from '../services/payment.service.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

export const getPayments = catchAsync(async (req, res) => {
  const data = await paymentService.listPayments(req.query)
  return sendSuccess(res, { message: 'Payments fetched successfully', data })
})

export const getPayment = catchAsync(async (req, res) => {
  const data = await paymentService.getPaymentById(req.params.id)
  return sendSuccess(res, { message: 'Payment fetched successfully', data })
})

export const createPayment = catchAsync(async (req, res) => {
  const data = await paymentService.createPayment(req.body)
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Payment created successfully',
    data,
  })
})

export const updatePayment = catchAsync(async (req, res) => {
  const data = await paymentService.updatePayment(req.params.id, req.body)
  return sendSuccess(res, { message: 'Payment updated successfully', data })
})

export const deletePayment = catchAsync(async (req, res) => {
  await paymentService.deletePayment(req.params.id)
  return sendSuccess(res, { message: 'Payment deleted successfully' })
})
