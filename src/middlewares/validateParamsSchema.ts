import { FastifyRequest, FastifyReply } from 'fastify';
import { ZodType } from 'zod/v4';
import { ValidationError } from '@/core/errors/ValidationError';

export function validateParamsSchema(schema: ZodType) {
  return async (req: FastifyRequest, reply: FastifyReply) => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      throw new ValidationError(result.error);
    }
    req.params = result.data;
  };
}