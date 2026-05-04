import { AppError } from "@/core/errors/AppError";

// Erro 500 - Erro de banco de dados
export class DataBaseError extends AppError {
    constructor(message?: string, details?: unknown) {
        super(
            message || 'Erro ao acessar o banco de dados',
            'DATABASE_ERROR', 
            500,
            details
        );
    }
}