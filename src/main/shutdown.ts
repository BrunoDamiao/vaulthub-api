import { FastifyInstance } from 'fastify';
import { pool } from '@/infrastructure/database/database';

/**
 * @returns setupGracefulShutdown
 * Impede que o servidor seja encerrado de qualquer jeito;
 * Graceful shutdown isolado
 */
export function setupGracefulShutdown(app: FastifyInstance) {
  let serverStarted = false;

  app.addHook('onReady', async () => {
    serverStarted = true;
  });

  const shutdown = async (signal: string) => {
    console.log(`🛑 Recebido ${signal}. Encerrando servidor...`);

    try {
      if (serverStarted) {
        await app.close();
        console.log('✅ HTTP server encerrado');
      }

      await pool.end();
      console.log('✅ Database pool encerrado');

      process.exit(0);
    } catch (error) {
      console.error('❌ Erro ao encerrar servidor:', error);
      process.exit(1);
    }
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}