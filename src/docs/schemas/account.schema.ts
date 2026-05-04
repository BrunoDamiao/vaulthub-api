import { z } from 'zod'
import { createAccountSchema, updateAccountSchema } from '@/schemas/AccountSchema'

export const createAccountRouteSchema = {
    summary: 'Criar nova conta',
    tags: ['Accounts'],
    body: z.toJSONSchema(createAccountSchema, { target: 'draft-7' }),
    response: {
        201: {
            description: 'Conta criada com sucesso',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                        password: { type: 'string' },
                        notes: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' },
                        category_id: { type: 'string' },
                        category_title: { type: 'string' },
                        service_id: { type: 'string' },
                        service_title: { type: 'string' },
                        service_image: { type: 'string' },
                        service_url: { type: 'string' }
                    }
                }
            }
        }
    }
}


export const listAccountRouteSchema = {
    summary: 'listar todas as contas',
    tags: ['Accounts'],
    response: {
        200: {
            description: 'listar contas',
            type: 'object',
            properties: {
                data: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string' },
                            name: { type: 'string' },
                            email: { type: 'string' },
                            password: { type: 'string' },
                            notes: { type: 'string' },
                            active: { type: 'boolean' },
                            created_at: { type: 'string' },
                            updated_at: { type: 'string' },
                            category_id: { type: 'string' },
                            category_title: { type: 'string' },
                            service_id: { type: 'string' },
                            service_title: { type: 'string' },
                            service_image: { type: 'string' },
                            service_url: { type: 'string' }
                        }
                    }
                }
            }
        }
    }
}


export const readAccountRouteSchema = {
    summary: 'listar conta por :id',
    tags: ['Accounts'],
    response: {
        200: {
            description: 'Lista conta',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                        password: { type: 'string' },
                        notes: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' },
                        category_id: { type: 'string' },
                        category_title: { type: 'string' },
                        service_id: { type: 'string' },
                        service_title: { type: 'string' },
                        service_image: { type: 'string' },
                        service_url: { type: 'string' }
                    }
                }
            }
        }
    }
}


export const updateAccountRouteSchema = {
    summary: 'Atualizar conta',
    tags: ['Accounts'],
    body: z.toJSONSchema(updateAccountSchema, { target: 'draft-7' }),
    response: {
        200: {
            description: 'Atualiza conta',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                        password: { type: 'string' },
                        notes: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' },
                        category_id: { type: 'string' },
                        category_title: { type: 'string' },
                        service_id: { type: 'string' },
                        service_title: { type: 'string' },
                        service_image: { type: 'string' },
                        service_url: { type: 'string' }
                    }
                }
            }
        }
    }
}


export const deleteAccountRouteSchema = {
    summary: 'Deletar conta',
    tags: ['Accounts'],
    response: {
        204: {
            description: 'Deletar conta',
        }
    }
}