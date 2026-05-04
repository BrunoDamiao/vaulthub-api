import { AppError } from "@/core/errors/AppError";

/**
 * Token não fornecido
 */
export class TokenNotProvidedError extends AppError {
    constructor(message: string = 'Token de autenticação não fornecido') {
        super(
            message, 
            'TOKEN_NOT_PROVIDED', 
            401
        );
    }
}

/**
 * Token inválido (malformado, assinatura errada)
 */
export class InvalidTokenError extends AppError {
  constructor(message: string = 'Token de autenticação inválido') {
    super(
      message,
      'INVALID_TOKEN',
      401
    );
  }
}

/**
 * Token expirado
 */
export class TokenExpiredError extends AppError {
  constructor(message: string = 'Token de autenticação expirado. Faça login novamente') {
    super(
      message,
      'TOKEN_EXPIRED',
      401
    );
  }
}

/**
 * Formato de Authorization header errado
 */
export class InvalidAuthHeaderError extends AppError {
  constructor(message: string = 'Formato do header Authorization inválido. Use: Bearer <token>') {
    super(
      message,
      'INVALID_AUTH_HEADER',
      401
    );
  }
}