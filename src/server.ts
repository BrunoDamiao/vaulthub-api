import { createApp } from '@/main/app';
import { bootstrap } from '@/main/bootstrap';
import { setupGracefulShutdown } from '@/main/shutdown';

/**
 * @returns Server
 * server: onde fazemos toda orquestração da aplicação
 * |_ app: [Configuração] setup da app (init, cors, jwt, rotas, errors)
 * |_ shutdown: [Encerramento] conf. Graceful Shutdown (encerramento seguro da api)
 * |_ bootstrap: [Inicialização] init. servidor (subimos a app) [Inicialização]
 */
async function main() {
  const app = await createApp();
  
  setupGracefulShutdown(app);
  
  await bootstrap(app);
}

main();