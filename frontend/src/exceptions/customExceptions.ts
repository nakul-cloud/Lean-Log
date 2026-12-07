/**
 * Typed domain and infrastructure exceptions for consistent error propagation.
 */

export type AppErrorCode =
  | 'VALIDATION_ERROR'
  | 'DATABASE_ERROR'
  | 'BACKUP_PARSE_ERROR'
  | 'NOT_FOUND_ERROR'
  | 'UPDATE_ERROR'
  | 'UNKNOWN_ERROR';

export interface AppErrorDetails {
  readonly fieldErrors?: Record<string, string>;
  readonly cause?: unknown;
}

export class AppException extends Error {
  readonly code: AppErrorCode;
  readonly details?: AppErrorDetails;

  constructor(code: AppErrorCode, message: string, details?: AppErrorDetails) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends AppException {
  constructor(message: string, fieldErrors?: Record<string, string>, cause?: unknown) {
    super('VALIDATION_ERROR', message, { fieldErrors, cause });
  }
}

export class DatabaseError extends AppException {
  constructor(message: string, cause?: unknown) {
    super('DATABASE_ERROR', message, { cause });
  }
}

export class BackupParseError extends AppException {
  constructor(message: string, cause?: unknown) {
    super('BACKUP_PARSE_ERROR', message, { cause });
  }
}

export class NotFoundError extends AppException {
  constructor(message: string, cause?: unknown) {
    super('NOT_FOUND_ERROR', message, { cause });
  }
}

export class UpdateError extends AppException {
  constructor(message: string, cause?: unknown) {
    super('UPDATE_ERROR', message, { cause });
  }
}

/**
 * Normalizes any thrown value into a typed AppException without losing context.
 */
export function toAppException(error: unknown, fallbackMessage = 'An unexpected error occurred.'): AppException {
  if (error instanceof AppException) {
    return error;
  }
  if (error instanceof Error) {
    return new AppException('UNKNOWN_ERROR', error.message || fallbackMessage, { cause: error });
  }
  return new AppException('UNKNOWN_ERROR', fallbackMessage, { cause: error });
}
