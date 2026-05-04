import { pool } from '../../src/infrastructure/database/database';
import { config } from '../../src/config/env/envConfig';

export async function truncateDatabase(): Promise<void> {
  const schema = config.db.schema;
  await pool.query(`
    TRUNCATE TABLE
      ${schema}.credentials,
      ${schema}.services,
      ${schema}.categories,
      ${schema}.users
    RESTART IDENTITY CASCADE;
  `);
}