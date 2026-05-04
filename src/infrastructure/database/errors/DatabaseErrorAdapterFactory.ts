import { config } from '@/config/env/envConfig';
import { databaseErrorAdapterRegistry } from '@/infrastructure/database/errors/DatabaseErrorAdapterRegistry';
import { DatabaseErrorResult } from '@/infrastructure/database/errors/DatabaseErrorInterface';

/**
 * Factory que seleciona o adapter correto baseado na config
 */
export class DatabaseErrorAdapterFactory {
  
  /**
   * Parseia erro do banco usando adapter apropriado
   */
  static parse(error: any): DatabaseErrorResult {
    const adapter = databaseErrorAdapterRegistry.get(config.db.type);
    
    return adapter.parse(error);
  }
}