import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import { TABLE_NAMES } from './tableNames';

export class DailyLog extends Model {
  static table = TABLE_NAMES.DAILY_LOGS;

  @field('date') date!: string;
  @field('steps') steps!: number | null;
  @field('sleep_hours') sleepHours!: number | null;
  @field('sleep_quality') sleepQuality!: number | null;
  @field('energy_rating') energyRating!: number | null;
  @field('hunger_rating') hungerRating!: number | null;
  @field('stress_rating') stressRating!: number | null;
  @text('notes') notes!: string | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
