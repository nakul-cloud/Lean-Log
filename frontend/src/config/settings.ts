import Constants from 'expo-constants';

export type AppEnvironment = 'development' | 'preview' | 'production' | 'test';
export type DatabaseAdapterMode = 'auto' | 'sqlite' | 'loki';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'silent';

export interface AppSettings {
  readonly appName: string;
  readonly appSlug: string;
  readonly appVersion: string;
  readonly appEnv: AppEnvironment;
  readonly dbName: string;
  readonly dbAdapter: DatabaseAdapterMode;
  readonly backupVersion: number;
  readonly apiBaseUrl: string;
  readonly apiTimeoutMs: number;
  readonly otaEnabled: boolean;
  readonly otaCheckOnLaunch: boolean;
  readonly logLevel: LogLevel;
}

const VALID_ENVS = new Set<AppEnvironment>(['development', 'preview', 'production', 'test']);
const VALID_ADAPTERS = new Set<DatabaseAdapterMode>(['auto', 'sqlite', 'loki']);
const VALID_LOG_LEVELS = new Set<LogLevel>(['debug', 'info', 'warn', 'error', 'silent']);

function readExtraValue(key: string): unknown {
  const extra = Constants.expoConfig?.extra as Record<string, unknown> | undefined;
  return extra?.[key];
}

function parseBoolean(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true') return true;
    if (normalized === 'false') return false;
  }
  return fallback;
}

function parsePositiveInt(value: unknown, fallback: number): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

/**
 * Resolves typed runtime configuration from EXPO_PUBLIC_* env vars and Expo extra config.
 * Accepts optional envOverrides for deterministic unit testing.
 */
export function getAppSettings(envOverrides?: Record<string, unknown>): AppSettings {
  const resolveValue = (
    envKey: string,
    inlinedEnvValue: string | undefined,
    extraKey: string,
    fallback: unknown
  ): unknown => {
    if (envOverrides && envOverrides[envKey] !== undefined) {
      return envOverrides[envKey];
    }
    if (inlinedEnvValue !== undefined && inlinedEnvValue !== '') {
      return inlinedEnvValue;
    }
    const extraVal = readExtraValue(extraKey);
    if (extraVal !== undefined && extraVal !== '') {
      return extraVal;
    }
    return fallback;
  };

  const rawEnv = String(
    resolveValue('EXPO_PUBLIC_APP_ENV', process.env.EXPO_PUBLIC_APP_ENV, 'appEnv', 'development')
  );
  const rawAdapter = String(
    resolveValue('EXPO_PUBLIC_DB_ADAPTER', process.env.EXPO_PUBLIC_DB_ADAPTER, 'dbAdapter', 'auto')
  );
  const rawLogLevel = String(
    resolveValue('EXPO_PUBLIC_LOG_LEVEL', process.env.EXPO_PUBLIC_LOG_LEVEL, 'logLevel', 'debug')
  );

  const appEnv: AppEnvironment = VALID_ENVS.has(rawEnv as AppEnvironment)
    ? (rawEnv as AppEnvironment)
    : 'development';

  const dbAdapter: DatabaseAdapterMode = VALID_ADAPTERS.has(rawAdapter as DatabaseAdapterMode)
    ? (rawAdapter as DatabaseAdapterMode)
    : 'auto';

  const logLevel: LogLevel = VALID_LOG_LEVELS.has(rawLogLevel as LogLevel)
    ? (rawLogLevel as LogLevel)
    : 'debug';

  return {
    appName: String(
      resolveValue(
        'EXPO_PUBLIC_APP_NAME',
        process.env.EXPO_PUBLIC_APP_NAME,
        'appName',
        Constants.expoConfig?.name ?? 'LeanLog'
      )
    ),
    appSlug: String(
      resolveValue(
        'EXPO_PUBLIC_APP_SLUG',
        process.env.EXPO_PUBLIC_APP_SLUG,
        'appSlug',
        Constants.expoConfig?.slug ?? 'leanlog'
      )
    ),
    appVersion: String(
      resolveValue(
        'EXPO_PUBLIC_APP_VERSION',
        process.env.EXPO_PUBLIC_APP_VERSION,
        'appVersion',
        Constants.expoConfig?.version ?? '1.0.0'
      )
    ),
    appEnv,
    dbName: String(
      resolveValue('EXPO_PUBLIC_DB_NAME', process.env.EXPO_PUBLIC_DB_NAME, 'dbName', 'leanlog')
    ),
    dbAdapter,
    backupVersion: parsePositiveInt(
      resolveValue(
        'EXPO_PUBLIC_BACKUP_VERSION',
        process.env.EXPO_PUBLIC_BACKUP_VERSION,
        'backupVersion',
        1
      ),
      1
    ),
    apiBaseUrl: String(
      resolveValue('EXPO_PUBLIC_API_BASE_URL', process.env.EXPO_PUBLIC_API_BASE_URL, 'apiBaseUrl', '')
    ).trim(),
    apiTimeoutMs: parsePositiveInt(
      resolveValue(
        'EXPO_PUBLIC_API_TIMEOUT_MS',
        process.env.EXPO_PUBLIC_API_TIMEOUT_MS,
        'apiTimeoutMs',
        10000
      ),
      10000
    ),
    otaEnabled: parseBoolean(
      resolveValue('EXPO_PUBLIC_OTA_ENABLED', process.env.EXPO_PUBLIC_OTA_ENABLED, 'otaEnabled', true),
      true
    ),
    otaCheckOnLaunch: parseBoolean(
      resolveValue(
        'EXPO_PUBLIC_OTA_CHECK_ON_LAUNCH',
        process.env.EXPO_PUBLIC_OTA_CHECK_ON_LAUNCH,
        'otaCheckOnLaunch',
        true
      ),
      true
    ),
    logLevel,
  };
}
