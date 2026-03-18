import { body, query } from 'express-validator'

export const classQueryValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'FULL']),
  query('date').optional().isISO8601(),
]

export const createClassValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').optional().isString(),
  body('trainerName').trim().notEmpty().withMessage('Trainer name is required'),
  body('date').isISO8601().toDate(),
  body('startTime').matches(/^([01]\d|2[0-3]):([0-5]\d)$/),
  body('endTime').matches(/^([01]\d|2[0-3]):([0-5]\d)$/),
  body('capacity').isInt({ min: 1 }),
  body('enrolledCount').optional().isInt({ min: 0 }),
  body('status').optional().isIn(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'FULL']),
]

export const updateClassValidation = createClassValidation.map((rule) => rule.optional())
