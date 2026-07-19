import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
  message: string;
}

export class CustomError extends Error implements AppError {
  statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'CustomError';
  }
}

export const errorHandler = (
  err: AppError | Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', err);

  const statusCode =
    err instanceof CustomError ? err.statusCode : err instanceof Error ? 500 : 500;
  const message = err instanceof Error ? err.message : 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err instanceof Error ? err.stack : undefined }),
  });
};
