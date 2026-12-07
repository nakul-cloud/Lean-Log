import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import { TABLE_NAMES } from './tableNames';

export class DecisionLog extends Model {
  static table = TABLE_NAMES.DECISION_LOGS;

  @field('date') date!: string;
  @text('change_description') changeDescription!: string;
  @text('reason') reason!: string;
  @field('data_snapshot_json') dataSnapshotJson!: string;
  @field('review_after_days') reviewAfterDays!: number;
  @text('result_notes') resultNotes!: string | null;
  @field('review_id') reviewId!: string | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
