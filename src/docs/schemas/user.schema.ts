import { z } from 'zod'
import { createUserSchema, updateUserSchema } from '@/schemas/UserSchema'

export const createUserRouteSchema = {
    summary: 'Criar novo usuário',
    tags: ['Users'],
    body: z.toJSONSchema(createUserSchema, { target: 'draft-7' }),
    response: {
        201: {
            description: 'Usuário criado com sucesso',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                        role: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' }
                    }
                }
            }
        }
    }
}


export const listUserRouteSchema = {
    summary: 'listar todos os usuários',
    tags: ['Users'],
    response: {
        200: {
            description: 'Lista todos os usuários criados',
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
                            role: { type: 'string' },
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


export const readUserRouteSchema = {
    summary: 'listar usuário por :id',
    tags: ['Users'],
    response: {
        200: {
            description: 'Lista usuário criados',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                        role: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' }
                    }
                }
            }
        }
    }
}


export const updateUserRouteSchema = {
    summary: 'Atualiza usuário',
    tags: ['Users'],
    body: z.toJSONSchema(updateUserSchema, { target: 'draft-7' }),
    response: {
        200: {
            description: 'Atualiza usuário',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                        role: { type: 'string' },
                        active: { type: 'boolean' },
                        updated_at: { type: 'string' },
                        created_at: { type: 'string' },
                    }
                }
            }
        }
    }
}


export const deleteUserRouteSchema = {
    summary: 'Deleta usuário por :id',
    tags: ['Users'],
    response: {
        204: {
            description: 'Usuário deletado com sucesso',
        }
    }
}


export const statusUserRouteSchema = {
    summary: 'Toogle status usuário por :id',
    tags: ['Users'],
    response: {
        200: {
            description: 'Toogle status usuário por :id',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        name: { type: 'string' },
                        email: { type: 'string' },
                        role: { type: 'string' },
                        active: { type: 'boolean' },
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' }
                    }
                }
            }
        }
    }
}