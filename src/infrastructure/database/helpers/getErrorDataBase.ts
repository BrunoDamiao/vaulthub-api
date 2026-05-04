import { DataBaseError } from '@/core/errors/customized';
import { DatabaseErrorAdapterFactory } from '@/infrastructure/database/errors/DatabaseErrorAdapterFactory';
import { DatabaseErrorType } from '@/infrastructure/database/errors/DatabaseErrorInterface';
import { ConflictError } from '@/core/errors/customized/ConflictError';
import { NotFoundError } from '@/core/errors/customized/NotFoundError';
import { BadRequestError } from '@/core/errors/customized/BadRequestError';

/**
 * Wrapper para queries do banco
 * Converte erros específicos do banco em erros padronizados da aplicação
 */
export async function getErrorDataBase<T>(
  operation: () => Promise<T>
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    // ✅ Adapter converte erro específico → genérico
    const { type, details } = DatabaseErrorAdapterFactory.parse(error);

    // ✅ Mapeia tipo genérico → AppError padronizado
    switch (type) {
      case DatabaseErrorType.DUPLICATE:
        throw new ConflictError('Registro já existe');
      
      case DatabaseErrorType.FOREIGN_KEY:
        throw new BadRequestError('Referência inválida');
      
      case DatabaseErrorType.NOT_FOUND:
        throw new NotFoundError('Recurso não encontrado no banco');
      
      case DatabaseErrorType.INVALID_DATA:
        throw new BadRequestError('Dados inválidos');
      
      case DatabaseErrorType.CONNECTION:
        throw new DataBaseError('Erro de conexão com o banco');
      
      case DatabaseErrorType.UNKNOWN:
      default:
        throw new DataBaseError(
          details.message || 'Erro desconhecido no banco de dados'
        );
    }
  }
}
