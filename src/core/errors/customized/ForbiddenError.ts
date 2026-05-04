import { AppError } from "@/core/errors/AppError";

// Erro 403 - Sem permissão
export class ForbiddenError extends AppError {
    constructor(message: string = 'Acesso negado') {
        super(
            message, 
            'FORBIDDEN_ERROR', 
            403
        );
    }
}