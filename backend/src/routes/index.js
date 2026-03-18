import { Router } from 'express'
import authRoutes from './auth.routes.js'
import classRoutes from './class.routes.js'
import dashboardRoutes from './dashboard.routes.js'
import memberRoutes from './member.routes.js'
import membershipRoutes from './membership.routes.js'
import paymentRoutes from './payment.routes.js'
import planRoutes from './plan.routes.js'
import reservationRoutes from './reservation.routes.js'

const router = Router()

router.use('/auth', authRoutes)
router.use('/members', memberRoutes)
router.use('/plans', planRoutes)
router.use('/memberships', membershipRoutes)
router.use('/payments', paymentRoutes)
router.use('/classes', classRoutes)
router.use('/reservations', reservationRoutes)
router.use('/dashboard', dashboardRoutes)

export default router
