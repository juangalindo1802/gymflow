import {
  getCurrentUser,
  loginUser,
  registerUser,
} from '../services/auth.service.js'
import { env } from '../config/env.js'
import { catchAsync } from '../utils/catchAsync.js'
import { sendSuccess } from '../utils/response.js'

function setAuthCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 7,
  })
}

export const register = catchAsync(async (req, res) => {
  const result = await registerUser(req.body)
  setAuthCookie(res, result.token)
  return sendSuccess(res, {
    statusCode: 201,
    message: 'User registered successfully',
    data: result,
  })
})

export const login = catchAsync(async (req, res) => {
  const result = await loginUser(req.body.email, req.body.password)
  setAuthCookie(res, result.token)
  return sendSuccess(res, {
    message: 'Login successful',
    data: result,
  })
})

export const me = catchAsync(async (req, res) => {
  const user = await getCurrentUser(req.user.id)
  return sendSuccess(res, {
    message: 'Authenticated user fetched successfully',
    data: user,
  })
})

export const logout = catchAsync(async (_req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
  })

  return sendSuccess(res, {
    message: 'Logout successful',
  })
})
