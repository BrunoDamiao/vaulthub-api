import { AppError } from "@/core/errors/AppError";

// Erro 401 - Não autorizado (login/senha errados, token inválido)
export class UnauthorizedError extends AppError {
  constructor(message: string = 'Token inválido ou expirado') {
    super(
      message,
      'UNAUTHORIZED_ERROR',
      401
    );
  }
}



/*
export class UnauthorizedError extends AppError {
    constructor(message: string = 'Não autorizado') {
        super(message, 401);
    }
}
    */