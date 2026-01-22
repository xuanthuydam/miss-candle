import { AppError } from './AppError.js';

export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message
    });
  }

  console.error(err);
  res.status(500).json({
    message: 'Internal Server Error'
  });
}
