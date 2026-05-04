/**
 * Tipos genéricos de erros de banco
 */
export enum DatabaseErrorType {
  DUPLICATE = 'DUPLICATE',
  FOREIGN_KEY = 'FOREIGN_KEY',
  NOT_FOUND = 'NOT_FOUND',
  INVALID_DATA = 'INVALID_DATA',
  CONNECTION = 'CONNECTION',
  UNKNOWN = 'UNKNOWN',
}

/**
 * Detalhes do erro (agnóstico de banco)
 */
export interface DatabaseErrorDetails {
  code: string;
  message: string;
  constraint?: string;
  table?: string;
  column?: string;
}

/**
 * Resultado do parse
 */
export interface DatabaseErrorResult {
  type: DatabaseErrorType;
  details: DatabaseErrorDetails;
}

/**
 * Interface que todos os adapters devem implementar
 */
export interface DatabaseErrorAdapter {
  parse(error: any): DatabaseErrorResult;
}