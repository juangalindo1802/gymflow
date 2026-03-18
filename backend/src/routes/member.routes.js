import { Router } from 'express'
import {
  createMember,
  deleteMember,
  getMember,
  getMembers,
  updateMember,
} from '../controllers/member.controller.js'
import { authorize } from '../middlewares/authorize.middleware.js'
import { validateRequest } from '../middlewares/validate.middleware.js'
import { idParamValidation } from '../validations/common.validation.js'
import {
  createMemberValidation,
  memberQueryValidation,
  updateMemberValidation,
} from '../validations/member.validation.js'

const router = Router()

router.get('/', authorize('ADMIN', 'STAFF'), memberQueryValidation, validateRequest, getMembers)
router.get('/:id', authorize('ADMIN', 'STAFF'), idParamValidation, validateRequest, getMember)
router.post(
  '/',
  authorize('ADMIN', 'STAFF'),
  createMemberValidation,
  validateRequest,
  createMember,
)
router.put(
  '/:id',
  authorize('ADMIN', 'STAFF'),
  [...idParamValidation, ...updateMemberValidation],
  validateRequest,
  updateMember,
)
router.delete('/:id', authorize('ADMIN'), idParamValidation, validateRequest, deleteMember)

export default router
