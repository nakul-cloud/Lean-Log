import { getAppSettings } from '../../src/config/settings';
import {
  AppException,
  BackupParseError,
  DatabaseError,
  ValidationError,
  toAppException,
} from '../../src/exceptions/customExceptions';
import { executeSafe, fail, ok } from '../../src/utils/responseUtils';

describe('Phase 1 Foundation', () => {
  it('resolves typed app settings dynamically from environment overrides', () => {
    const settings = getAppSettings({
      EXPO_PUBLIC_APP_NAME: 'LeanLog Test',
      EXPO_PUBLIC_DB_ADAPTER: 'loki',
      EXPO_PUBLIC_BACKUP_VERSION: '2',
      EXPO_PUBLIC_OTA_ENABLED: 'false',
    });

    expect(settings.appName).toBe('LeanLog Test');
    expect(settings.dbAdapter).toBe('loki');
    expect(settings.backupVersion).toBe(2);
    expect(settings.otaEnabled).toBe(false);
  });

  it('falls back safely when invalid env values are provided', () => {
    const settings = getAppSettings({
      EXPO_PUBLIC_DB_ADAPTER: 'invalid_adapter',
      EXPO_PUBLIC_BACKUP_VERSION: '-5',
    });

    expect(settings.dbAdapter).toBe('auto');
    expect(settings.backupVersion).toBe(1);
  });

  it('normalizes domain exceptions accurately', () => {
    const valErr = new ValidationError('Invalid age', { age: 'Too high' });
    expect(valErr.code).toBe('VALIDATION_ERROR');
    expect(valErr.details?.fieldErrors?.age).toBe('Too high');

    const dbErr = new DatabaseError('Write failed');
    expect(dbErr.code).toBe('DATABASE_ERROR');

    const backupErr = new BackupParseError('Malformed JSON');
    expect(backupErr.code).toBe('BACKUP_PARSE_ERROR');

    const wrapped = toAppException(new Error('Boom'));
    expect(wrapped).toBeInstanceOf(AppException);
    expect(wrapped.code).toBe('UNKNOWN_ERROR');
    expect(wrapped.message).toBe('Boom');
  });

  it('wraps async operations cleanly via executeSafe', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const successRes = await executeSafe('test.ok', async () => 42);
    expect(successRes).toEqual(ok(42));

    const failRes = await executeSafe('test.fail', async () => {
      throw new ValidationError('Bad input');
    });
    expect(failRes.ok).toBe(false);
    if (!failRes.ok) {
      expect(failRes.error.code).toBe('VALIDATION_ERROR');
      expect(failRes.error.message).toBe('Bad input');
    }

    const directFail = fail('unexpected string error', 'Fallback');
    expect(directFail.ok).toBe(false);
    if (!directFail.ok) {
      expect(directFail.error.message).toBe('Fallback');
    }

    errorSpy.mockRestore();
  });
});
