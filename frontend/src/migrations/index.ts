import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

/**
 * Incremental WatermelonDB schema migrations.
 * Baseline V1 is created from schema.ts; future upgrades (toVersion: 2+)
 * are appended in chronological order from ./versions/.
 */
export const migrations = schemaMigrations({
  migrations: [],
});
