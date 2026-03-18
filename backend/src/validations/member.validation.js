import { body, query } from 'express-validator'

export const memberQueryValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('status').optional().isIn(['ACTIVE', 'INACTIVE', 'LEAD', 'BLOCKED']),
]

export const createMemberValidation = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('phone').optional({ values: 'null' }).isString(),
  body('birthDate').optional({ values: 'null' }).isISO8601().toDate(),
  body('gender')
    .optional({ values: 'null' })
    .isIn(['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY']),
  body('address').optional({ values: 'null' }).isString(),
  body('emergencyContactName').optional({ values: 'null' }).isString(),
  body('emergencyContactPhone').optional({ values: 'null' }).isString(),
  body('status').optional().isIn(['ACTIVE', 'INACTIVE', 'LEAD', 'BLOCKED']),
  body('joinedAt').optional({ values: 'null' }).isISO8601().toDate(),
  body('notes').optional({ values: 'null' }).isString(),
]
export const updateMemberValidation = [
  body('firstName').optional().trim().notEmpty().withMessage('First name is required'),
  body('lastName').optional().trim().notEmpty().withMessage('Last name is required'),
  body('email').optional().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('phone').optional({ values: 'null' }).isString(),
  body('birthDate').optional({ values: 'null' }).isISO8601().toDate(),
  body('gender')
    .optional({ values: 'null' })
    .isIn(['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY']),
  body('address').optional({ values: 'null' }).isString(),
  body('emergencyContactName').optional({ values: 'null' }).isString(),
  body('emergencyContactPhone').optional({ values: 'null' }).isString(),
  body('status').optional().isIn(['ACTIVE', 'INACTIVE', 'LEAD', 'BLOCKED']),
  body('joinedAt').optional({ values: 'null' }).isISO8601().toDate(),
  body('notes').optional({ values: 'null' }).isString(),
]
