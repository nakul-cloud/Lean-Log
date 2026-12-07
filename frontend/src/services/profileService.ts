import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Database } from '@nozbe/watermelondb';

import {
  PROFILE_BOUNDS,
  STORAGE_KEYS,
  type GoalOption,
  type SexOption,
} from '../config/constants';
import { DatabaseError } from '../exceptions/customExceptions';
import { calculateBMI } from '../logic/nutrition';
import { BodyLog, Profile, TABLE_NAMES } from '../models';
import { getDatabase } from '../providers/DatabaseProvider';
import type { ValidatedProfileInput } from '../schemas/profileSchema';
import { getTodayDateString } from '../utils/dateUtils';

export interface ProfileDTO {
  readonly id: string;
  readonly name: string | null;
  readonly age: number;
  readonly sex: SexOption;
  readonly heightCm: number;
  readonly goal: GoalOption;
  readonly calorieTarget: number;
  readonly calorieTargetMin: number | null;
  readonly calorieTargetMax: number | null;
  readonly proteinTargetG: number;
  readonly stepTarget: number;
  readonly sleepTargetHours: number;
  readonly trainingDaysPerWeek: number;
  readonly estimatedMaintenanceKcal: number | null;
  readonly observedMaintenanceKcal: number | null;
  readonly reviewIntervalDays: number;
}

export interface InitialMeasurementsInput {
  readonly weightKg?: number | null;
  readonly waistCm?: number | null;
}

function mapProfileToDTO(model: Profile): ProfileDTO {
  return {
    id: model.id,
    name: model.name ?? null,
    age: model.age,
    sex: model.sex,
    heightCm: model.heightCm,
    goal: model.goal,
    calorieTarget: model.calorieTarget,
    calorieTargetMin: model.calorieTargetMin ?? null,
    calorieTargetMax: model.calorieTargetMax ?? null,
    proteinTargetG: model.proteinTargetG,
    stepTarget: model.stepTarget,
    sleepTargetHours: model.sleepTargetHours,
    trainingDaysPerWeek: model.trainingDaysPerWeek,
    estimatedMaintenanceKcal: model.estimatedMaintenanceKcal ?? null,
    observedMaintenanceKcal: model.observedMaintenanceKcal ?? null,
    reviewIntervalDays: model.reviewIntervalDays,
  };
}

function applyProfileFields(record: Profile, input: ValidatedProfileInput): void {
  record.name = input.name?.trim() || null;
  record.age = input.age;
  record.sex = input.sex;
  record.heightCm = input.heightCm;
  record.goal = input.goal;
  record.calorieTarget = input.calorieTarget;
  record.calorieTargetMin = input.calorieTargetMin ?? null;
  record.calorieTargetMax = input.calorieTargetMax ?? null;
  record.proteinTargetG = input.proteinTargetG;
  record.stepTarget = input.stepTarget;
  record.sleepTargetHours = input.sleepTargetHours;
  record.trainingDaysPerWeek = input.trainingDaysPerWeek;
  record.estimatedMaintenanceKcal = input.estimatedMaintenanceKcal ?? null;
  record.observedMaintenanceKcal = input.observedMaintenanceKcal ?? null;
  record.reviewIntervalDays =
    input.reviewIntervalDays ?? PROFILE_BOUNDS.DEFAULT_REVIEW_INTERVAL_DAYS;
}

export const profileService = {
  async getProfile(db: Database = getDatabase()): Promise<ProfileDTO | null> {
    try {
      const records = await db.get<Profile>(TABLE_NAMES.PROFILES).query().fetch();
      if (records.length === 0) {
        return null;
      }
      return mapProfileToDTO(records[0]);
    } catch (error) {
      throw new DatabaseError('Failed to load profile from local storage.', error);
    }
  },

  async saveProfile(
    input: ValidatedProfileInput,
    initialMeasurements?: InitialMeasurementsInput,
    db: Database = getDatabase()
  ): Promise<ProfileDTO> {
    try {
      const savedModel = await db.write(async () => {
        const collection = db.get<Profile>(TABLE_NAMES.PROFILES);
        const existing = await collection.query().fetch();

        const profileModel =
          existing.length > 0
            ? await existing[0].update((record) => applyProfileFields(record, input))
            : await collection.create((record) => applyProfileFields(record, input));

        const hasWeight =
          typeof initialMeasurements?.weightKg === 'number' && initialMeasurements.weightKg > 0;
        const hasWaist =
          typeof initialMeasurements?.waistCm === 'number' && initialMeasurements.waistCm > 0;

        if (hasWeight || hasWaist) {
          await db.get<BodyLog>(TABLE_NAMES.BODY_LOGS).create((body) => {
            body.date = getTodayDateString();
            body.weightKg = hasWeight ? initialMeasurements!.weightKg! : null;
            body.waistCm = hasWaist ? initialMeasurements!.waistCm! : null;
            body.bodyFatPct = null;
            body.muscleMassPct = null;
            body.visceralFat = null;
            body.subcutaneousFatPct = null;
            body.bmi = hasWeight
              ? calculateBMI(initialMeasurements!.weightKg!, input.heightCm)
              : null;
            body.bmrKcal = null;
            body.bodyAge = null;
            body.notes = null;
          });
        }

        return profileModel;
      });

      return mapProfileToDTO(savedModel);
    } catch (error) {
      throw new DatabaseError('Failed to save profile to local storage.', error);
    }
  },

  async isOnboardingComplete(): Promise<boolean> {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
    return value === 'true';
  },

  async setOnboardingComplete(completed: boolean): Promise<void> {
    if (completed) {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
    } else {
      await AsyncStorage.removeItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
    }
  },
};
