import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { prisma } from '../config/prisma.js'
import { ApiError } from '../utils/ApiError.js'
import { catchAsync } from '../utils/catchAsync.js'

export const authenticate = catchAsync(async (req, _res, next) => {
  const authHeader = req.headers.authorization
  const token =
    req.cookies?.token ||
    (authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null)

  if (!token) {
    throw new ApiError(401, 'Authentication token is required')
  }

  const payload = jwt.verify(token, env.jwtSecret)
  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      status: true,
    },
  })

  if (!user) {
    throw new ApiError(401, 'Authenticated user was not found')
  }

  req.user = user
  next()
})
