import { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

const SCHEMA = process.env.DATABASE_SCHEMA ?? 'vaulthub';
const TABLE = { schema: SCHEMA, name: 'users' };

export async function up(pgm: MigrationBuilder): Promise<void> {

  // ✅ FUNÇÃO SHARED — usada por todos os triggers updated_at
  pgm.sql(`
    CREATE OR REPLACE FUNCTION update_updated_at_column()
    RETURNS TRIGGER AS $$
    BEGIN
      NEW.updated_at = NOW();
      RETURN NEW;
    END;
    $$ language 'plpgsql';
  `);

  pgm.createTable(TABLE, {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    name: {
      type: 'varchar(150)',
      notNull: true,
    },
    email: {
      type: 'varchar(255)',
      notNull: true,
      unique: true,
    },
    password: {
      type: 'text',
      notNull: true,
    },
    role: {
      type: 'varchar(50)',
      notNull: true,
      default: 'staff',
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

  // Índice único para email
  pgm.createIndex(TABLE, 'email', {
    name: 'idx_users_email',
    unique: true,
  });

  // Trigger updated_at
  pgm.createTrigger(TABLE, 'update_users_updated_at', {
    when: 'BEFORE',
    operation: 'UPDATE',
    function: `update_updated_at_column`,
    level: 'ROW',
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTrigger(TABLE, 'update_users_updated_at', { ifExists: true });
  pgm.dropIndex(TABLE, 'email', { name: 'idx_users_email', ifExists: true });
  pgm.dropTable(TABLE, { ifExists: true });

  // ✅ Remove função ao reverter users (última tabela a ser revertida)
  pgm.sql('DROP FUNCTION IF EXISTS update_updated_at_column();');
}