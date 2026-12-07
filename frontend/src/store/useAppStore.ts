import { create } from 'zustand';

import type { DailyMacroTotals } from '../logic/nutrition';
import type { ProfileDTO } from '../services/profileService';

export interface TodayNutritionSummary {
  readonly date: string;
  readonly totals: DailyMacroTotals;
  readonly entryCount: number;
}

export interface AppStoreState {
  readonly profile: ProfileDTO | null;
  readonly onboardingComplete: boolean;
  readonly isBootstrapped: boolean;
  readonly todaySummary: TodayNutritionSummary | null;
  setProfile: (profile: ProfileDTO | null) => void;
  setOnboardingComplete: (complete: boolean) => void;
  setBootstrapped: (bootstrapped: boolean) => void;
  setTodaySummary: (summary: TodayNutritionSummary | null) => void;
  reset: () => void;
}

export const useAppStore = create<AppStoreState>((set) => ({
  profile: null,
  onboardingComplete: false,
  isBootstrapped: false,
  todaySummary: null,
  setProfile: (profile) => set({ profile }),
  setOnboardingComplete: (onboardingComplete) => set({ onboardingComplete }),
  setBootstrapped: (isBootstrapped) => set({ isBootstrapped }),
  setTodaySummary: (todaySummary) => set({ todaySummary }),
  reset: () =>
    set({
      profile: null,
      onboardingComplete: false,
      isBootstrapped: false,
      todaySummary: null,
    }),
}));
