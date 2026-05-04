import { describe, it, expect, beforeEach, beforeAll, afterAll} from 'vitest';
import { closeTestApp, getTestApp, truncateDatabase } from '@teste/helpers';
import { FastifyInstance } from 'fastify';

let app: FastifyInstance;
let route: string = '/api-vaulthub/v1/auth/login';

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

describe('Login', () => {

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
     * Testes de integração - Login                         |
     *******************************************************/ 

    /** Login de um inscrito com sucesso 
    */
    it('should login and return 200 with token', async () => {
        const createMakeUser = await factoryUser();
        expect(createMakeUser.statusCode).toBe(201);

        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                email: 'john@example.com',
                password: '123456'
            }
        })
        const body = response.json();

        expect(response.statusCode).toBe(200);
        expect(body.data).toHaveProperty('token');
        expect(body).toMatchObject({ data: {
            token: expect.any(String),
            user: {
                id: expect.any(String),
                name: expect.any(String),
                email: expect.any(String),
                role: expect.any(String)
            }
        } });
    });

    /** Regras de negócio
     * - email does not exist
    */
    it('should return 401 if email does not exist', async () => {
        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                email: 'old_john@example.com',
                password: '123456'
            }
        })
        const body = response.json();

        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('UNAUTHORIZED_ERROR');
        expect(body.message).toBe('Credenciais inválidas');
    });

    it('should return 401 if password is incorrect', async () => {
        const createMakeUser = await factoryUser();
        expect(createMakeUser.statusCode).toBe(201);
        
        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                email: 'john@example.com',
                password: 'old_123456'
            }
        })
        const body = response.json();

        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('UNAUTHORIZED_ERROR');
        expect(body.message).toBe('Credenciais inválidas');
    });

    /** Validações de entrada com zod
     */    
    it('should return 400 if email is missing', async () => {
        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                // email: 'old_john@example.com',
                password: '123456'
            }
        })
        const body = response.json();

        expect(response.statusCode).toBe(400);
        expect(body.code).toBe('VALIDATION_ERROR');
        expect(body.message).toBe('Dados inválidos');
    });

    it('should return 400 if password is missing', async () => {
        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                email: 'john@example.com',
                // password: '123456'
            }
        })
        const body = response.json();        
        expect(response.statusCode).toBe(400);
        expect(body.code).toBe('VALIDATION_ERROR');
        expect(body.message).toBe('Dados inválidos');
    });

});