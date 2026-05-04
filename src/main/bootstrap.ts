import { FastifyInstance } from 'fastify';
import { checkDatabase } from '@/infrastructure/database/database';
import { config } from '@/config/env/envConfig';
import { logger } from '@/infrastructure/logger/logger';

/**
 * @returns bootstrap
 * Main, é onde subimos a aplicação e seus derivados;
 * tipos: check db e listen app
 */
export async function bootstrap(app: FastifyInstance) {
  
  try {
    
    /** logger information */
    logger.info('🚀 Iniciando aplicação...');
    logger.info('🔍 Verificando conexão com banco de dados...');

    await checkDatabase();

    logger.info('✅ Banco de dados conectado');
    // await checkDatabase();

    await app.listen({
      port: config.server.port,
      host: config.server.host,
    });

    logger.info(`🚀 HTTP server running on http://${config.server.host}:${config.server.port}`);
    /** logger information *//*
      console.log(`🚀 HTTP server running on http://${config.server.host}:${config.server.port}`);
    */

  } catch (error) {
    
    logger.fatal(
      { err: error, context: 'bootstrap' },
      '❌ Falha crítica ao iniciar a aplicação'
    );

    // logger.info('❌ Falha crítica ao iniciar a aplicação');
    // if (error instanceof Error) { console.error(`💥 Motivo: ${error.message}`); }

    // código ≠ 0 = falha para Docker / PM2 / K8s
    process.exit(1);
  }

}
