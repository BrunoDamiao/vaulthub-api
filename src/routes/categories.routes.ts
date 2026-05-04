import { FastifyInstance } from 'fastify';
import { authorize } from '@/security/rbac/authorize.middleware';
import { authenticate } from '@/security/auth/authenticate.middleware';
import { validateBodySchema, validateParamsSchema } from '@/middlewares/index';
import { createResourceRateLimit } from '@/infrastructure/http/rateLimit/rateLimitConfig';
import { uuidParamSchema, createCategorySchema, updateCategorySchema } from '@/schemas/index';
import { 
    CategoryCreateController,
    CategoryListController,
    CategoryUpdateController,
    CategoryDeleteController
 } from '@/controllers/category/index';
import {
  createCategoryRouteSchema,
  deleteCategoryRouteSchema,
  listCategoryRouteSchema,
  updateCategoryRouteSchema
} from '@/docs/schemas/category.schema';

export async function categoryRoutes(app: FastifyInstance): Promise<void> {

  /** list categories */
  app.get('/', {
    schema: listCategoryRouteSchema,
    preHandler: [
      authenticate,
      authorize('categories:read'),
    ],
  }, new CategoryListController().handle);

  /** create category */
  app.post('/', {
    schema: createCategoryRouteSchema,
    ...createResourceRateLimit,
    preHandler: [
      authenticate,
      authorize('categories:create'),
      validateBodySchema(createCategorySchema),
    ],
  }, new CategoryCreateController().handle);

  /** update category */
  app.put('/:id', {
    schema: updateCategoryRouteSchema,
    preHandler: [
      authenticate,
      authorize('categories:update'),
      validateParamsSchema(uuidParamSchema),
      validateBodySchema(updateCategorySchema),
    ],
  }, new CategoryUpdateController().handle);

  /** delete category */
  app.delete('/:id', {
    schema: deleteCategoryRouteSchema,
    preHandler: [
      authenticate,
      authorize('categories:delete'),
      validateParamsSchema(uuidParamSchema),
    ],
  }, new CategoryDeleteController().handle);
}