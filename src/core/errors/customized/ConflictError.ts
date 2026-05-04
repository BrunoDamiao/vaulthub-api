import { AppError } from "@/core/errors/AppError";

// Erro 409 - Recurso já existe 
export class ConflictError extends AppError {
    constructor(message: string = 'Recurso já existe') {
        super(
            message, 
            'CONFLICT_ERROR', 
            409
        );
    }
}