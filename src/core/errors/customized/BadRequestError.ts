import { AppError } from "@/core/errors/AppError";

// Erro 400 - Dados inválidos
export class BadRequestError extends AppError {
    constructor(message: string = 'Requisição inválida') {
        super(
            message, 
            'BAD_REQUEST_ERROR', 
            400
        );
    }
}