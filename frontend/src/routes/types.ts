import type { NavigatorScreenParams } from '@react-navigation/native';

import type { MealSlot } from '../config/constants';

export type MainTabParamList = {
  Today: undefined;
  Food: undefined;
  Train: undefined;
  Progress: undefined;
  Plan: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Settings: undefined;
  SavedFoods: undefined;
  CreateFood: { readonly foodId?: string } | undefined;
  SavedMeals: { readonly targetDate?: string; readonly targetSlot?: MealSlot } | undefined;
  CreateMeal: { readonly templateId?: string } | undefined;
};
