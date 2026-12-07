import { Platform } from 'react-native';
import type { AppSchema } from '@nozbe/watermelondb';
import type { SchemaMigrations } from '@nozbe/watermelondb/Schema/migrations';
import type { DatabaseAdapter } from '@nozbe/watermelondb/adapters/type';
import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { getAppSettings, type DatabaseAdapterMode } from './settings';
import { DatabaseError } from '../exceptions/customExceptions';
import { logger } from '../utils/logger';

export interface DatabaseAdapterConfig {
  readonly schema: AppSchema;
  readonly migrations?: SchemaMigrations;
  readonly adapterMode?: DatabaseAdapterMode;
  readonly dbName?: string;
}

function isRunningInTestEnvironment(): boolean {
  return typeof process !== 'undefined' && process.env?.JEST_WORKER_ID !== undefined;
}

function createLokiAdapter(config: DatabaseAdapterConfig, dbName: string): DatabaseAdapter {
  const isTest = isRunningInTestEnvironment();
  return new LokiJSAdapter({
    dbName,
    schema: config.schema,
    migrations: config.migrations,
    useWebWorker: false,
    useIncrementalIndexedDB: !isTest && Platform.OS === 'web',
    extraLokiOptions: isTest ? { autosave: false } : undefined,
    onSetUpError: (error) => {
      logger.error('LokiJS database setup failed', error);
    },
  });
}

function createSqliteAdapter(config: DatabaseAdapterConfig, dbName: string): DatabaseAdapter {
  return new SQLiteAdapter({
    dbName,
    schema: config.schema,
    migrations: config.migrations,
    jsi: Platform.OS === 'ios' || Platform.OS === 'android',
    onSetUpError: (error) => {
      logger.error('SQLite database setup failed', error);
    },
  });
}

/**
 * Dependency-inverted database adapter factory.
 * Selects SQLite on native device builds, LokiJS in Jest/Web or when configured via env.
 */
export function createDatabaseAdapter(config: DatabaseAdapterConfig): DatabaseAdapter {
  const settings = getAppSettings();
  const mode = config.adapterMode ?? settings.dbAdapter;
  const dbName = config.dbName ?? settings.dbName;

  if (mode === 'loki' || isRunningInTestEnvironment() || Platform.OS === 'web') {
    logger.debug(`Initializing LokiJSAdapter (${dbName})`);
    return createLokiAdapter(config, dbName);
  }

  if (mode === 'sqlite') {
    logger.debug(`Initializing SQLiteAdapter (${dbName})`);
    return createSqliteAdapter(config, dbName);
  }

  // Auto mode: attempt native SQLiteAdapter and fall back cleanly to LokiJSAdapter
  // when running inside Expo Go without native WatermelonDB JSI compiled in.
  try {
    logger.debug(`Auto-selecting SQLiteAdapter (${dbName})`);
    return createSqliteAdapter(config, dbName);
  } catch (error) {
    logger.warn(
      'Native SQLiteAdapter unavailable in current runtime; falling back to LokiJSAdapter.',
      error
    );
    try {
      return createLokiAdapter(config, dbName);
    } catch (fallbackError) {
      throw new DatabaseError('Failed to initialize any database adapter.', fallbackError);
    }
  }
}
