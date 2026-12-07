import { Model, Query } from '@nozbe/watermelondb';
import { associations } from '@nozbe/watermelondb/Model';
import { children, date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import { TABLE_NAMES } from './tableNames';
import type { WorkoutSet } from './WorkoutSet';

export class WorkoutSession extends Model {
  static table = TABLE_NAMES.WORKOUT_SESSIONS;

  static associations = associations([
    TABLE_NAMES.WORKOUT_SETS,
    { type: 'has_many', foreignKey: 'session_id' },
  ]);

  @field('date') date!: string;
  @text('session_name') sessionName!: string;
  @field('template_id') templateId!: string | null;
  @field('is_completed') isCompleted!: boolean;
  @field('duration_minutes') durationMinutes!: number | null;
  @text('notes') notes!: string | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children(TABLE_NAMES.WORKOUT_SETS) sets!: Query<WorkoutSet>;
}
