import {
  DatabaseErrorAdapter,
  DatabaseErrorType,
  DatabaseErrorDetails,
  DatabaseErrorResult,
} from '@/infrastructure/database/errors/DatabaseErrorInterface';

export class MySQLErrorAdapter implements DatabaseErrorAdapter {
  
  parse(error: any): DatabaseErrorResult {
    const code = error.errno?.toString() || 'UNKNOWN';
    const message = error.sqlMessage || error.message || 'Erro desconhecido';

    // Mapeamento MySQL → tipo genérico
    const errorTypeMap: Record<string, DatabaseErrorType> = {
      '1062': DatabaseErrorType.DUPLICATE,       // ER_DUP_ENTRY
      '1452': DatabaseErrorType.FOREIGN_KEY,     // ER_NO_REFERENCED_ROW
      '1146': DatabaseErrorType.NOT_FOUND,       // ER_NO_SUCH_TABLE
      '1054': DatabaseErrorType.NOT_FOUND,       // ER_BAD_FIELD_ERROR
      '1366': DatabaseErrorType.INVALID_DATA,    // ER_TRUNCATED_WRONG_VALUE
      '2003': DatabaseErrorType.CONNECTION,      // ER_CON_COUNT_ERROR
    };

    const type = errorTypeMap[code] || DatabaseErrorType.UNKNOWN;

    const details: DatabaseErrorDetails = {
      code,
      message,
      table: error.table,
    };

    return { type, details };
  }
}