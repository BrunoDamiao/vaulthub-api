import { FastifyInstance } from 'fastify';
import { describe, it, expect, beforeEach, beforeAll, afterAll} from 'vitest';
import { closeTestApp, getTestApp, truncateDatabase, generateTestToken } from '@teste/helpers';

let app: FastifyInstance;
let route: string = '/api-vaulthub/v1/accounts/';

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

describe('AccountUpdate', () => {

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
     * Testes de integração - AccountUpdate                 |
     *******************************************************/
    
    /** read of accounts success
    */
    it('should return 200 if accounts updated', async () => {
        const { token, service_id } = await factoryAutenticatedByService();
        expect(token).toBeTruthy();

        const makeAccount = await factoryMakeAccount(token, service_id);
        expect(makeAccount.statusCode).toBe(201);
        
        const account_id = makeAccount.json().data.id;
        expect(account_id).toBeTruthy();
        
        const response = await app.inject({
            method: 'PUT',
            url: route + account_id,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                name: 'Conta Pessoal Editada',
                email: 'jhon_edit@example.com',
                password: 'pass_Edit_123',
                notes: 'Conta editada com sucesso'
            }
        });
        const body = response.json().data;
        expect(response.statusCode).toBe(200);
        expect(body.id).toBe(account_id);
        expect(body.name).toBe('Conta Pessoal Editada')
        expect(body.email).toBe('jhon_edit@example.com')
    });

    it('should return 404 if account not found', async () => {
        const { token, service_id } = await factoryAutenticatedByService();
        expect(token).toBeTruthy();
        const account_false_id = '45c31b5c-3b2a-4b6f-9028-348a9319cdc1';

        const response = await app.inject({
            method: 'PUT',
            url: route + account_false_id,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                name: 'Conta Pessoal Editada',
                email: 'jhon_edit@example.com',
                password: 'pass_Edit_123',
                notes: 'Conta editada com sucesso'
            }
        });
        const body = response.json();
        expect(response.statusCode).toBe(404);
        expect(body.code).toBe('NOT_FOUND_ERROR');
        expect(body.message).toBe('Conta não encontrada');
    });

    // security
    it('should not update account from another user', async () => {
        const { token, service_id } = await factoryAutenticatedByService();
        expect(token).toBeTruthy();
        const makeAccount = await factoryMakeAccount(token, service_id);
        expect(makeAccount.statusCode).toBe(201);        
        const one_account_id = makeAccount.json().data.id;
        expect(one_account_id).toBeTruthy();

        const { token: token2 } = await factoryAutenticatedByService({name: 'John Doe', email: 'brsilva@example.com'});
        expect(token2).toBeTruthy();        
        
        const response = await app.inject({
            method: 'PUT',
            url: route + one_account_id,
            headers: { Authorization: `Bearer ${token2}` },
            body: {
                name: 'Conta Pessoal Editada',
                email: 'jhon_edit@example.com',
                password: 'pass_Edit_123',
                notes: 'Conta editada com sucesso'
            }
        });
        const body_error = response.json();
        expect(response.statusCode).toBe(404);
        expect(body_error.code).toBe('NOT_FOUND_ERROR');
        expect(body_error.message).toBe('Conta não encontrada');
    });
});