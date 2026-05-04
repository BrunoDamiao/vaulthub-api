import { FastifyInstance } from 'fastify';
import { describe, it, expect, beforeEach, beforeAll, afterAll} from 'vitest';
import { closeTestApp, getTestApp, truncateDatabase, generateTestToken } from '@teste/helpers';

let app: FastifyInstance;
let route: string = '/api-vaulthub/v1/users';

/**
 * Interfaces by factories
 * UserFactory, factoryAutenticatedByUser
 */ 
interface UserFactory {
    name?: string;
    email?: string;
    password?: string;
    role?: string;
}

interface factoryAutenticatedByUser {
    token: string,
    user_id: string,
}

// factoryUser cria um usuário
const factoryUser = async (data: UserFactory = {}): Promise<any> => {
    return app.inject({
        method: 'POST',
        url: '/api-vaulthub/v1/users/create',
        body: {
            name: data.name ?? 'John Doe',
            email: data.email ?? 'john@example.com',
            password: data.password ?? '12345678',
            role: data.role ?? 'admin'
        }
    })
}

// factoryAutenticatedByUser
const factoryAutenticatedByUser = async (data: UserFactory = {}): Promise<factoryAutenticatedByUser> => {
    const createMakeUser = await factoryUser(data)
    const user = createMakeUser.json().data;
    const token = generateTestToken(app, user.id, user.role);
    
    return {
        token: token, 
        user_id: user.id
    }
}

describe('UserRbac', () => {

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
     * Testes de integração - UserRbac                      |
     *******************************************************/
        
    /** user 'staff' não pode acessar rotas de 'admin'
    */
    it('should return 403 if staff tries to access admin routes', async () => {
        const { token } = await factoryAutenticatedByUser({role: 'staff'})
        const response = await app.inject({
            method: 'GET',
            url: route,
            headers: { Authorization: `Bearer ${token}` }
        });
        const body = response.json();
        expect(response.statusCode).toBe(403);
        expect(body.code).toBe('FORBIDDEN_ERROR');
        expect(body.message).toBe('Acesso negado: sem permissão para acessar este recurso');
        
    });

    it('should return 200 if admin disabled user status', async () => {
        const { token } = await factoryAutenticatedByUser()
        const createMakeUserDisabled = await factoryUser({name: 'Br', email: 'br@ex.com'})
        const userDisabled_id = createMakeUserDisabled.json().data.id;

        const response = await app.inject({
            method: 'PATCH',
            url: route + `/status/${userDisabled_id}`,
            headers: { Authorization: `Bearer ${token}` }
        });
        const body = response.json().data;
        expect(response.statusCode).toBe(200);
        expect(body.id).toBe(userDisabled_id);
    });

    it('should return 403 if admin disables its status', async () => {
        const { token, user_id } = await factoryAutenticatedByUser()
        const response = await app.inject({
            method: 'PATCH',
            url: route + `/status/${user_id}`,
            headers: { Authorization: `Bearer ${token}` }
        });
        const body = response.json();
        expect(response.statusCode).toBe(403);
        expect(body.code).toBe('FORBIDDEN_ERROR');
        expect(body.message).toBe('Atenção: Não pode alterar sua própria conta');
    })

    it('should return 403 if admin tries to delete your account', async () => {
        const { token, user_id } = await factoryAutenticatedByUser()
        const response = await app.inject({
            method: 'DELETE',
            url: route + `/${user_id}`,
            headers: { Authorization: `Bearer ${token}` }
        });
        const body = response.json();
        expect(response.statusCode).toBe(403);
        expect(body.code).toBe('FORBIDDEN_ERROR');
        expect(body.message).toBe('Atenção: Não pode excluir sua própria conta');
    })
});