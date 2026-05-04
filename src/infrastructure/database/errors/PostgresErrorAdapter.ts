import {
  DatabaseErrorAdapter,
  DatabaseErrorType,
  DatabaseErrorDetails,
  DatabaseErrorResult,
} from '@/infrastructure/database/errors/DatabaseErrorInterface';

export class PostgresErrorAdapter implements DatabaseErrorAdapter {
  
  parse(error: any): DatabaseErrorResult {
    const code = error.code || 'UNKNOWN';
    const message = error.message || 'Erro desconhecido';

    // Mapeamento PostgreSQL → tipo genérico
    const errorTypeMap: Record<string, DatabaseErrorType> = {
      '23505': DatabaseErrorType.DUPLICATE,
      '23503': DatabaseErrorType.FOREIGN_KEY,
      '42P01': DatabaseErrorType.NOT_FOUND,
      '42703': DatabaseErrorType.NOT_FOUND,
      '42883': DatabaseErrorType.NOT_FOUND,
      '22P02': DatabaseErrorType.INVALID_DATA,
      '23502': DatabaseErrorType.INVALID_DATA,
      '08000': DatabaseErrorType.CONNECTION,
      '08003': DatabaseErrorType.CONNECTION,
      '08006': DatabaseErrorType.CONNECTION,
    };

    const type = errorTypeMap[code] || DatabaseErrorType.UNKNOWN;

    const details: DatabaseErrorDetails = {
      code,
      message,
      constraint: error.constraint,
      table: error.table,
      column: error.column,
    };

    return { type, details };
  }
}