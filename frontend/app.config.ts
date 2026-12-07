import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Dynamic Expo configuration layered over app.json.
 * Reads environment variables so no environment-specific values are hardcoded.
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  const appName = process.env.EXPO_PUBLIC_APP_NAME ?? config.name ?? 'LeanLog';
  const appSlug = process.env.EXPO_PUBLIC_APP_SLUG ?? config.slug ?? 'leanlog';
  const appVersion = process.env.EXPO_PUBLIC_APP_VERSION ?? config.version ?? '1.0.0';
  const otaEnabled = (process.env.EXPO_PUBLIC_OTA_ENABLED ?? 'true') === 'true';
  const updatesUrl = process.env.EXPO_PUBLIC_UPDATES_URL?.trim() || undefined;
  const easProjectId = process.env.EXPO_PUBLIC_EAS_PROJECT_ID?.trim() || undefined;

  return {
    ...config,
    name: appName,
    slug: appSlug,
    version: appVersion,
    runtimeVersion: {
      policy: 'appVersion',
    },
    updates: {
      enabled: otaEnabled,
      checkAutomatically: 'ON_LOAD',
      fallbackToCacheTimeout: 0,
      ...(updatesUrl ? { url: updatesUrl } : {}),
    },
    android: {
      ...config.android,
      package: process.env.EXPO_PUBLIC_ANDROID_PACKAGE ?? 'com.leanlog.app',
    },
    extra: {
      ...config.extra,
      appEnv: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
      dbName: process.env.EXPO_PUBLIC_DB_NAME ?? 'leanlog',
      dbAdapter: process.env.EXPO_PUBLIC_DB_ADAPTER ?? 'auto',
      backupVersion: Number(process.env.EXPO_PUBLIC_BACKUP_VERSION ?? '1'),
      apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? '',
      apiTimeoutMs: Number(process.env.EXPO_PUBLIC_API_TIMEOUT_MS ?? '10000'),
      otaEnabled,
      otaCheckOnLaunch: (process.env.EXPO_PUBLIC_OTA_CHECK_ON_LAUNCH ?? 'true') === 'true',
      logLevel: process.env.EXPO_PUBLIC_LOG_LEVEL ?? 'debug',
      ...(easProjectId ? { eas: { projectId: easProjectId } } : {}),
    },
  };
};
