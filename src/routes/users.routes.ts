import { FastifyInstance } from 'fastify';
import { validateBodySchema, validateParamsSchema } from '@/middlewares/index';
import { createUserSchema, updateUserSchema, uuidParamSchema } from '@/schemas/UserSchema';
import { authorize } from '@/security/rbac/authorize.middleware';
import { authenticate } from '@/security/auth/authenticate.middleware';
import { 
  UserCreateController, UserAllController, UserStatusController, 
  UserDeleteController, UserReadController,
  UserUpdateController
} from '@/controllers/user/index';
import { authRateLimit, createResourceRateLimit } from '@/infrastructure/http/rateLimit/rateLimitConfig';
import { 
  createUserRouteSchema, deleteUserRouteSchema, listUserRouteSchema, 
  readUserRouteSchema, statusUserRouteSchema, updateUserRouteSchema 
} from '@/docs/schemas/user.schema';

export async function userRoutes(app: FastifyInstance) {

  /**
   * Rotas /USERS
   * action: crud users
   * SÓ ADMIN pode acessar
   **/ 

  /** create user */
  app.post('/create', {
    ...authRateLimit,
    ...createResourceRateLimit,
    schema: createUserRouteSchema,
    preHandler: [ 
      authenticate,                         // 1️⃣ Valida JWT
      authorize('users:create'),            // 2️⃣ Verifica role (config/auth)
      validateBodySchema(createUserSchema)  // 3️⃣ Valida body
    ]      
  }, new UserCreateController().handle)


  /** list all */
  app.get('/', {
    schema: listUserRouteSchema,
    preHandler: [ 
      authenticate, 
      authorize('users:read'), 
    ]
  }, new UserAllController().handle)
  
  /** list user */
  app.get('/:id', {
    schema: readUserRouteSchema,
    preHandler: [ 
      authenticate, 
      authorize('users:read'),
      validateParamsSchema(uuidParamSchema)
    ]      
  }, new UserReadController().handle)
    
  /** Altera user */
  app.put('/:id',{
    schema: updateUserRouteSchema,
    preHandler: [ 
      authenticate, 
      authorize('users:update'),
      validateParamsSchema(uuidParamSchema),
      validateBodySchema(updateUserSchema)
    ]      
  }, new UserUpdateController().handle)

  /** delete user */
  app.delete('/:id', {
    schema: deleteUserRouteSchema,
    preHandler: [ 
      authenticate, 
      authorize('users:delete'),
      validateParamsSchema(uuidParamSchema)
    ]      
  }, new UserDeleteController().handle)


  /** toogle status user */
  app.patch('/status/:id', {
    schema: statusUserRouteSchema,
    preHandler: [ 
      authenticate, 
      authorize('users:update'), 
      validateParamsSchema(uuidParamSchema)
    ] 
  }, new UserStatusController().handle)
  
}






/**
 * --------------------------------------------------------------------------------------
 * HTTPIes
 * --------------------------------------------------------------------------------------
 * 
 * ROUTES PUBLICs - Method POST [/signup]: register user
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++
 * 
 * 
 * Nota: register user com [name - email - password] 
 * http POST http://localhost:3333/signup name='Bruno Silva' email='bruno@example.com' password='123456'
 * 
 * Nota: autenticate user com [email - password] 
 * http POST http://localhost:3333/login email='bruno@exemple.com' password='123456'
 * 
 * 
 * ROUTES PRIVATEs - Method GET [/me]: getMe user
 * ++++++++++++++++++++++++++++++++++++++++++++++++
 *  
 * Nota: autenticação simples;
 * http GET http://localhost:3333/me "Authorization:Bearer SEU_TOKEN_AQUI"
 *  
 * Nota: criando Variavel de Ambiente para o token:
 * TOKEN="cole_o_token_aqui" <OU> TOKEN="Authorization:Bearer SEU_TOKEN_AQUI"
 * 
 * Nota: [:3333] é um atalho do HTTPie para localhost:3333
 * http GET :3333/me "Authorization:Bearer $TOKEN" <OU> http GET :3333/me "$TOKEN"
 * 
 * Nota: [-b]: resposta limpa, sem body:
 * http -b :3333/me "Authorization:Bearer SEU_TOKEN_AQUI"
 * 
 * Nota: rota SEM autenticação/token:
 * http GET :3333/me 
 * 
 *
*/
