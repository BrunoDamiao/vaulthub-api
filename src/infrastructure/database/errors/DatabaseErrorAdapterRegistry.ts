import { DatabaseErrorAdapter } from '@/infrastructure/database/errors/DatabaseErrorInterface';
import { PostgresErrorAdapter } from '@/infrastructure/database/errors/PostgresErrorAdapter';
import { MySQLErrorAdapter } from '@/infrastructure/database/errors/MySQLErrorAdapter';

/**
 * Registry de adapters de erro de banco
 * Permite adicionar novos bancos sem quebrar open-close;
 */
class DatabaseErrorAdapterRegistry {
  private adapters: Map<string, DatabaseErrorAdapter> = new Map();

  constructor() {
    // ✅ Registra adapters disponíveis
    this.register('postgres', new PostgresErrorAdapter());
    this.register('postgresql', new PostgresErrorAdapter());
    this.register('mysql', new MySQLErrorAdapter());
    // Adicionar MongoDB? Só mais 1 linha:
    // this.register('mongodb', new MongoErrorAdapter());
  }

  /**
   * Registra um novo adapter
   */
  register(type: string, adapter: DatabaseErrorAdapter): void {
    this.adapters.set(type.toLowerCase(), adapter);
  }

  /**
   * Busca adapter por tipo de banco
   */
  get(type: string): DatabaseErrorAdapter {
    const adapter = this.adapters.get(type.toLowerCase());
    
    if (!adapter) {
      throw new Error(`Adapter de erro não encontrado para banco: ${type}`);
    }
    
    return adapter;
  }

  /**
   * Lista tipos de bancos suportados
   */
  getSupportedTypes(): string[] {
    return Array.from(this.adapters.keys());
  }
}

// ✅ Singleton (instância única)
export const databaseErrorAdapterRegistry = new DatabaseErrorAdapterRegistry();