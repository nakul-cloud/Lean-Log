import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Database } from '@nozbe/watermelondb';

import { STORAGE_KEYS } from '../../src/config/constants';
import { settingsController } from '../../src/controllers/settingsController';
import { ValidationError } from '../../src/exceptions/customExceptions';
import { BodyLog, Profile, TABLE_NAMES } from '../../src/models';
import { createAppDatabase } from '../../src/providers/DatabaseProvider';
import { profileInputSchema } from '../../src/schemas/profileSchema';
import { profileService } from '../../src/services/profileService';
import { useAppStore } from '../../src/store/useAppStore';
import { parseWithSchema } from '../../src/utils/validationUtils';

describe('Phase 3 Onboarding & Profile', () => {
  let db: Database;

  beforeEach(async () => {
    await AsyncStorage.clear();
    useAppStore.getState().reset();
    db = createAppDatabase({
      adapterMode: 'loki',
      dbName: `leanlog_profile_test_${Date.now()}_${Math.random()}`,
    });
  });

  afterEach(async () => {
    await db.write(async () => {
      await db.unsafeResetDatabase();
    });
  });

  const validProfileInput = {
    name: 'Alex',
    age: 24,
    sex: 'male' as const,
    heightCm: 165,
    goal: 'fat_loss_recomp' as const,
    calorieTarget: 1800,
    proteinTargetG: 115,
    stepTarget: 8000,
    sleepTargetHours: 7.5,
    trainingDaysPerWeek: 5,
  };

  it('rejects out-of-bounds profile inputs with typed ValidationError', () => {
    expect(() =>
      parseWithSchema(profileInputSchema, { ...validProfileInput, age: 200 })
    ).toThrow(ValidationError);

    expect(() =>
      parseWithSchema(profileInputSchema, { ...validProfileInput, calorieTarget: -1 })
    ).toThrow(ValidationError);

    expect(() =>
      parseWithSchema(profileInputSchema, { ...validProfileInput, heightCm: 50 })
    ).toThrow(ValidationError);

    expect(() =>
      parseWithSchema(profileInputSchema, { ...validProfileInput, proteinTargetG: 900 })
    ).toThrow(ValidationError);
  });

  it('maintains a single Profile row on repeated saves and seeds initial BodyLog with BMI', async () => {
    const validated = parseWithSchema(profileInputSchema, validProfileInput);
    const savedFirst = await profileService.saveProfile(
      validated,
      { weightKg: 70, waistCm: 88 },
      db
    );

    expect(savedFirst.age).toBe(24);
    expect(savedFirst.heightCm).toBe(165);

    const bodyLogs = await db.get<BodyLog>(TABLE_NAMES.BODY_LOGS).query().fetch();
    expect(bodyLogs).toHaveLength(1);
    expect(bodyLogs[0].weightKg).toBe(70);
    expect(bodyLogs[0].waistCm).toBe(88);
    expect(bodyLogs[0].bmi).toBe(25.7);

    const updatedValidated = parseWithSchema(profileInputSchema, {
      ...validProfileInput,
      calorieTarget: 1750,
    });
    const savedSecond = await profileService.saveProfile(updatedValidated, undefined, db);

    const allProfiles = await db.get<Profile>(TABLE_NAMES.PROFILES).query().fetch();
    expect(allProfiles).toHaveLength(1);
    expect(savedSecond.id).toBe(savedFirst.id);
    expect(savedSecond.calorieTarget).toBe(1750);
  });

  it('completes onboarding, bootstraps state, and updates profile in Zustand store', async () => {
    const initialBoot = await settingsController.bootstrapAppState(db);
    expect(initialBoot.ok).toBe(true);
    if (initialBoot.ok) {
      expect(initialBoot.data.onboardingComplete).toBe(false);
      expect(initialBoot.data.profile).toBeNull();
    }

    const onboardRes = await settingsController.completeOnboarding(
      validProfileInput,
      { weightKg: 70 },
      db
    );
    expect(onboardRes.ok).toBe(true);
    expect(useAppStore.getState().onboardingComplete).toBe(true);
    expect(useAppStore.getState().profile?.calorieTarget).toBe(1800);
    expect(await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE)).toBe('true');

    const updateRes = await settingsController.updateProfile(
      { ...validProfileInput, calorieTarget: 1900, proteinTargetG: 130 },
      db
    );
    expect(updateRes.ok).toBe(true);
    expect(useAppStore.getState().profile?.calorieTarget).toBe(1900);
    expect(useAppStore.getState().profile?.proteinTargetG).toBe(130);

    const invalidUpdateSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const badRes = await settingsController.updateProfile(
      { ...validProfileInput, calorieTarget: -50 },
      db
    );
    expect(badRes.ok).toBe(false);
    if (!badRes.ok) {
      expect(badRes.error.code).toBe('VALIDATION_ERROR');
      expect(badRes.error.fieldErrors?.calorieTarget).toBeDefined();
    }
    expect(useAppStore.getState().profile?.calorieTarget).toBe(1900);
    invalidUpdateSpy.mockRestore();
  });
});
