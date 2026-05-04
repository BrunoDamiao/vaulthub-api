import { z } from 'zod'
import { createCategorySchema, updateCategorySchema } from '@/schemas/CategorySchema'

export const createCategoryRouteSchema = {
    summary: 'Criar novo categoria',
    tags: ['Categories'],
    body: z.toJSONSchema(createCategorySchema, { target: 'draft-7' }),
    response: {
        201: {
            description: 'Categoria criada com sucesso',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        title: { type: 'string' },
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


export const listCategoryRouteSchema = {
    summary: 'listar todas as categorias',
    tags: ['Categories'],
    response: {
        200: {
            description: 'listar categorias',
            type: 'object',
            properties: {
                data: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string' },
                            title: { type: 'string' },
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


export const updateCategoryRouteSchema = {
    summary: 'Atualizar categoria',
    tags: ['Categories'],
    body: z.toJSONSchema(updateCategorySchema, { target: 'draft-7' }),
    response: {
        200: {
            description: 'Atualiza categoria',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        title: { type: 'string' },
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



export const deleteCategoryRouteSchema = {
    summary: 'Deletar categoria',
    tags: ['Categories'],
    response: {
        204: {
            description: 'Deletar categoria',
        }
    }
}