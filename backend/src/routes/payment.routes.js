import { Router } from 'express'
import {
  createPayment,
  deletePayment,
  getPayment,
  getPayments,
  updatePayment,
} from '../controllers/payment.controller.js'
import { authorize } from '../middlewares/authorize.middleware.js'
import { validateRequest } from '../middlewares/validate.middleware.js'
import { idParamValidation } from '../validations/common.validation.js'
import {
  createPaymentValidation,
  paymentQueryValidation,
  updatePaymentValidation,
} from '../validations/payment.validation.js'

const router = Router()

router.get('/', authorize('ADMIN', 'STAFF'), paymentQueryValidation, validateRequest, getPayments)
router.get('/:id', authorize('ADMIN', 'STAFF'), idParamValidation, validateRequest, getPayment)
router.post(
  '/',
  authorize('ADMIN', 'STAFF'),
  createPaymentValidation,
  validateRequest,
  createPayment,
)
router.put(
  '/:id',
  authorize('ADMIN', 'STAFF'),
  [...idParamValidation, ...updatePaymentValidation],
  validateRequest,
  updatePayment,
)
router.delete('/:id', authorize('ADMIN'), idParamValidation, validateRequest, deletePayment)

export default router
