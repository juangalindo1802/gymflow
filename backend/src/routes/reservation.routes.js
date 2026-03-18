import { Router } from 'express'
import {
  createReservation,
  deleteReservation,
  getReservation,
  getReservations,
  updateReservation,
} from '../controllers/reservation.controller.js'
import { authorize } from '../middlewares/authorize.middleware.js'
import { validateRequest } from '../middlewares/validate.middleware.js'
import { idParamValidation } from '../validations/common.validation.js'
import {
  createReservationValidation,
  reservationQueryValidation,
  updateReservationValidation,
} from '../validations/reservation.validation.js'

const router = Router()

router.get('/', reservationQueryValidation, validateRequest, getReservations)
router.get('/:id', idParamValidation, validateRequest, getReservation)
router.post(
  '/',
  authorize('ADMIN', 'STAFF', 'MEMBER'),
  createReservationValidation,
  validateRequest,
  createReservation,
)
router.put(
  '/:id',
  authorize('ADMIN', 'STAFF', 'MEMBER'),
  [...idParamValidation, ...updateReservationValidation],
  validateRequest,
  updateReservation,
)
router.delete(
  '/:id',
  authorize('ADMIN', 'STAFF', 'MEMBER'),
  idParamValidation,
  validateRequest,
  deleteReservation,
)

export default router
