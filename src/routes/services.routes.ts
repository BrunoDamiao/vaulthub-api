import { FastifyInstance } from 'fastify';
import { authorize } from '@/security/rbac/authorize.middleware';
import { authenticate } from '@/security/auth/authenticate.middleware';
import { validateBodySchema, validateParamsSchema } from '@/middlewares';
import { uuidParamSchema, createServiceSchema, updateServiceSchema } from '@/schemas/index';
import { createResourceRateLimit } from '@/infrastructure/http/rateLimit/rateLimitConfig';
import { 
  ServiceCreateController,
  ServiceListController,
  ServiceUpdateController,
  ServiceDeleteController,
  ServiceImageController
} from '@/controllers/service';
import {
  createServiceRouteSchema,
  deleteServiceRouteSchema,
  listServiceRouteSchema,
  uploadImageUserRouteSchema,
  updateServiceRouteSchema
} from '@/docs/schemas/service.schema';

export async function serviceRoutes(app: FastifyInstance): Promise<void> {

  /** list services (all or by categoryId) */
  app.get('/', {
    schema: listServiceRouteSchema,
    preHandler: [
      authenticate,
      authorize('services:read'),
    ],
  }, new ServiceListController().handle);

  /** create service */
  app.post('/', {
    schema: createServiceRouteSchema,
    ...createResourceRateLimit,
    preHandler: [
      authenticate,
      authorize('services:create'),
      validateBodySchema(createServiceSchema)
    ],
  }, new ServiceCreateController().handle);

  /** update service */
  app.put('/:id', {
    schema: updateServiceRouteSchema,
    preHandler: [
      authenticate,
      authorize('services:update'),
      validateParamsSchema(uuidParamSchema),
      validateBodySchema(updateServiceSchema),
    ],
  }, new ServiceUpdateController().handle);

  /** delete service */
  app.delete('/:id', {
    schema: deleteServiceRouteSchema,
    preHandler: [
      authenticate,
      authorize('services:delete'),
      validateParamsSchema(uuidParamSchema),
    ],
  }, new ServiceDeleteController().handle);

  /** upload image service */
  app.patch('/:id/image', {
    schema: uploadImageUserRouteSchema,
    preHandler: [
      authenticate, 
      authorize('services:update'), 
      validateParamsSchema(uuidParamSchema)],
  }, new ServiceImageController().handle);
}