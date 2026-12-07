import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import { TABLE_NAMES } from './tableNames';

export class BodyLog extends Model {
  static table = TABLE_NAMES.BODY_LOGS;

  @field('date') date!: string;
  @field('weight_kg') weightKg!: number | null;
  @field('waist_cm') waistCm!: number | null;
  @field('body_fat_pct') bodyFatPct!: number | null;
  @field('muscle_mass_pct') muscleMassPct!: number | null;
  @field('visceral_fat') visceralFat!: number | null;
  @field('subcutaneous_fat_pct') subcutaneousFatPct!: number | null;
  @field('bmi') bmi!: number | null;
  @field('bmr_kcal') bmrKcal!: number | null;
  @field('body_age') bodyAge!: number | null;
  @text('notes') notes!: string | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
