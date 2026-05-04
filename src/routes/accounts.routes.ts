import { FastifyInstance } from 'fastify';
import { authorize } from '@/security/rbac/authorize.middleware';
import { authenticate } from '@/security/auth/authenticate.middleware';
import { validateBodySchema, validateParamsSchema } from '@/middlewares/index';
import { uuidParamSchema, createAccountSchema, updateAccountSchema } from '@/schemas/index';
import { 
  AccountCreateController,
  AccountListController,
  AccountReadController,
  AccountUpdateController,
  AccountDeleteController,
 } from '@/controllers/account/index';
import { createResourceRateLimit } from '@/infrastructure/http/rateLimit/rateLimitConfig';
import {
  createAccountRouteSchema, 
  deleteAccountRouteSchema, 
  listAccountRouteSchema,
  readAccountRouteSchema,
  updateAccountRouteSchema
} from '@/docs/schemas/account.schema';

export async function accountRoutes(app: FastifyInstance): Promise<void> {

  /** list accounts */
  app.get('/', {
    schema: listAccountRouteSchema,
    preHandler: [
      authenticate,
      authorize('accounts:read'),
    ],
  }, new AccountListController().handle);

  /** read account */
  app.get('/:id', {
    schema: readAccountRouteSchema,
    preHandler: [
      authenticate,
      authorize('accounts:read'),
      validateParamsSchema(uuidParamSchema),
    ],
  }, new AccountReadController().handle);

  /** create account */
  app.post('/', {
    schema: createAccountRouteSchema,
    ...createResourceRateLimit,
    preHandler: [
      authenticate,
      authorize('accounts:create'),
      validateBodySchema(createAccountSchema),
    ],
  }, new AccountCreateController().handle);

  /** update account */
  app.put('/:id', {
    schema: updateAccountRouteSchema,
    preHandler: [
      authenticate,
      authorize('accounts:update'),
      validateParamsSchema(uuidParamSchema),
      validateBodySchema(updateAccountSchema),
    ],
  }, new AccountUpdateController().handle);

  /** delete account */
  app.delete('/:id', {
    schema: deleteAccountRouteSchema,
    preHandler: [
      authenticate,
      authorize('accounts:delete'),
      validateParamsSchema(uuidParamSchema),
    ],
  }, new AccountDeleteController().handle);
}