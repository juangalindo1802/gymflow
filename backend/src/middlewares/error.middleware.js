import jwt from 'jsonwebtoken'
import { Prisma } from '@prisma/client'
import { env } from '../config/env.js'
import { sendError } from '../utils/response.js'

export function errorHandler(error, _req, res, _next) {
  let statusCode = error.statusCode || 500
  let message = error.message || 'Internal server error'
  let errors = error.errors || null

  if (error.message === 'Origin not allowed by CORS') {
    statusCode = 403
    message = 'Request origin is not allowed'
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      statusCode = 409
      message = 'A unique field already exists'
      errors = error.meta ? [error.meta] : null
    }

    if (error.code === 'P2025') {
      statusCode = 404
      message = 'Requested resource was not found'
    }
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400
    message = 'Database validation error'
  }

  if (error instanceof jwt.JsonWebTokenError) {
    statusCode = 401
    message = 'Invalid authentication token'
  }

  if (error instanceof jwt.TokenExpiredError) {
    statusCode = 401
    message = 'Authentication token has expired'
  }

  if (env.nodeEnv !== 'production') {
    console.error(error)
  }

  return sendError(res, {
    statusCode,
    message,
    errors: Array.isArray(errors) || errors === null ? errors : [errors],
  })
}
