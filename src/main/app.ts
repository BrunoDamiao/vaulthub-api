import fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import multipart from '@fastify/multipart';
import appRoutes from '@/routes';
import { setupRateLimit } from '@/infrastructure/http/rateLimit/rateLimitConfig';
import { config } from '@/config/env/envConfig';
import { ErrorHandler, pageNotFound } from '@/core/errors/index';
import { pinoOptions } from '@/infrastructure/logger/logger';
import { setupSwagger } from '@/docs/swagger';

/**
 * @returns createApp
 * Tudo que configura o app, nada que execute.
 * Tipos: Init app, cors, jwt, routes, errors
 * Responsabilidade: Configuração
 */
export async function createApp() {
  const app = fastify({ logger: pinoOptions });
  
  /** @cors */
  await app.register(cors, { origin: true });  
  /** @jwt */
  await app.register(jwt, {secret: config.jwt.secret});  
  /** @rate limit */
  await app.register(setupRateLimit);  
  /** @multpart */
  await app.register(multipart, { limits: { fileSize: 5 * 1024 * 1024, files: 1, } });
  /** @swagger */
  await app.register(setupSwagger);

  /** @routes */
  await app.register(appRoutes);

  /** @errors */
  app.setErrorHandler(ErrorHandler);
  app.setNotFoundHandler(pageNotFound);

  return app;
}
