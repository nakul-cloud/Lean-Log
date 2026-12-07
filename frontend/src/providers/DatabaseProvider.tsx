import React, { useMemo, type ReactNode } from 'react';
import { Database } from '@nozbe/watermelondb';
import {
  DatabaseProvider as WatermelonDatabaseProvider,
  useDatabase,
} from '@nozbe/watermelondb/react';

import { createDatabaseAdapter } from '../config/database';
import type { DatabaseAdapterMode } from '../config/settings';
import { migrations } from '../migrations';
import { MODEL_CLASSES, schema } from '../models';
import { logger } from '../utils/logger';

let sharedDatabase: Database | null = null;

/**
 * Factory creating an isolated or shared WatermelonDB Database instance.
 * Accepts optional adapterMode override so Jest/integration tests stay isolated.
 */
export function createAppDatabase(options?: {
  readonly adapterMode?: DatabaseAdapterMode;
  readonly dbName?: string;
}): Database {
  const adapter = createDatabaseAdapter({
    schema,
    migrations,
    adapterMode: options?.adapterMode,
    dbName: options?.dbName,
  });

  return new Database({
    adapter,
    modelClasses: MODEL_CLASSES,
  });
}

/**
 * Lazily returns the shared singleton database instance for app runtime services.
 */
export function getDatabase(): Database {
  if (!sharedDatabase) {
    logger.debug('Creating shared WatermelonDB Database instance');
    sharedDatabase = createAppDatabase();
  }
  return sharedDatabase;
}

interface DatabaseProviderProps {
  readonly children: ReactNode;
  readonly database?: Database;
}

export function DatabaseProvider({
  children,
  database,
}: DatabaseProviderProps): React.ReactElement {
  const dbInstance = useMemo(() => database ?? getDatabase(), [database]);

  return (
    <WatermelonDatabaseProvider database={dbInstance}>
      {children}
    </WatermelonDatabaseProvider>
  );
}

export { useDatabase };
