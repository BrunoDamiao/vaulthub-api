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

describe('UpdateMe', () => {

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
     * Testes de integração - UpdateMe                         |
     *******************************************************/
    
    /** retorna usuario logado
    */
    it('should update user and return 200', async () => {
        const createMakeUser = await factoryUser()
        expect(createMakeUser.statusCode).toBe(201);
        const user = createMakeUser.json().data;
        const token = generateTestToken(app, user.id, user.role);   

        const response = await app.inject({
            method: 'PATCH',
            url: route,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                name: 'John Doe edited',
                email: 'edited_john@example.com'
            }
        });
        const body = response.json().data;

        expect(response.statusCode).toBe(200);
        expect(body).not.toHaveProperty('password');
        expect(body).toMatchObject({
            id: expect.any(String),
            name: 'John Doe edited',
            email: 'edited_john@example.com',
            role: 'staff',
            active: true,
            createdAt: expect.any(String),
            updatedAt: expect.any(String)
        });
    });

    /** Regras de negócio
    */
    it('should return 409 if email already exists', async () => {
        const userDb = await factoryUser({name: 'Bruno', email: 'bruno@example.com'})
        expect(userDb.statusCode).toBe(201);
        const createMakeUser = await factoryUser()
        expect(createMakeUser.statusCode).toBe(201);
        
        const user = createMakeUser.json().data;
        const token = generateTestToken(app, user.id, user.role);       
      
        const response = await app.inject({
            method: 'PATCH',
            url: route,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                name: 'John Doe',
                email: 'bruno@example.com'
            }
        });
        const body = response.json();
        expect(response.statusCode).toBe(409);
        expect(body.code).toBe('CONFLICT_ERROR');
        expect(body.message).toBe('Email já está em uso');
    });

    /** Segurança
    */
    it('should return 401 if token is missing', async () => {
        const response = await app.inject({
            method: 'PATCH',
            url: route,
            // sem headers
            body: { name: 'John Doe', email: 'john@example.com' }
        });
        const body = response.json();
        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('TOKEN_NOT_PROVIDED');
        expect(body.message).toBe('Token de autenticação não fornecido');
    });

    it('should return 401 if token is invalid', async () => {
        const token = 'invalid.token.here';
        const response = await app.inject({
            method: 'PATCH',
            url: route,
            headers: { Authorization: `Bearer ${token}` },
            body: {name: 'John Doe', email: 'john@example.com'}
        });
        const body = response.json();
        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('INVALID_TOKEN');
        expect(body.message).toBe('Token de autenticação inválido');
    });

    it('should return 401 if Authorization header has wrong format', async () => {
        const token = '';
        const response = await app.inject({
            method: 'PATCH',
            url: route,
            headers: { Authorization: `Invalid.Bearer.here ${token}` }
        });
        const body = response.json();
        expect(response.statusCode).toBe(401);
        expect(body.code).toBe('INVALID_AUTH_HEADER');
        expect(body.message).toBe('Formato do header Authorization inválido. Use: Bearer <token>');
    });

    /** Validações
    */
    it('should return 400 if email is invalid', async () => {
        const createMakeUser = await factoryUser()
        expect(createMakeUser.statusCode).toBe(201);
        const user = createMakeUser.json().data;
        const token = generateTestToken(app, user.id, user.role);   

        const response = await app.inject({
            method: 'PATCH',
            url: route,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                name: 'John Doe',
                email: 'johnexample.com'
            }
        });
        const body = response.json();
        expect(response.statusCode).toBe(400);
        expect(body.code).toBe('VALIDATION_ERROR');
        expect(body.message).toBe('Dados inválidos');
    });
});