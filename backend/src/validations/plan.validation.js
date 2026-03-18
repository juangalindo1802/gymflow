import { body, query } from 'express-validator'

export const planQueryValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('isActive').optional().isBoolean(),
]

export const createPlanValidation = [
  body('name').trim().notEmpty().withMessage('Plan name is required'),
  body('description').optional().isString(),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a valid amount'),
  body('durationInDays').isInt({ min: 1 }).withMessage('Duration must be valid'),
  body('features').isArray({ min: 1 }).withMessage('Features must be an array'),
  body('isActive').optional().isBoolean(),
]

export const updatePlanValidation = createPlanValidation.map((rule) => rule.optional())
