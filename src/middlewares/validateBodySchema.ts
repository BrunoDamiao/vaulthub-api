import { FastifyRequest, FastifyReply } from 'fastify';
import { ZodType } from 'zod/v4';
import { ValidationError } from '@/core/errors/ValidationError';

export function validateBodySchema(schema: ZodType) {
  return async (req: FastifyRequest, reply: FastifyReply) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      throw new ValidationError(result.error);
    }
    req.body = result.data;
  };
}