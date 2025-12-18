import { Prisma } from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      code: 'VALIDATION_ERROR',
      message: 'Validation failed',
      details: err.issues,
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(409).json({
        code: 'CONFLICT',
        message: 'Contact already exists with this email',
      });
    }

    if (err.code === 'P2025') {
      return res.status(404).json({
        code: 'NOT_FOUND',
        message: 'Contact not found',
      });
    }
  }

  // Fallback error
  console.error('Unexpected error:', err);
  return res.status(500).json({
    code: 'INTERNAL_ERROR',
    message: 'Internal server error',
  });
}
