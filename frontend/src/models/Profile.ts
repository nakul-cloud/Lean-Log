import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import type { GoalOption, SexOption } from '../config/constants';
import { TABLE_NAMES } from './tableNames';

export class Profile extends Model {
  static table = TABLE_NAMES.PROFILES;

  @text('name') name!: string | null;
  @field('age') age!: number;
  @field('sex') sex!: SexOption;
  @field('height_cm') heightCm!: number;
  @field('goal') goal!: GoalOption;
  @field('calorie_target') calorieTarget!: number;
  @field('calorie_target_min') calorieTargetMin!: number | null;
  @field('calorie_target_max') calorieTargetMax!: number | null;
  @field('protein_target_g') proteinTargetG!: number;
  @field('step_target') stepTarget!: number;
  @field('sleep_target_hours') sleepTargetHours!: number;
  @field('training_days_per_week') trainingDaysPerWeek!: number;
  @field('estimated_maintenance_kcal') estimatedMaintenanceKcal!: number | null;
  @field('observed_maintenance_kcal') observedMaintenanceKcal!: number | null;
  @field('review_interval_days') reviewIntervalDays!: number;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
