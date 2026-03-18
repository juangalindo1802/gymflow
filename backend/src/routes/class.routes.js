import { Router } from 'express'
import {
  createClass,
  deleteClass,
  getClass,
  getClasses,
  updateClass,
} from '../controllers/class.controller.js'
import { authorize } from '../middlewares/authorize.middleware.js'
import { validateRequest } from '../middlewares/validate.middleware.js'
import { classQueryValidation, createClassValidation, updateClassValidation } from '../validations/class.validation.js'
import { idParamValidation } from '../validations/common.validation.js'

const router = Router()

router.get('/', authorize('ADMIN', 'STAFF', 'MEMBER'), classQueryValidation, validateRequest, getClasses)
router.get('/:id', authorize('ADMIN', 'STAFF', 'MEMBER'), idParamValidation, validateRequest, getClass)
router.post('/', authorize('ADMIN', 'STAFF'), createClassValidation, validateRequest, createClass)
router.put(
  '/:id',
  authorize('ADMIN', 'STAFF'),
  [...idParamValidation, ...updateClassValidation],
  validateRequest,
  updateClass,
)
router.delete('/:id', authorize('ADMIN'), idParamValidation, validateRequest, deleteClass)

export default router
