import { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

const SCHEMA = process.env.DATABASE_SCHEMA ?? 'vaulthub';

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createSchema(SCHEMA, { ifNotExists: true });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropSchema(SCHEMA, { ifExists: true });
}
