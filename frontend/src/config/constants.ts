/**
 * Central domain constants, physiological validation bounds, and decision thresholds.
 * Derived directly from LeanLog product specification — no magic numbers elsewhere in code.
 */

export const STORAGE_KEYS = {
  ONBOARDING_COMPLETE: 'leanlog.onboarding_complete',
  ACTIVE_TAB: 'leanlog.active_tab',
  DISMISSED_OTA_ID: 'leanlog.dismissed_ota_id',
} as const;

export const PROFILE_BOUNDS = {
  AGE_MIN: 10,
  AGE_MAX: 120,
  HEIGHT_CM_MIN: 100,
  HEIGHT_CM_MAX: 250,
  CALORIE_TARGET_MIN: 500,
  CALORIE_TARGET_MAX: 10000,
  PROTEIN_TARGET_G_MIN: 10,
  PROTEIN_TARGET_G_MAX: 500,
  STEP_TARGET_MIN: 500,
  STEP_TARGET_MAX: 50000,
  SLEEP_TARGET_HOURS_MIN: 3,
  SLEEP_TARGET_HOURS_MAX: 14,
  TRAINING_DAYS_MIN: 1,
  TRAINING_DAYS_MAX: 7,
  DEFAULT_STEP_TARGET: 8000,
  DEFAULT_SLEEP_TARGET_HOURS: 8,
  DEFAULT_REVIEW_INTERVAL_DAYS: 14,
} as const;

export const FOOD_BOUNDS = {
  NAME_MIN_LEN: 1,
  NAME_MAX_LEN: 80,
  BRAND_MAX_LEN: 60,
  CALORIES_MIN: 0,
  CALORIES_MAX: 10000,
  PROTEIN_G_MIN: 0,
  PROTEIN_G_MAX: 500,
  CARBS_G_MIN: 0,
  CARBS_G_MAX: 1000,
  FAT_G_MIN: 0,
  FAT_G_MAX: 500,
  FIBER_G_MIN: 0,
  FIBER_G_MAX: 200,
  QUANTITY_MIN: 0.01,
  QUANTITY_MAX: 10000,
  PROTEIN_EFFICIENCY_BASE_KCAL: 100,
  TOP_PROTEIN_OPTIONS_LIMIT: 5,
} as const;

export const BODY_BOUNDS = {
  WEIGHT_KG_MIN: 20,
  WEIGHT_KG_MAX: 500,
  WAIST_CM_MIN: 30,
  WAIST_CM_MAX: 250,
  PERCENTAGE_MIN: 0,
  PERCENTAGE_MAX: 100,
  VISCERAL_FAT_MIN: 0,
  VISCERAL_FAT_MAX: 60,
  BMR_MIN: 400,
  BMR_MAX: 6000,
  BODY_AGE_MIN: 10,
  BODY_AGE_MAX: 120,
  STEPS_MIN: 0,
  STEPS_MAX: 150000,
  SLEEP_HOURS_MIN: 0,
  SLEEP_HOURS_MAX: 24,
  RATING_MIN: 1,
  RATING_MAX: 5,
} as const;

export const TRAINING_BOUNDS = {
  WEIGHT_KG_MIN: 0,
  WEIGHT_KG_MAX: 1000,
  REPS_MIN: 1,
  REPS_MAX: 500,
  RIR_MIN: 0,
  RIR_MAX: 10,
  TARGET_SETS_MIN: 1,
  TARGET_SETS_MAX: 20,
  LOAD_INCREMENT_MIN: 0.25,
  LOAD_INCREMENT_MAX: 50,
  DEFAULT_LOAD_INCREMENT_KG: 2.5,
  PROGRESSION_RIR_THRESHOLD: 2,
  HARD_SET_MAX_RIR: 3,
  WEEKLY_VOLUME_PRACTICAL_MIN_SETS: 8,
  WEEKLY_VOLUME_PRACTICAL_MAX_SETS: 16,
  RECENT_SESSIONS_LIMIT: 7,
} as const;

export const TREND_AND_REVIEW_THRESHOLDS = {
  MOVING_AVG_WINDOW_DAYS: 7,
  MIN_POINTS_FOR_MOVING_AVG: 2,
  REVIEW_WINDOW_DAYS: 14,
  MIN_BODY_LOGS_FOR_GOOD_QUALITY: 4,
  MIN_BODY_LOGS_FOR_INSUFFICIENT_QUALITY: 2,
  MIN_FOOD_LOG_COVERAGE_RATIO: 0.7,
  CALORIE_ADHERENCE_TOLERANCE_RATIO: 0.1,
  PROTEIN_ADHERENCE_MIN_RATIO: 0.9,
  GOOD_CALORIE_ADHERENCE_PCT: 80,
  PLATEAU_CALORIE_ADHERENCE_PCT: 85,
  GOOD_PROTEIN_ADHERENCE_PCT: 70,
  HEALTHY_LOSS_MIN_PCT_PER_WEEK: 0.1,
  HEALTHY_LOSS_MAX_PCT_PER_WEEK: 0.75,
  FLAT_WEIGHT_DELTA_KG: 0.15,
  FLAT_WAIST_DELTA_CM: 0.3,
  LOW_SLEEP_HOURS_THRESHOLD: 6.5,
  LOW_ENERGY_RATING_THRESHOLD: 2,
  MODEST_CALORIE_STEP_KCAL: 125,
  MODEST_DAILY_STEPS_BUMP: 1500,
  SIGNIFICANT_PROTEIN_GAP_G: 30,
  SIGNIFICANT_STEPS_GAP: 2000,
  ADHERENCE_WINDOW_DAYS: 7,
} as const;

export const SEX_OPTIONS = ['male', 'female', 'other'] as const;
export type SexOption = (typeof SEX_OPTIONS)[number];

export const GOAL_OPTIONS = [
  'fat_loss_recomp',
  'lean_cut',
  'recomposition',
  'maintenance',
] as const;
export type GoalOption = (typeof GOAL_OPTIONS)[number];

export const MEAL_SLOTS = ['breakfast', 'lunch', 'snack', 'dinner'] as const;
export type MealSlot = (typeof MEAL_SLOTS)[number];

export const FOOD_SOURCES = [
  'package_label',
  'personal_recipe',
  'verified_reference',
  'manual_estimate',
] as const;
export type FoodSource = (typeof FOOD_SOURCES)[number];

export const SERVING_UNITS = [
  'g',
  'ml',
  'serving',
  'piece',
  'cup',
  'tsp',
  'tbsp',
  'scoop',
] as const;
export type ServingUnit = (typeof SERVING_UNITS)[number];

export const MUSCLE_GROUPS = [
  'chest',
  'back',
  'quads',
  'hamstrings',
  'glutes',
  'shoulders',
  'biceps',
  'triceps',
  'calves',
  'core',
] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

export const RIR_CHOICES = [0, 1, 2, 3, 4] as const;

export const FORM_RATINGS = ['good', 'acceptable', 'poor'] as const;
export type FormRating = (typeof FORM_RATINGS)[number];

export const PHOTO_VIEWS = ['front', 'side', 'back'] as const;
export type PhotoView = (typeof PHOTO_VIEWS)[number];

export const REVIEW_OUTCOMES = [
  'KEEP_PLAN',
  'RECOMPOSITION',
  'POSSIBLE_PLATEAU',
  'RECOVERY_REVIEW',
  'REVIEW_ADHERENCE',
  'INSUFFICIENT_DATA',
] as const;
export type ReviewOutcome = (typeof REVIEW_OUTCOMES)[number];

export const EVIDENCE_LEVELS = {
  STRONG: 'strong',
  PRACTICAL_MEASUREMENT: 'practical_measurement',
  PRACTICAL_HEURISTIC: 'practical_heuristic',
  ESTIMATED: 'estimated',
  NON_ACTIONABLE: 'non_actionable',
} as const;
export type EvidenceLevel = (typeof EVIDENCE_LEVELS)[keyof typeof EVIDENCE_LEVELS];
