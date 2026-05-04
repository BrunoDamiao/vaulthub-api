import { z } from 'zod'
import { createServiceSchema, updateServiceSchema } from '@/schemas/ServiceSchema'

export const createServiceRouteSchema = {
    summary: 'Criar novo serviço',
    tags: ['Services'],
    body: z.toJSONSchema(createServiceSchema, { target: 'draft-7' }),
    response: {
        201: {
            description: 'Serviço criado com sucesso',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        category_id: { type: 'string' },
                        title: { type: 'string' },
                        image: { type: 'string' },
                        url: { type: 'string' },
                        notes: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' }
                    }
                }
            }
        }
    }
}


export const listServiceRouteSchema = {
    summary: 'listar todos os serviços',
    tags: ['Services'],
    response: {
        200: {
            description: 'listar serviços',
            type: 'object',
            properties: {
                data: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string' },
                            category_id: { type: 'string' },
                            title: { type: 'string' },
                            image: { type: 'string' },
                            url: { type: 'string' },
                            notes: { type: 'string' },
                            active: { type: 'boolean' },
                            created_at: { type: 'string' },
                            updated_at: { type: 'string' }
                        }
                    }
                }
            }
        }
    }
}


export const updateServiceRouteSchema = {
    summary: 'Atualizar serviço',
    tags: ['Services'],
    body: z.toJSONSchema(updateServiceSchema, { target: 'draft-7' }),
    response: {
        200: {
            description: 'Atualiza serviço',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        category_id: { type: 'string' },
                        title: { type: 'string' },
                        image: { type: 'string' },
                        url: { type: 'string' },
                        notes: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' }
                    }
                }
            }
        }
    }
}


export const deleteServiceRouteSchema = {
    summary: 'Deletar serviço',
    tags: ['Services'],
    response: {
        204: {
            description: 'Deletar serviço',
        }
    }
}


export const uploadImageUserRouteSchema = {
    summary: 'Upload da imagem do serviço',
    tags: ['Services'],
    response: {
        200: {
            description: 'Upload da imagem',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        url: { type: 'string' },
                    }
                }
            }
        }
    }
}