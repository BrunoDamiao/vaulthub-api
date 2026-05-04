import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { AppError, ValidationError, loggerWarn, loggerUnexpectedError } from '@/core/errors';

export function ErrorHandler(
    error: FastifyError | Error,
    request: FastifyRequest,
    reply: FastifyReply
) {
    
    // 1️⃣ Erro de validação Zod (400)
    if (error instanceof ValidationError) {
        loggerWarn(request, error);
        return reply.status(400).send({
            error: {
                code: error.code,
                message: error.message,
                details: error.details,
            },
        });
    }
        
    // 2️⃣ Erros conhecidos 401, 404, 409, etc)
    if (error instanceof AppError) {
        loggerWarn(request, error);
        return reply.status(error.statusCode).send({
            error: {
                code: error.code,
                message: error.message,
                details: error.details,
            },
        });
    }

    // 3️⃣ Erro inesperado (500)
    loggerUnexpectedError(request, error);
    return reply.status(500).send({
        error: {
            code: 'INTERNAL_SERVER_ERROR',
            message: 'Erro interno do servidor',
        },
    });
}

/*if (error instanceof ZodError) {
    console.error('⚠️ Erro de validação:', {
        ip: request.ip,
        url: request.url,
        method: request.method,
        userAgent: request.headers['user-agent'],
        errors: error.issues,
    });

    return reply.status(400).send({
        error: {
            code: 'VALIDATION_ERROR',
            message: 'Dados inválidos',
            details: error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message,
            })),
        },
    });
}*/

/*
if (isDev) {
    // Log detalhado
    /*
    console.error('🔥 ERRO 500:', {
        message: error.message,
        stack: error.stack,
        url: request.url,
        method: request.method,
        body: request.body
    });
    */
    // Log Simples
    // console.error('❌ Erro capturado:', error);
    
    /*console.error('⚠️ Erro de validação:', {
        ip: request.ip,                           // ← IP do cliente
        url: request.url,                         // ← URL acessada
        method: request.method,                   // ← GET, POST, etc
        userAgent: request.headers['user-agent'], // ← Navegador/app
        errors: error.issues,                     // ← Detalhes dos erros
    });*//*
    }
*/