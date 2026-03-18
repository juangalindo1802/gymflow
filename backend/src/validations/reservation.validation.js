import { body, query } from 'express-validator'

export const reservationQueryValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['CONFIRMED', 'CANCELLED', 'ATTENDED', 'NO_SHOW']),
  query('classId').optional().isUUID(),
  query('memberId').optional().isUUID(),
]

export const createReservationValidation = [
  body('classId').isUUID().withMessage('A valid classId is required'),
  body('memberId').isUUID().withMessage('A valid memberId is required'),
  body('reservationDate').optional().isISO8601().toDate(),
  body('status').optional().isIn(['CONFIRMED', 'CANCELLED', 'ATTENDED', 'NO_SHOW']),
]

export const updateReservationValidation = createReservationValidation.map((rule) =>
  rule.optional(),
)
