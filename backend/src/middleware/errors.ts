import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', error);

  if (error.name === 'ZodError') {
    return res.status(400).json({
      error: 'Validation error',
      details: error.errors
    });
  }

  if (error.code === 'P2002') {
    return res.status(409).json({
      error: 'Resource already exists'
    });
  }

  if (error.code === 'P2025') {
    return res.status(404).json({
      error: 'Resource not found'
    });
  }

  res.status(500).json({
    error: 'Internal server error'
  });
};

export const notFound = (req: Request, res: Response) => {
  res.status(404).json({
    error: 'Route not found'
  });
};