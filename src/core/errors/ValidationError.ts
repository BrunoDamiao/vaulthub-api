import { ZodError } from 'zod/v4';
import { AppError } from '@/core/errors';

export class ValidationError extends AppError {
//   public readonly statusCode = 400;
//   public readonly code = 'VALIDATION_ERROR';
  public readonly details: { field: string; message: string }[];

  constructor(zodError: ZodError) {
    super('Dados inválidos', 'VALIDATION_ERROR', 400);
    this.name = 'ValidationError';
    this.details = zodError.issues.map(issue => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
  }
}