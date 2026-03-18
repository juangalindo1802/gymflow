import * as reservationService from '../services/reservation.service.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

export const getReservations = catchAsync(async (req, res) => {
  const data = await reservationService.listReservations(req.query)
  return sendSuccess(res, { message: 'Reservations fetched successfully', data })
})

export const getReservation = catchAsync(async (req, res) => {
  const data = await reservationService.getReservationById(req.params.id)
  return sendSuccess(res, { message: 'Reservation fetched successfully', data })
})

export const createReservation = catchAsync(async (req, res) => {
  const data = await reservationService.createReservation(req.body)
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Reservation created successfully',
    data,
  })
})

export const updateReservation = catchAsync(async (req, res) => {
  const data = await reservationService.updateReservation(req.params.id, req.body)
  return sendSuccess(res, { message: 'Reservation updated successfully', data })
})

export const deleteReservation = catchAsync(async (req, res) => {
  await reservationService.deleteReservation(req.params.id)
  return sendSuccess(res, { message: 'Reservation deleted successfully' })
})
