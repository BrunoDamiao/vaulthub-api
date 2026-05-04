import { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

const SCHEMA = process.env.DATABASE_SCHEMA ?? 'vaulthub';
const TABLE = { schema: SCHEMA, name: 'credentials' };

export async function up(pgm: MigrationBuilder): Promise<void> {

  pgm.createTable(TABLE, {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    user_id: {
      type: 'uuid',
      notNull: true,
      references: `"${SCHEMA}"."users"(id)`,
      onDelete: 'CASCADE',
    },
    service_id: {
      type: 'uuid',
      notNull: true,
      references: `"${SCHEMA}"."services"(id)`,
      onDelete: 'CASCADE',
    },
    name: {
      type: 'varchar(100)',
      notNull: true,
    },
    email: {
      type: 'varchar(255)',
      notNull: false,
    },
    password: {
      type: 'text',
      notNull: false,
    },
    notes: {
      type: 'text',
      notNull: false,
    },
    active: {
      type: 'boolean',
      notNull: true,
      default: true,
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.createIndex(TABLE, 'user_id', { name: 'idx_credentials_user_id' });
  pgm.createIndex(TABLE, 'service_id', { name: 'idx_credentials_service_id' });

  pgm.createTrigger(TABLE, 'update_credentials_updated_at', {
    when: 'BEFORE',
    operation: 'UPDATE',
    function: `update_updated_at_column`,
    level: 'ROW',
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTrigger(TABLE, 'update_credentials_updated_at', { ifExists: true });
  pgm.dropIndex(TABLE, 'service_id', { name: 'idx_credentials_service_id', ifExists: true });
  pgm.dropIndex(TABLE, 'user_id', { name: 'idx_credentials_user_id', ifExists: true });
  pgm.dropTable(TABLE, { ifExists: true });
}