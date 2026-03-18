import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { prisma } from '../config/prisma.js'
import { env } from '../config/env.js'
import { ApiError } from '../utils/ApiError.js'

function signToken(userId) {
  return jwt.sign({ userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn })
}

function sanitizeUser(user) {
  const { password, ...safeUser } = user
  return safeUser
}

export async function registerUser(payload) {
  const existingUser = await prisma.user.findUnique({
    where: { email: payload.email },
  })

  if (existingUser) {
    throw new ApiError(409, 'A user with this email already exists')
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10)

  const user = await prisma.user.create({
    data: {
      ...payload,
      role: 'MEMBER',
      password: hashedPassword,
    },
  })

  return {
    user: sanitizeUser(user),
    token: signToken(user.id),
  }
}

export async function loginUser(email, password) {
  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) {
    throw new ApiError(401, 'Invalid email or password')
  }

  const isValidPassword = await bcrypt.compare(password, user.password)

  if (!isValidPassword) {
    throw new ApiError(401, 'Invalid email or password')
  }

  return {
    user: sanitizeUser(user),
    token: signToken(user.id),
  }
}

export async function getCurrentUser(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) {
    throw new ApiError(404, 'User not found')
  }

  return sanitizeUser(user)
}
