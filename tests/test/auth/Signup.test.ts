import { describe, it, expect, beforeEach, beforeAll, afterAll} from 'vitest';
import { closeTestApp, getTestApp, truncateDatabase } from '@teste/helpers';
import { FastifyInstance } from 'fastify';

let app: FastifyInstance;
let route: string = '/api-vaulthub/v1/auth/signup';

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
        url: route,
        body: {
            name: data.name ?? 'John Doe',
            email: data.email ?? 'john@example.com',
            password: data.password ?? '123456'
        }
    })
}

describe('SignUp', () => {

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
     * Testes de integração - SignUp                         |
     *******************************************************/ 

    /** Criação de usuário
     * - deve ser capaz de criar um novo usuário
    */
    it('should create user and return 201', async () => {
        const response = await factoryUser();
        const body = response.json();

        expect(response.statusCode).toBe(201);
        expect(body.data).not.toHaveProperty('password');
        expect(body).toMatchObject({
            data: {
                id: expect.any(String),
                name: 'John Doe',
                email: 'john@example.com',
                role: 'staff',
                active: true,
                created_at: expect.any(String),
                updated_at: expect.any(String)
            }
        })
    });

    /** Regras de negócio
     * - email must be unique
    */
    it('should return 409 if email already exists', async () => {
        const responseFirst = await factoryUser();
        expect(responseFirst.statusCode).toBe(201);

        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                name: 'John Doe 2',
                email: 'john@example.com',
                password: '123456'
            }
        })
        const body = response.json();
        expect(response.statusCode).toBe(409);
        expect(body.code).toBe('CONFLICT_ERROR');
        expect(body.message).toBe('Email já cadastrado');
    });

    /** Validações de entrada com zod
     * - name is required
     */    
    it('should return 400 if name is missing', async () => {
        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                email: 'john@example.com',
                password: '123456'
            }
        })
        const body = response.json();
        expect(response.statusCode).toBe(400);
        expect(body.code).toBe('VALIDATION_ERROR');
        expect(body.message).toBe('Dados inválidos');
    });

    it('should return 400 if email is invalid', async () => {
        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                name: 'John Doe',
                email: 'example.com',
                password: '123456'
            }
        })
        const body = response.json();
        expect(response.statusCode).toBe(400);
        expect(body.code).toBe('VALIDATION_ERROR');
        expect(body.message).toBe('Dados inválidos');
    });

    it('should return 400 if password is too short', async () => {
        const response = await app.inject({
            method: 'POST',
            url: route,
            body: {
                name: 'John Doe',
                email: 'john@example.com',
                password: '12'
            }
        })
        const body = response.json();
        expect(response.statusCode).toBe(400);
        expect(body.code).toBe('VALIDATION_ERROR');
        expect(body.message).toBe('Dados inválidos');
    });

});