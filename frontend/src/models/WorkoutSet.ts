import { Model, Relation } from '@nozbe/watermelondb';
import { associations } from '@nozbe/watermelondb/Model';
import { date, field, immutableRelation, readonly, text } from '@nozbe/watermelondb/decorators';

import type { FormRating } from '../config/constants';
import type { Exercise } from './Exercise';
import { TABLE_NAMES } from './tableNames';
import type { WorkoutSession } from './WorkoutSession';

export class WorkoutSet extends Model {
  static table = TABLE_NAMES.WORKOUT_SETS;

  static associations = associations(
    [TABLE_NAMES.WORKOUT_SESSIONS, { type: 'belongs_to', key: 'session_id' }],
    [TABLE_NAMES.EXERCISES, { type: 'belongs_to', key: 'exercise_id' }]
  );

  @field('session_id') sessionId!: string;
  @field('exercise_id') exerciseId!: string;
  @text('exercise_name') exerciseName!: string;
  @field('set_number') setNumber!: number;
  @field('weight_kg') weightKg!: number;
  @field('reps') reps!: number;
  @field('rir') rir!: number | null;
  @field('form_rating') formRating!: FormRating | null;
  @text('notes') notes!: string | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @immutableRelation(TABLE_NAMES.WORKOUT_SESSIONS, 'session_id')
  session!: Relation<WorkoutSession>;

  @immutableRelation(TABLE_NAMES.EXERCISES, 'exercise_id')
  exercise!: Relation<Exercise>;
}
