import { FastifyInstance } from 'fastify';
import { describe, it, expect, beforeEach, beforeAll, afterAll} from 'vitest';
import { closeTestApp, getTestApp, truncateDatabase, generateTestToken } from '@teste/helpers';

let app: FastifyInstance;
let route: string = '/api-vaulthub/v1/accounts';

/**
 * Interfaces by factories
 * UserFactory, CategoryFactory, ServiceFactory, 
 * factoryAutenticatedByServiceId, factoryAccount
 */ 
interface UserFactory {
    name?: string;
    email?: string;
    password?: string;
    role?: string;
}
interface CategoryFactory {
    title?: string;
    note?: string;
}
interface ServiceFactory {
  title?: string;
  url?: string;
  notes?: string;
}
interface factoryAutenticatedByServiceId {
    token: string,
    category_id: string,
    service_id: string
}
interface AccountFactory {
    name?: string;
    email?: string;
    password?: string;
    notes?: string;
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

// factoryCategory cria uma categoria
const factoryCategory = async (token: string, data: CategoryFactory = {}): Promise<any> => {
    // console.log(token)
    return app.inject({
        method: 'POST',
        url: '/api-vaulthub/v1/categories/',
        headers: { Authorization: `Bearer ${token}` },
        body: {
            title: data.title ?? 'Emails',
            notes: data.note ?? 'Contas de email pessoais e profissionais'
        }
    })
}

// factoryService cria um serviço
const factoryService = async (category_id: string, token: string, data: ServiceFactory = {}): Promise<any> => {
    return app.inject({
        method: 'POST',
        url: '/api-vaulthub/v1/services',
        headers: { Authorization: `Bearer ${token}` },
        body: {
            category_id: category_id,
            title: data.title ?? 'Gmail',
            url: data.url ?? 'https://gmail.com',
            notes: data.notes ?? 'Serviço de email do Google',
        }
    })
}

// factoryAutenticatedByServiceId
const factoryAutenticatedByService = async (userData: UserFactory = {}): Promise<factoryAutenticatedByServiceId> => {
    const createMakeUser = await factoryUser(userData)
    const user = createMakeUser.json().data;
    const token = generateTestToken(app, user.id, user.role); 
    
    const createMakeCategory = await factoryCategory(token)
    const category = createMakeCategory.json().data;
    
    const createMakeService = await factoryService(category.id, token)
    const service = createMakeService.json().data;
    
    return {
        token: token, 
        category_id: category.id,
        service_id: service.id
    }
}

// factoryMakeAccount
const factoryMakeAccount = async (token: string, service_id: string, data: AccountFactory = {}): Promise<any> => {
    return app.inject({
        method: 'POST',
        url: '/api-vaulthub/v1/accounts',
        headers: { Authorization: `Bearer ${token}` },
        body: {
            service_id: service_id,
            name: data.name ?? 'Conta Pessoal',
            email: data.email ?? 'jhon@example.com',
            password: data.password ?? '12345678',
            notes: data.notes ?? 'Conta principal de email pessoal',
        }
    })
}

describe('AccountList', () => {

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
     * Testes de integração - AccountList                   |
     *******************************************************/
    
    /** list of accounts success
    */
    it('should return 200 with list of accounts', async () => {
        const { token, service_id } = await factoryAutenticatedByService();
        expect(token).toBeTruthy();

        const makeAccount = await factoryMakeAccount(token, service_id);
        expect(makeAccount.statusCode).toBe(201);
        
        const makeAccount2 = await factoryMakeAccount(token, service_id, { name: 'Curso de NodeJS', email: 'brsilva@example.com' });
        expect(makeAccount2.statusCode).toBe(201);
        
        const response = await app.inject({
            method: 'GET',
            url: route,
            headers: { Authorization: `Bearer ${token}` }
        });
        const body = response.json().data;
        expect(response.statusCode).toBe(200);
        expect(body.length).toBe(2);
        expect(body[0]).toMatchObject({ 
            id: expect.any(String), name: expect.any(String) 
        });
    });

    it('should return empty list if no accounts', async () => {
        const { token, service_id } = await factoryAutenticatedByService();
        expect(token).toBeTruthy();

        const response = await app.inject({
            method: 'GET',
            url: route,
            headers: { Authorization: `Bearer ${token}` }
        });
        const body = response.json().data;
        expect(response.statusCode).toBe(200);
        expect(body.length).toBe(0);
    });

    // security
    it('should not return accounts from another user', async () => {
        const { token, service_id } = await factoryAutenticatedByService();
        expect(token).toBeTruthy();
        const makeAccount = await factoryMakeAccount(token, service_id);
        expect(makeAccount.statusCode).toBe(201);

        const { token: token2, service_id: service_id2 } = await factoryAutenticatedByService({name: 'John Doe', email: 'brsilva@example.com'});
        expect(token2).toBeTruthy();        
        const makeAccount2 = await factoryMakeAccount(token2, service_id2, { name: 'Curso de NodeJS', email: 'brsilva@example.com' });
        expect(makeAccount2.statusCode).toBe(201);
        
        const response = await app.inject({
            method: 'GET',
            url: route,
            headers: { Authorization: `Bearer ${token2}` }
        });
        const body = response.json().data;
        expect(response.statusCode).toBe(200);
        expect(body.length).toBe(1);
    });
});