import { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

const SCHEMA = process.env.DATABASE_SCHEMA ?? 'vaulthub';
const TABLE = { schema: SCHEMA, name: 'services' };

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
    category_id: {
      type: 'uuid',
      notNull: true,
      references: `"${SCHEMA}"."categories"(id)`,
      onDelete: 'CASCADE',
    },
    title: {
      type: 'varchar(100)',
      notNull: true,
    },
    image: {
      type: 'varchar(500)',
      notNull: false,
    },
    url: {
      type: 'varchar(500)',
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

  pgm.createIndex(TABLE, 'user_id', { name: 'idx_services_user_id' });
  pgm.createIndex(TABLE, 'category_id', { name: 'idx_services_category_id' });
  pgm.createIndex(TABLE, ['user_id', 'category_id', 'title'], {
    name: 'idx_services_user_category_title',
    unique: true,
  });

  pgm.createTrigger(TABLE, 'update_services_updated_at', {
    when: 'BEFORE',
    operation: 'UPDATE',
    function: `update_updated_at_column`,
    level: 'ROW',
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTrigger(TABLE, 'update_services_updated_at', { ifExists: true });
  pgm.dropIndex(TABLE, ['user_id', 'category_id', 'title'], { name: 'idx_services_user_category_title', ifExists: true });
  pgm.dropIndex(TABLE, 'category_id', { name: 'idx_services_category_id', ifExists: true });
  pgm.dropIndex(TABLE, 'user_id', { name: 'idx_services_user_id', ifExists: true });
  pgm.dropTable(TABLE, { ifExists: true });
}