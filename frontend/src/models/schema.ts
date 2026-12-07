import { appSchema } from '@nozbe/watermelondb';

import { SCHEMA_VERSION_V1, V1_TABLES } from '../migrations/versions/v1_initial_schema';

export const CURRENT_SCHEMA_VERSION = SCHEMA_VERSION_V1;

export const schema = appSchema({
  version: CURRENT_SCHEMA_VERSION,
  tables: V1_TABLES,
});
