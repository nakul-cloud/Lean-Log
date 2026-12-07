/**
 * Canonical WatermelonDB table names used across schemas, models, migrations, and queries.
 */
export const TABLE_NAMES = {
  PROFILES: 'profiles',
  FOODS: 'foods',
  MEAL_TEMPLATES: 'meal_templates',
  MEAL_TEMPLATE_ITEMS: 'meal_template_items',
  FOOD_LOGS: 'food_logs',
  EXERCISES: 'exercises',
  WORKOUT_SESSIONS: 'workout_sessions',
  WORKOUT_SETS: 'workout_sets',
  WORKOUT_TEMPLATES: 'workout_templates',
  WORKOUT_TEMPLATE_EXERCISES: 'workout_template_exercises',
  BODY_LOGS: 'body_logs',
  DAILY_LOGS: 'daily_logs',
  PROGRESS_PHOTOS: 'progress_photos',
  REVIEWS: 'reviews',
  DECISION_LOGS: 'decision_logs',
} as const;

export type TableNameKey = keyof typeof TABLE_NAMES;
export type AppTableName = (typeof TABLE_NAMES)[TableNameKey];
