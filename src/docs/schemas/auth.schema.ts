import { z } from 'zod'
import { signupSchema, loginSchema, puMeSchema } from '@/schemas/AuthSchema'

export const signupRouteSchema = {
    summary: 'Criar novo usuário',
    tags: ['Auth'],
    body: z.toJSONSchema(signupSchema, { target: 'draft-7' }),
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
                        created_at: { type: 'string' },
                        updated_at: { type: 'string' }
                    }
                }
            }
        }
    }
}

export const loginRouteSchema = {
    summary: 'Login no sistema',
    tags: ['Auth'],
    body: z.toJSONSchema(loginSchema, { target: 'draft-7' }),
    response: {
        200: {
            description: 'Login realizado com sucesso',
            type: 'object',
            properties: {
                data: {
                    type: 'object',
                    properties: {
                        token: { type: 'string' },
                        user:{
                            type: 'object',
                            properties: {
                                id: { type: 'string' },
                                name: { type: 'string' },
                                email: { type: 'string' },
                                role: { type: 'string' },
                            }
                        }
                    }
                }
            }
        }
    }
}

export const getMeRouteSchema = {
    summary: 'Perfil do usuario logado',
    tags: ['Auth'],
    response: {
        200: {
            description: 'Perfil do usuário',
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

export const updateMeRouteSchema = {
    summary: 'Update perfil do usuario logado',
    tags: ['Auth'],
    body: z.toJSONSchema(puMeSchema, { target: 'draft-7' }),
    response: {
        200: {
            description: 'Perfil do usuário',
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