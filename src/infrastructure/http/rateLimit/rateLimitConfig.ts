import { FastifyInstance } from 'fastify';
import rateLimit from '@fastify/rate-limit';

/**
 * setupRateLimit
 * Configuração global de rate limiting
 * limita o número de requisições em um intervalo de tempo
 */
export async function setupRateLimit(app: FastifyInstance) {
  await app.register(rateLimit, {
    max: 100,              // 100 requests
    timeWindow: '15m',     // por 15 minutos
    errorResponseBuilder: (req, context) => ({
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Muitas requisições. Tente novamente em alguns minutos.',
        retryAfter: context.after,
      },
    }),
  });
}

/**
 * authRateLimit
 * Rate limit específico para autenticação (mais restritivo)
 * usado em rotas: Login, Refresh token, Reset de senha e etc
 */
export const authRateLimit = {
  config: {
    rateLimit: {
      max: 5,           // 5 tentativas
      timeWindow: '1m', // por minuto
    },
  },
} as const;

/**
 * createResourceRateLimit
 * Rate limit para criação de recursos (moderado)
 * evita abuso de criação massiva de dados.
 */
export const createResourceRateLimit = {
  config: {
    rateLimit: {
      max: 20,          // 20 criações
      timeWindow: '1m', // por minuto
    },
  },
} as const;


/**
 * setupRateLimitFalse
 * Rate limit desabilitado
 * usado em rotas: GET /health
 */
export const setupRateLimitFalse = {
  config: {
    rateLimit: false,
  },
} as const;