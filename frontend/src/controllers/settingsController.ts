import type { Database } from '@nozbe/watermelondb';

import { getDatabase } from '../providers/DatabaseProvider';
import { profileInputSchema, type ProfileInput } from '../schemas/profileSchema';
import { nutritionService } from '../services/nutritionService';
import {
  profileService,
  type InitialMeasurementsInput,
  type ProfileDTO,
} from '../services/profileService';
import { useAppStore } from '../store/useAppStore';
import { getTodayDateString } from '../utils/dateUtils';
import { executeSafe, type ServiceResponse } from '../utils/responseUtils';
import { parseWithSchema } from '../utils/validationUtils';

export interface BootstrapResult {
  readonly onboardingComplete: boolean;
  readonly profile: ProfileDTO | null;
}

export const settingsController = {
  async bootstrapAppState(db: Database = getDatabase()): Promise<ServiceResponse<BootstrapResult>> {
    return executeSafe<BootstrapResult>('settingsController.bootstrapAppState', async () => {
      const today = getTodayDateString();
      const [flagComplete, profile, todayFood] = await Promise.all([
        profileService.isOnboardingComplete(),
        profileService.getProfile(db),
        nutritionService.getDailySummaryForDate(today, db),
      ]);

      const onboardingComplete = flagComplete && profile !== null;
      const store = useAppStore.getState();
      store.setProfile(profile);
      store.setTodaySummary({
        date: todayFood.date,
        totals: todayFood.totals,
        entryCount: todayFood.entries.length,
      });
      store.setOnboardingComplete(onboardingComplete);
      store.setBootstrapped(true);

      return { onboardingComplete, profile };
    });
  },

  async loadProfile(db: Database = getDatabase()): Promise<ServiceResponse<ProfileDTO | null>> {
    return executeSafe<ProfileDTO | null>('settingsController.loadProfile', async () => {
      const profile = await profileService.getProfile(db);
      useAppStore.getState().setProfile(profile);
      return profile;
    });
  },

  async completeOnboarding(
    input: ProfileInput,
    initialMeasurements?: InitialMeasurementsInput,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<ProfileDTO>> {
    return executeSafe<ProfileDTO>('settingsController.completeOnboarding', async () => {
      const validated = parseWithSchema(profileInputSchema, input);
      const savedProfile = await profileService.saveProfile(validated, initialMeasurements, db);
      await profileService.setOnboardingComplete(true);

      const store = useAppStore.getState();
      store.setProfile(savedProfile);
      store.setOnboardingComplete(true);
      store.setBootstrapped(true);

      return savedProfile;
    });
  },

  async updateProfile(
    input: ProfileInput,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<ProfileDTO>> {
    return executeSafe<ProfileDTO>('settingsController.updateProfile', async () => {
      const validated = parseWithSchema(profileInputSchema, input);
      const savedProfile = await profileService.saveProfile(validated, undefined, db);

      useAppStore.getState().setProfile(savedProfile);
      return savedProfile;
    });
  },
};
