import { ApiError } from '../utils/ApiError.js'

export function notFoundHandler(req, _res, next) {
  next(new ApiError(404, `Route ${req.originalUrl} not found`))
}
