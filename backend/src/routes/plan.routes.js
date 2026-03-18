import { Router } from 'express'
import {
  createPlan,
  deletePlan,
  getPlan,
  getPlans,
  updatePlan,
} from '../controllers/membershipPlan.controller.js'
import { authorize } from '../middlewares/authorize.middleware.js'
import { validateRequest } from '../middlewares/validate.middleware.js'
import { idParamValidation } from '../validations/common.validation.js'
import {
  createPlanValidation,
  planQueryValidation,
  updatePlanValidation,
} from '../validations/plan.validation.js'

const router = Router()

router.get('/', planQueryValidation, validateRequest, getPlans)
router.get('/:id', idParamValidation, validateRequest, getPlan)
router.post('/', authorize('ADMIN', 'STAFF'), createPlanValidation, validateRequest, createPlan)
router.put(
  '/:id',
  authorize('ADMIN', 'STAFF'),
  [...idParamValidation, ...updatePlanValidation],
  validateRequest,
  updatePlan,
)
router.delete('/:id', authorize('ADMIN'), idParamValidation, validateRequest, deletePlan)

export default router
