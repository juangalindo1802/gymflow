import { body, query } from 'express-validator'

export const paymentQueryValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['PAID', 'PENDING', 'FAILED', 'REFUNDED']),
  query('memberId').optional().isUUID(),
]

export const createPaymentValidation = [
  body('memberId').isUUID().withMessage('A valid memberId is required'),
  body('membershipId').optional().isUUID(),
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be valid'),
  body('paymentDate').isISO8601().toDate(),
  body('paymentMethod').isIn(['CASH', 'CARD', 'TRANSFER', 'YAPE', 'PLIN']),
  body('status').optional().isIn(['PAID', 'PENDING', 'FAILED', 'REFUNDED']),
  body('reference').optional().isString(),
  body('notes').optional().isString(),
]

export const updatePaymentValidation = createPaymentValidation.map((rule) =>
  rule.optional(),
)
