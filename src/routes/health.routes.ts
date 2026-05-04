import { FastifyInstance } from 'fastify';
import { pool } from '@/infrastructure/database/database';
import { healtLivehRouteSchema, healtReadyRouteSchema } from '@/docs/schemas/health.schema';

export async function healthRoutes(app: FastifyInstance) {  
  
  /**
   * 🫀 LIVENESS
   * Verifica apenas se o processo está vivo
   * NÃO testa dependências externas
   */
  app.get('/live', {
      schema: healtLivehRouteSchema,
    }, async (_request, reply) => {
    return reply.status(200).send({
      status: 'alive',
    });
  });

  /**
   * ✅ READINESS
   * Verifica se a aplicação está pronta para receber tráfego
   * Testa dependências críticas (banco)
   */
  app.get('/ready', {
      schema: healtReadyRouteSchema,
    },async (_request, reply) => {
    try {
      // Teste mínimo e rápido do banco
      await pool.query('SELECT 1');

      return reply.status(200).send({
        status: 'ready',
        database: 'connected',
      });
    } catch (error) {
      return reply.status(503).send({
        status: 'not-ready',
        database: 'down',
      });
    }
  });
}

