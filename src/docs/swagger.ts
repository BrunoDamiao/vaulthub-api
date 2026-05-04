import swagger from '@fastify/swagger';
import scalarUI from '@scalar/fastify-api-reference';
import { FastifyInstance } from 'fastify';
import fp from 'fastify-plugin';

async function swaggerPlugin(app: FastifyInstance) {
    
    await app.register(swagger, {
        openapi: {
            info: {
                title: 'VaultHub API',
                description: 'API para gerenciamento de credenciais e senhas',
                version: '1.0.0',
            },
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT',
                    }
                }
            },
            security: [{ bearerAuth: [] }],
        }
    });

    await app.register(scalarUI, {
        routePrefix: '/docs',
    });
}

export const setupSwagger = fp(swaggerPlugin);