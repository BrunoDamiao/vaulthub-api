import { Pool } from 'pg';
import { config } from '@/config/env/envConfig';
import { AppError } from '@/core/errors/AppError';

/**
 * @pool pool
 * Pool de conexões com o banco (cria conexao com o banco)
 */
export const pool = new Pool({
  connectionString: config.db.url,
  max: 20, // ADICIONE ISSO
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000, // 2 segundos para desistir se o banco estiver off
});

/**
 * @checkDB checkDatabase
 * Check a conexao com o banco e retorna uma mensagem
 */ 
export async function checkDatabase() {
  try {
    await pool.query('SELECT 1');
    // console.log('✅ Database connected'); // console.log('✅ Database ready');
  } catch (error) {
    throw new AppError(
      'Falha na conexão com banco de dados',
      'DATABASE_CONNECTION_ERROR',
      503, // Service Unavailable
      {
        originalError: error instanceof Error ? error.message : 'Unknown error'
      }
    );
  }
}