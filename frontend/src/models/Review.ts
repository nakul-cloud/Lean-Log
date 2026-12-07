import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import type { EvidenceLevel, ReviewOutcome } from '../config/constants';
import { TABLE_NAMES } from './tableNames';

export class Review extends Model {
  static table = TABLE_NAMES.REVIEWS;

  @field('date') date!: string;
  @field('window_days') windowDays!: number;
  @field('outcome') outcome!: ReviewOutcome;
  @text('summary_text') summaryText!: string;
  @text('suggestion_text') suggestionText!: string | null;
  @field('evidence_level') evidenceLevel!: EvidenceLevel;
  @field('data_snapshot_json') dataSnapshotJson!: string;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
