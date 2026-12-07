import { tableSchema, type TableSchema } from '@nozbe/watermelondb';

import { TABLE_NAMES } from '../../models/tableNames';

export const SCHEMA_VERSION_V1 = 1;

/**
 * Baseline V1 table definitions for all 15 LeanLog entities.
 * Future schema changes must add incremental toVersion >= 2 migrations.
 */
export const V1_TABLES: TableSchema[] = [
  tableSchema({
    name: TABLE_NAMES.PROFILES,
    columns: [
      { name: 'name', type: 'string', isOptional: true },
      { name: 'age', type: 'number' },
      { name: 'sex', type: 'string' },
      { name: 'height_cm', type: 'number' },
      { name: 'goal', type: 'string' },
      { name: 'calorie_target', type: 'number' },
      { name: 'calorie_target_min', type: 'number', isOptional: true },
      { name: 'calorie_target_max', type: 'number', isOptional: true },
      { name: 'protein_target_g', type: 'number' },
      { name: 'step_target', type: 'number' },
      { name: 'sleep_target_hours', type: 'number' },
      { name: 'training_days_per_week', type: 'number' },
      { name: 'estimated_maintenance_kcal', type: 'number', isOptional: true },
      { name: 'observed_maintenance_kcal', type: 'number', isOptional: true },
      { name: 'review_interval_days', type: 'number' },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.FOODS,
    columns: [
      { name: 'name', type: 'string', isIndexed: true },
      { name: 'brand', type: 'string', isOptional: true },
      { name: 'serving_unit', type: 'string' },
      { name: 'base_quantity', type: 'number' },
      { name: 'calories', type: 'number' },
      { name: 'protein_g', type: 'number' },
      { name: 'carbs_g', type: 'number', isOptional: true },
      { name: 'fat_g', type: 'number', isOptional: true },
      { name: 'fiber_g', type: 'number', isOptional: true },
      { name: 'source', type: 'string' },
      { name: 'is_favorite', type: 'boolean', isIndexed: true },
      { name: 'is_auto_daily', type: 'boolean' },
      { name: 'is_archived', type: 'boolean', isIndexed: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.MEAL_TEMPLATES,
    columns: [
      { name: 'name', type: 'string', isIndexed: true },
      { name: 'default_slot', type: 'string', isOptional: true },
      { name: 'is_archived', type: 'boolean' },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.MEAL_TEMPLATE_ITEMS,
    columns: [
      { name: 'meal_template_id', type: 'string', isIndexed: true },
      { name: 'food_id', type: 'string', isIndexed: true },
      { name: 'quantity', type: 'number' },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.FOOD_LOGS,
    columns: [
      { name: 'date', type: 'string', isIndexed: true },
      { name: 'meal_slot', type: 'string', isIndexed: true },
      { name: 'food_id', type: 'string', isOptional: true, isIndexed: true },
      { name: 'food_name', type: 'string' },
      { name: 'serving_unit', type: 'string' },
      { name: 'quantity', type: 'number' },
      { name: 'calories', type: 'number' },
      { name: 'protein_g', type: 'number' },
      { name: 'carbs_g', type: 'number', isOptional: true },
      { name: 'fat_g', type: 'number', isOptional: true },
      { name: 'fiber_g', type: 'number', isOptional: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.EXERCISES,
    columns: [
      { name: 'name', type: 'string', isIndexed: true },
      { name: 'primary_muscle', type: 'string', isIndexed: true },
      { name: 'secondary_muscle', type: 'string', isOptional: true },
      { name: 'rep_range_low', type: 'number' },
      { name: 'rep_range_high', type: 'number' },
      { name: 'target_sets', type: 'number' },
      { name: 'default_rir', type: 'number' },
      { name: 'load_increment_kg', type: 'number' },
      { name: 'notes', type: 'string', isOptional: true },
      { name: 'is_archived', type: 'boolean' },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.WORKOUT_SESSIONS,
    columns: [
      { name: 'date', type: 'string', isIndexed: true },
      { name: 'session_name', type: 'string' },
      { name: 'template_id', type: 'string', isOptional: true },
      { name: 'is_completed', type: 'boolean', isIndexed: true },
      { name: 'duration_minutes', type: 'number', isOptional: true },
      { name: 'notes', type: 'string', isOptional: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.WORKOUT_SETS,
    columns: [
      { name: 'session_id', type: 'string', isIndexed: true },
      { name: 'exercise_id', type: 'string', isIndexed: true },
      { name: 'exercise_name', type: 'string' },
      { name: 'set_number', type: 'number' },
      { name: 'weight_kg', type: 'number' },
      { name: 'reps', type: 'number' },
      { name: 'rir', type: 'number', isOptional: true },
      { name: 'form_rating', type: 'string', isOptional: true },
      { name: 'notes', type: 'string', isOptional: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.WORKOUT_TEMPLATES,
    columns: [
      { name: 'name', type: 'string', isIndexed: true },
      { name: 'day_of_week', type: 'number', isOptional: true },
      { name: 'is_archived', type: 'boolean' },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.WORKOUT_TEMPLATE_EXERCISES,
    columns: [
      { name: 'workout_template_id', type: 'string', isIndexed: true },
      { name: 'exercise_id', type: 'string', isIndexed: true },
      { name: 'sort_order', type: 'number' },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.BODY_LOGS,
    columns: [
      { name: 'date', type: 'string', isIndexed: true },
      { name: 'weight_kg', type: 'number', isOptional: true },
      { name: 'waist_cm', type: 'number', isOptional: true },
      { name: 'body_fat_pct', type: 'number', isOptional: true },
      { name: 'muscle_mass_pct', type: 'number', isOptional: true },
      { name: 'visceral_fat', type: 'number', isOptional: true },
      { name: 'subcutaneous_fat_pct', type: 'number', isOptional: true },
      { name: 'bmi', type: 'number', isOptional: true },
      { name: 'bmr_kcal', type: 'number', isOptional: true },
      { name: 'body_age', type: 'number', isOptional: true },
      { name: 'notes', type: 'string', isOptional: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.DAILY_LOGS,
    columns: [
      { name: 'date', type: 'string', isIndexed: true },
      { name: 'steps', type: 'number', isOptional: true },
      { name: 'sleep_hours', type: 'number', isOptional: true },
      { name: 'sleep_quality', type: 'number', isOptional: true },
      { name: 'energy_rating', type: 'number', isOptional: true },
      { name: 'hunger_rating', type: 'number', isOptional: true },
      { name: 'stress_rating', type: 'number', isOptional: true },
      { name: 'notes', type: 'string', isOptional: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.PROGRESS_PHOTOS,
    columns: [
      { name: 'date', type: 'string', isIndexed: true },
      { name: 'view', type: 'string' },
      { name: 'file_uri', type: 'string' },
      { name: 'notes', type: 'string', isOptional: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.REVIEWS,
    columns: [
      { name: 'date', type: 'string', isIndexed: true },
      { name: 'window_days', type: 'number' },
      { name: 'outcome', type: 'string' },
      { name: 'summary_text', type: 'string' },
      { name: 'suggestion_text', type: 'string', isOptional: true },
      { name: 'evidence_level', type: 'string' },
      { name: 'data_snapshot_json', type: 'string' },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),

  tableSchema({
    name: TABLE_NAMES.DECISION_LOGS,
    columns: [
      { name: 'date', type: 'string', isIndexed: true },
      { name: 'change_description', type: 'string' },
      { name: 'reason', type: 'string' },
      { name: 'data_snapshot_json', type: 'string' },
      { name: 'review_after_days', type: 'number' },
      { name: 'result_notes', type: 'string', isOptional: true },
      { name: 'review_id', type: 'string', isOptional: true, isIndexed: true },
      { name: 'created_at', type: 'number' },
      { name: 'updated_at', type: 'number' },
    ],
  }),
];
