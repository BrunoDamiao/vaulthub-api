import { FastifyInstance } from 'fastify';
import { validateBodySchema } from '@/middlewares/validateBodySchema';
import { signupSchema, loginSchema, puMeSchema } from '@/schemas/AuthSchema';
import { authenticate } from '@/security/auth/authenticate.middleware';
import { authorize } from '@/security/rbac/authorize.middleware';
import SignupController from '@/controllers/auth/SignupController';
import LoginController from '@/controllers/auth/LoginController';
import GetMeController from '@/controllers/auth/GetMeController';
import UpdateMeController from '@/controllers/auth/UpdateMeController';
import { 
  authRateLimit, createResourceRateLimit 
} from '@/infrastructure/http/rateLimit/rateLimitConfig';
import {
  signupRouteSchema, 
  loginRouteSchema, 
  updateMeRouteSchema,
  getMeRouteSchema
} from '@/docs/schemas/auth.schema';

export async function authRoutes(app: FastifyInstance) {
  /**
   * Rotas auth
   * action: criar novo inscrito, loga;
   * Qualquer usuário pode acessar, públicas
   **/ 

  /** signup */
  app.post('/signup', { 
    ...authRateLimit,
    ...createResourceRateLimit,
    schema: signupRouteSchema,
    preHandler: [
      validateBodySchema(signupSchema)
    ],
  }, new SignupController().handle)
    
  
  /** login */
  app.post('/login', { 
    ...authRateLimit,
    schema: loginRouteSchema,
    preHandler: [ 
      validateBodySchema(loginSchema) 
    ],
  }, new LoginController().handle)



  /**
   * Rotas /ME
   * action: lista usuario logado e atualizar usuario logado;
   * Qualquer usuário logado pode acessar
   **/ 

  /** list me */
  app.get('/me', {
    schema: getMeRouteSchema,
    preHandler: [
      authenticate,
      authorize('auth:read')
    ],
  }, new GetMeController().handle)

  
  /** altera me */
  app.patch('/me', {
    schema: updateMeRouteSchema,
    preHandler: [
      authenticate, 
      authorize('auth:update'),
      validateBodySchema(puMeSchema)
    ],
  }, new UpdateMeController().handle)
}




/**
 * NOTA: Rota /me + token:
 *//*

TOKEN="Authorization:Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiQnJ1bm8gU2lsdmEiLCJlbWFpbCI6ImJydW5vQGV4YW1wbGUuY29tIiwic3ViIjoiOWVkMDU5MGItODI2OS00ZDEwLTk4MDQtYjYyYzJhMWVkM2NmIiwiaWF0IjoxNzY4MjA2MDU1LCJleHAiOjE3NjgyMDYyMzV9.82brAiqQLinf0OqiM6-oastULLo26bklOlVqSJS3QsU"

http :3333/v1/users/me "$TOKEN"

*/