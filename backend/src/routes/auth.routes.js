import { Router } from 'express'
import { login, logout, me, register } from '../controllers/auth.controller.js'
import { authenticate } from '../middlewares/auth.middleware.js'
import { validateRequest } from '../middlewares/validate.middleware.js'
import { loginValidation, registerValidation } from '../validations/auth.validation.js'

const router = Router()

router.post('/register', registerValidation, validateRequest, register)
router.post('/login', loginValidation, validateRequest, login)
router.get('/me', authenticate, me)
router.post('/logout', authenticate, logout)

export default router
