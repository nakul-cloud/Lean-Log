import type { z } from 'zod';

import { APP_STRINGS } from '../config/strings';
import { ValidationError } from '../exceptions/customExceptions';

/**
 * Parses unknown input with a Zod schema and throws a typed ValidationError
 * containing field-level error messages if validation fails.
 */
export function parseWithSchema<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  input: unknown
): z.infer<TSchema> {
  const result = schema.safeParse(input);
  if (result.success) {
    return result.data;
  }

  const fieldErrors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const pathKey = issue.path.length > 0 ? issue.path.join('.') : '_form';
    if (!fieldErrors[pathKey]) {
      fieldErrors[pathKey] = issue.message;
    }
  }

  const firstMessage = Object.values(fieldErrors)[0] ?? APP_STRINGS.errors.validationFailed;
  throw new ValidationError(firstMessage, fieldErrors, result.error);
}
