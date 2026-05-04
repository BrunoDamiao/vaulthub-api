import { FastifyRequest } from 'fastify';
import { AppError } from '@/core/errors';
import { logger } from '@/infrastructure/logger/logger';

// type LogLevel = 'warn' | 'error';

export const loggerWarn = (request: FastifyRequest, error: AppError) => {
    logger.warn({
        ip: request.ip,
        url: request.url,
        method: request.method,
        code: error.code,
        statusCode: error.statusCode,
        message: error.message,
        details: error.details
    });
};

export const loggerUnexpectedError = (request: FastifyRequest, error: Error) => {
    logger.error({
        ip: request.ip,
        url: request.url,
        method: request.method,
        userAgent: request.headers['user-agent'],
        error: error.message,
        stack: error.stack
    });
};