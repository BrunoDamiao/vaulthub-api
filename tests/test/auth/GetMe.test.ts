import { describe, it, expect, beforeEach, beforeAll, afterAll} from 'vitest';
import { closeTestApp, getTestApp, truncateDatabase, generateTestToken } from '@teste/helpers';
import { FastifyInstance } from 'fastify';

let app: FastifyInstance;
let route: string = '/api-vaulthub/v1/auth/me';

// Interface para criar um usuário
interface UserFactory {
    name?: string;
    email?: string;
    password?: string;
}

// factoryUser cria um usuário
const factoryUser = async (data: UserFactory = {}): Promise<any> => {
    return app.inject({
        method: 'POST',
        url: '/api-vaulthub/v1/auth/signup',
        body: {
            name: data.name ?? 'John Doe',
            email: data.email ?? 'john@example.com',
            password: data.password ?? '123456'
        }
    })
}

describe('GetMe', () => {

    beforeAll(async () => {
        app = await getTestApp();
        await truncateDatabase(); 
    })
    
    beforeEach(async () => {
        await truncateDatabase();
    })

    afterAll(async () => {
        await closeTestApp();
    })
        
    /*******************************************************|
     * Testes de integração - GetMe                         |
     *******************************************************/
    
    /** retorna usuario logado
    */
    it('should return 200 with user profile', async () => {
        const createMakeUser = await factoryUser()
        expect(createMakeUser.statusCode).toBe(201);
        
        const user = createMakeUser.json().data;
        const token = generateTestToken(app, user.id, user.role);       
        const response = await app.inject({
            method: 'GET',
            url: route,
            headers: { Authorization: `Bearer ${token}` }
        });

        const body = response.json().data;
        expect(response.statusCode).toBe(200);
        expect(body).not.toHaveProperty('password');
        expect(body).toMatchObject({
            id: expect.any(String),
            name: expect.any(String),
            email: expect.any(String),
            role: expect.any(String),
            active: expect.any(Boolean),
            created_at: expect.any(String),
            updated_at: expect.any(String)
        });
    });

    /** Regras de negócio
    */
    it('should return 401 if token is missing', async () => {
        const response = await app.inject({
            method: 'GET',
            url: route,
        });
        const body = response.json();
        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('TOKEN_NOT_PROVIDED');
        expect(body.message).toBe('Token de autenticação não fornecido');
    });

    it('should return 401 if token is invalid', async () => {
        const token = 'invalid.token.here';
        const response = await app.inject({
            method: 'GET',
            url: route,
            headers: { Authorization: `Bearer ${token}` }
        });
        const body = response.json();
        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('INVALID_TOKEN');
        expect(body.message).toBe('Token de autenticação inválido');
    });

    it('should return 401 if Authorization header has wrong format', async () => {
        const token = '';
        const response = await app.inject({
            method: 'GET',
            url: route,
            headers: { Authorization: `BearerZ ${token}` }
        });
        const body = response.json();
        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('INVALID_AUTH_HEADER');
        expect(body.message).toBe('Formato do header Authorization inválido. Use: Bearer <token>');
    });

});