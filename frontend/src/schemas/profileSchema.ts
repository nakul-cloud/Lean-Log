import { z } from 'zod';

import {
  BODY_BOUNDS,
  GOAL_OPTIONS,
  PROFILE_BOUNDS,
  SEX_OPTIONS,
} from '../config/constants';
import { APP_STRINGS } from '../config/strings';

export const onboardingStep1Schema = z.object({
  name: z
    .string()
    .trim()
    .max(60, APP_STRINGS.validation.nameMaxLength)
    .nullable()
    .optional(),
});

export const onboardingStep2Schema = z.object({
  age: z
    .number({ error: APP_STRINGS.validation.ageRange })
    .int(APP_STRINGS.validation.ageRange)
    .min(PROFILE_BOUNDS.AGE_MIN, APP_STRINGS.validation.ageRange)
    .max(PROFILE_BOUNDS.AGE_MAX, APP_STRINGS.validation.ageRange),
  sex: z.enum(SEX_OPTIONS),
  heightCm: z
    .number({ error: APP_STRINGS.validation.heightRange })
    .min(PROFILE_BOUNDS.HEIGHT_CM_MIN, APP_STRINGS.validation.heightRange)
    .max(PROFILE_BOUNDS.HEIGHT_CM_MAX, APP_STRINGS.validation.heightRange),
  initialWeightKg: z
    .number({ error: APP_STRINGS.validation.weightRange })
    .min(BODY_BOUNDS.WEIGHT_KG_MIN, APP_STRINGS.validation.weightRange)
    .max(BODY_BOUNDS.WEIGHT_KG_MAX, APP_STRINGS.validation.weightRange)
    .nullable()
    .optional(),
  initialWaistCm: z
    .number({ error: APP_STRINGS.validation.waistRange })
    .min(BODY_BOUNDS.WAIST_CM_MIN, APP_STRINGS.validation.waistRange)
    .max(BODY_BOUNDS.WAIST_CM_MAX, APP_STRINGS.validation.waistRange)
    .nullable()
    .optional(),
});

export const onboardingStep3Schema = z.object({
  goal: z.enum(GOAL_OPTIONS),
});

export const onboardingStep4Schema = z.object({
  calorieTarget: z
    .number({ error: APP_STRINGS.validation.calorieTargetRange })
    .min(PROFILE_BOUNDS.CALORIE_TARGET_MIN, APP_STRINGS.validation.calorieTargetRange)
    .max(PROFILE_BOUNDS.CALORIE_TARGET_MAX, APP_STRINGS.validation.calorieTargetRange),
  proteinTargetG: z
    .number({ error: APP_STRINGS.validation.proteinTargetRange })
    .min(PROFILE_BOUNDS.PROTEIN_TARGET_G_MIN, APP_STRINGS.validation.proteinTargetRange)
    .max(PROFILE_BOUNDS.PROTEIN_TARGET_G_MAX, APP_STRINGS.validation.proteinTargetRange),
});

export const onboardingStep5Schema = z.object({
  stepTarget: z
    .number({ error: APP_STRINGS.validation.stepTargetRange })
    .int(APP_STRINGS.validation.stepTargetRange)
    .min(PROFILE_BOUNDS.STEP_TARGET_MIN, APP_STRINGS.validation.stepTargetRange)
    .max(PROFILE_BOUNDS.STEP_TARGET_MAX, APP_STRINGS.validation.stepTargetRange),
  sleepTargetHours: z
    .number({ error: APP_STRINGS.validation.sleepTargetRange })
    .min(PROFILE_BOUNDS.SLEEP_TARGET_HOURS_MIN, APP_STRINGS.validation.sleepTargetRange)
    .max(PROFILE_BOUNDS.SLEEP_TARGET_HOURS_MAX, APP_STRINGS.validation.sleepTargetRange),
  trainingDaysPerWeek: z
    .number({ error: APP_STRINGS.validation.trainingDaysRange })
    .int(APP_STRINGS.validation.trainingDaysRange)
    .min(PROFILE_BOUNDS.TRAINING_DAYS_MIN, APP_STRINGS.validation.trainingDaysRange)
    .max(PROFILE_BOUNDS.TRAINING_DAYS_MAX, APP_STRINGS.validation.trainingDaysRange),
});

export const profileInputSchema = z.object({
  name: onboardingStep1Schema.shape.name,
  age: onboardingStep2Schema.shape.age,
  sex: onboardingStep2Schema.shape.sex,
  heightCm: onboardingStep2Schema.shape.heightCm,
  goal: onboardingStep3Schema.shape.goal,
  calorieTarget: onboardingStep4Schema.shape.calorieTarget,
  calorieTargetMin: z
    .number()
    .min(PROFILE_BOUNDS.CALORIE_TARGET_MIN, APP_STRINGS.validation.calorieTargetRange)
    .max(PROFILE_BOUNDS.CALORIE_TARGET_MAX, APP_STRINGS.validation.calorieTargetRange)
    .nullable()
    .optional(),
  calorieTargetMax: z
    .number()
    .min(PROFILE_BOUNDS.CALORIE_TARGET_MIN, APP_STRINGS.validation.calorieTargetRange)
    .max(PROFILE_BOUNDS.CALORIE_TARGET_MAX, APP_STRINGS.validation.calorieTargetRange)
    .nullable()
    .optional(),
  proteinTargetG: onboardingStep4Schema.shape.proteinTargetG,
  stepTarget: onboardingStep5Schema.shape.stepTarget,
  sleepTargetHours: onboardingStep5Schema.shape.sleepTargetHours,
  trainingDaysPerWeek: onboardingStep5Schema.shape.trainingDaysPerWeek,
  estimatedMaintenanceKcal: z.number().positive().nullable().optional(),
  observedMaintenanceKcal: z.number().positive().nullable().optional(),
  reviewIntervalDays: z
    .number()
    .int()
    .min(7)
    .max(90)
    .default(PROFILE_BOUNDS.DEFAULT_REVIEW_INTERVAL_DAYS),
});

export type ProfileInput = z.input<typeof profileInputSchema>;
export type ValidatedProfileInput = z.output<typeof profileInputSchema>;

export const ONBOARDING_STEP_SCHEMAS = [
  onboardingStep1Schema,
  onboardingStep2Schema,
  onboardingStep3Schema,
  onboardingStep4Schema,
  onboardingStep5Schema,
] as const;
