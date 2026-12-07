import { getAppSettings, type LogLevel } from '../config/settings';

const LOG_PRIORITY: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 100,
};

export interface Logger {
  debug(message: string, context?: unknown): void;
  info(message: string, context?: unknown): void;
  warn(message: string, context?: unknown): void;
  error(message: string, context?: unknown): void;
}

class AppLogger implements Logger {
  private shouldLog(level: Exclude<LogLevel, 'silent'>): boolean {
    const settings = getAppSettings();
    const configuredLevel: LogLevel =
      settings.appEnv === 'production' && settings.logLevel === 'debug' ? 'warn' : settings.logLevel;
    return LOG_PRIORITY[level] >= LOG_PRIORITY[configuredLevel];
  }

  debug(message: string, context?: unknown): void {
    if (!this.shouldLog('debug')) return;
    if (context !== undefined) {
      console.debug(`[LeanLog][DEBUG] ${message}`, context);
    } else {
      console.debug(`[LeanLog][DEBUG] ${message}`);
    }
  }

  info(message: string, context?: unknown): void {
    if (!this.shouldLog('info')) return;
    if (context !== undefined) {
      console.info(`[LeanLog][INFO] ${message}`, context);
    } else {
      console.info(`[LeanLog][INFO] ${message}`);
    }
  }

  warn(message: string, context?: unknown): void {
    if (!this.shouldLog('warn')) return;
    if (context !== undefined) {
      console.warn(`[LeanLog][WARN] ${message}`, context);
    } else {
      console.warn(`[LeanLog][WARN] ${message}`);
    }
  }

  error(message: string, context?: unknown): void {
    if (!this.shouldLog('error')) return;
    if (context !== undefined) {
      console.error(`[LeanLog][ERROR] ${message}`, context);
    } else {
      console.error(`[LeanLog][ERROR] ${message}`);
    }
  }
}

export const logger: Logger = new AppLogger();
