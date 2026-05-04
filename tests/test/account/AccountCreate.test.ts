import { FastifyInstance } from 'fastify';
import { describe, it, expect, beforeEach, beforeAll, afterAll} from 'vitest';
import { closeTestApp, getTestApp, truncateDatabase, generateTestToken } from '@teste/helpers';

let app: FastifyInstance;
let route: string = '/api-vaulthub/v1/accounts';

/**
 * Interfaces by factories
 * UserFactory, CategoryFactory, ServiceFactory, 
 * factoryAutenticatedByServiceId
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
const factoryAutenticatedByService = async (): Promise<factoryAutenticatedByServiceId> => {
    const createMakeUser = await factoryUser()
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

describe('AccountCreate', () => {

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
     * Testes de integração - AccountCreate                 |
     *******************************************************/
    
    /** create account success
    */
    it('should create account and return 201', async () => {
        /*
            const createMakeUser = await factoryUser()
            expect(createMakeUser.statusCode).toBe(201);
            const user = createMakeUser.json().data;
            const token = generateTestToken(app, user.id, user.role); 
            
            const createMakeCategory = await factoryCategory(user.id, token)
            expect(createMakeCategory.statusCode).toBe(201);
            const category = createMakeUser.json().data;
            
            const createMakeService = await factoryService(category.id, token)
            expect(createMakeService.statusCode).toBe(201);
            const service = createMakeUser.json().data;
        */
        const { token, service_id } = await factoryAutenticatedByService();
        expect(token).toBeTruthy();

        const response = await app.inject({
            method: 'POST',
            url: route,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                service_id: service_id,
                name: 'Conta Pessoal',
                email: 'jhon@example.com',
                password: '12345678',
                notes: 'Conta principal de email pessoal',
            }
        });
        const body = response.json().data;
        console.log(body)
        expect(response.statusCode).toBe(201);
        expect(body.password).not.toBe('12345678')
        expect(body).toMatchObject({
            id: expect.any(String),
            name: 'Conta Pessoal',
            email: 'jhon@example.com',
            password: expect.any(String),
            notes: 'Conta principal de email pessoal',
            active: true,
            category_title: 'Emails',
            service_title: 'Gmail'
        })
    });

    /** Regras de negócio
    */
    it('should return 404 if service not found', async () => {
        const { token, service_id } = await factoryAutenticatedByService();
        const invalid_service_id = '00000000-0000-0000-0000-000000000000' // UUID válido mas não existe
        expect(token).toBeTruthy();

        const response = await app.inject({
            method: 'POST',
            url: route,
            headers: { Authorization: `Bearer ${token}` },
            body: {
                service_id: invalid_service_id,
                name: 'Conta Pessoal',
                email: 'jhon@example.com',
                password: '12345678',
                notes: 'Conta principal de email pessoal',
            }
        });
        const body = response.json();
        expect(response.statusCode).toBe(404);
        expect(body.code).toBe('NOT_FOUND_ERROR');
        expect(body.message).toBe('Serviço não encontrado');
    });
});