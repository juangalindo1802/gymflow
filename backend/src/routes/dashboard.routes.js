import { Router } from 'express'
import { getDashboard } from '../controllers/dashboard.controller.js'
import { authorize } from '../middlewares/authorize.middleware.js'

const router = Router()

router.get('/', authorize('ADMIN', 'STAFF'), getDashboard)

export default router
