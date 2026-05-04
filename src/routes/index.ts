import { FastifyInstance } from 'fastify';
import { demoRoutes } from '@/routes/demo.routes';
import { healthRoutes } from '@/routes/health.routes';
import { authenticate } from '@/security/auth/authenticate.middleware';
import { authRoutes } from '@/routes/auth.routes';
import { userRoutes } from '@/routes/users.routes';
import { categoryRoutes } from '@/routes/categories.routes';
import { serviceRoutes } from '@/routes/services.routes';
import { accountRoutes } from '@/routes/accounts.routes';
import { authRateLimit, setupRateLimitFalse } from '@/infrastructure/http/rateLimit/rateLimitConfig';
import { config } from '@/config/env/envConfig';

export default async function appRoutes(app: FastifyInstance) {
    
    /**
     * Rotas Demo
     * action: demo/test, Hello World
     * Qualquer usuário pode acessar, publicas
    */
    app.register(demoRoutes, { prefix: `/${config.server.apiName}` });

    /**
     * Rotas Health
     * action: liveness, readiness
     * Qualquer usuário pode acessar, publicas
    */
    app.register(healthRoutes, { prefix: `/${config.server.apiName}/health`,
        prehandler: setupRateLimitFalse
     });
    
    /**
     * Rotas Auth
     * action: criar novo inscrito, loga;
     * Qualquer usuário pode acessar, públicas
    */
    app.register(authRoutes, { prefix: `/${config.server.apiName}/auth`,
        prehandler: authRateLimit
     });

    /**
     * Rotas Users
     * action: crud users
     * SÓ ADMIN pode acessar, privadas
    */
    app.register(userRoutes, { prefix: `/${config.server.apiName}/users`,
        prehandler: authenticate 
    });

    /**
     * Rotas Categories
     * action: crud categories
     * SÓ ADMIN pode acessar, privadas
    */
    app.register(categoryRoutes, { prefix: `/${config.server.apiName}/categories`,
        prehandler: authenticate 
    });

    /**
     * Rotas Services
     * action: crud services
     * SÓ ADMIN pode acessar, privadas
    */
    app.register(serviceRoutes, { prefix: `/${config.server.apiName}/services`,
        prehandler: authenticate 
    });
    
    /**
     * Rotas Accounts
     * action: crud accounts
     * SÓ ADMIN pode acessar, privadas
    */
    app.register(accountRoutes, { prefix: `/${config.server.apiName}/accounts`,
        preHandler: authenticate 
    });
     
}