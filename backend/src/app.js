import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { authenticate } from './middlewares/auth.middleware.js'
import { errorHandler } from './middlewares/error.middleware.js'
import { notFoundHandler } from './middlewares/notFound.middleware.js'
import routes from './routes/index.js'
import { sendSuccess } from './utils/response.js'

const app = express()

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.clientUrls.includes(origin)) {
        callback(null, true)
        return
      }

      callback(new Error('Origin not allowed by CORS'))
    },
    credentials: true,
  }),
)
app.use(helmet())
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.get('/api/health', (_req, res) => {
  return sendSuccess(res, {
    message: 'GymFlow API is running',
    data: {
      env: env.nodeEnv,
      uptime: process.uptime(),
      allowedOrigins: env.clientUrls,
    },
  })
})

app.use('/api', (req, res, next) => {
  if (req.path.startsWith('/auth')) {
    return next()
  }

  return authenticate(req, res, next)
})

app.use('/api', routes)
app.use(notFoundHandler)
app.use(errorHandler)

export default app
