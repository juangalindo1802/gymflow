import { Router } from 'express'
import {
  createMembership,
  deleteMembership,
  getMembership,
  getMemberships,
  updateMembership,
} from '../controllers/membership.controller.js'
import { authorize } from '../middlewares/authorize.middleware.js'
import { validateRequest } from '../middlewares/validate.middleware.js'
import { idParamValidation } from '../validations/common.validation.js'
import {
  createMembershipValidation,
  membershipQueryValidation,
  updateMembershipValidation,
} from '../validations/membership.validation.js'

const router = Router()

router.get('/', authorize('ADMIN', 'STAFF'), membershipQueryValidation, validateRequest, getMemberships)
router.get('/:id', authorize('ADMIN', 'STAFF'), idParamValidation, validateRequest, getMembership)
router.post(
  '/',
  authorize('ADMIN', 'STAFF'),
  createMembershipValidation,
  validateRequest,
  createMembership,
)
router.put(
  '/:id',
  authorize('ADMIN', 'STAFF'),
  [...idParamValidation, ...updateMembershipValidation],
  validateRequest,
  updateMembership,
)
router.delete('/:id', authorize('ADMIN'), idParamValidation, validateRequest, deleteMembership)

export default router
