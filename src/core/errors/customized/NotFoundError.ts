import { AppError } from "@/core/errors/AppError";

// Erro 404 - Não encontrado (usuário, recurso não existe)
export class NotFoundError extends AppError {
    constructor(message: string = 'Recurso não encontrado') {
        super(
            message, 
            'NOT_FOUND_ERROR', 
            404
        );
    }
}