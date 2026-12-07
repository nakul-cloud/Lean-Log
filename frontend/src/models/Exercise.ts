import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import type { MuscleGroup } from '../config/constants';
import { TABLE_NAMES } from './tableNames';

export class Exercise extends Model {
  static table = TABLE_NAMES.EXERCISES;

  @text('name') name!: string;
  @field('primary_muscle') primaryMuscle!: MuscleGroup;
  @field('secondary_muscle') secondaryMuscle!: MuscleGroup | null;
  @field('rep_range_low') repRangeLow!: number;
  @field('rep_range_high') repRangeHigh!: number;
  @field('target_sets') targetSets!: number;
  @field('default_rir') defaultRir!: number;
  @field('load_increment_kg') loadIncrementKg!: number;
  @text('notes') notes!: string | null;
  @field('is_archived') isArchived!: boolean;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
