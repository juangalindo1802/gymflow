import { body, query } from 'express-validator'

export const membershipQueryValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['ACTIVE', 'PENDING', 'EXPIRED', 'CANCELLED']),
  query('memberId').optional().isUUID(),
  query('planId').optional().isUUID(),
]

export const createMembershipValidation = [
  body('memberId').isUUID().withMessage('A valid memberId is required'),
  body('planId').isUUID().withMessage('A valid planId is required'),
  body('startDate').isISO8601().toDate(),
  body('endDate').isISO8601().toDate(),
  body('status').optional().isIn(['ACTIVE', 'PENDING', 'EXPIRED', 'CANCELLED']),
]

export const updateMembershipValidation = createMembershipValidation.map((rule) =>
  rule.optional(),
)
