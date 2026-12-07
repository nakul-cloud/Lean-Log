import { toAppException, type AppErrorCode } from '../exceptions/customExceptions';
import { logger } from './logger';

export interface AppErrorPayload {
  readonly code: AppErrorCode;
  readonly message: string;
  readonly fieldErrors?: Record<string, string>;
}

export type ServiceResponse<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: AppErrorPayload };

export function ok<T>(data: T): ServiceResponse<T> {
  return { ok: true, data };
}

export function fail<T = never>(
  error: unknown,
  fallbackMessage?: string
): ServiceResponse<T> {
  const normalized = toAppException(error, fallbackMessage);
  return {
    ok: false,
    error: {
      code: normalized.code,
      message: normalized.message,
      fieldErrors: normalized.details?.fieldErrors,
    },
  };
}

/**
 * Executes an async service/controller operation and wraps success or failure
 * in a uniform ServiceResponse contract.
 */
export async function executeSafe<T>(
  operationName: string,
  task: () => Promise<T>,
  fallbackMessage?: string
): Promise<ServiceResponse<T>> {
  try {
    const data = await task();
    return ok(data);
  } catch (error) {
    logger.error(`${operationName} failed`, error);
    return fail<T>(error, fallbackMessage);
  }
}
