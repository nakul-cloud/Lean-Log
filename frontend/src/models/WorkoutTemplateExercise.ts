import { Model, Relation } from '@nozbe/watermelondb';
import { associations } from '@nozbe/watermelondb/Model';
import { date, field, immutableRelation, readonly } from '@nozbe/watermelondb/decorators';

import type { Exercise } from './Exercise';
import { TABLE_NAMES } from './tableNames';
import type { WorkoutTemplate } from './WorkoutTemplate';

export class WorkoutTemplateExercise extends Model {
  static table = TABLE_NAMES.WORKOUT_TEMPLATE_EXERCISES;

  static associations = associations(
    [TABLE_NAMES.WORKOUT_TEMPLATES, { type: 'belongs_to', key: 'workout_template_id' }],
    [TABLE_NAMES.EXERCISES, { type: 'belongs_to', key: 'exercise_id' }]
  );

  @field('workout_template_id') workoutTemplateId!: string;
  @field('exercise_id') exerciseId!: string;
  @field('sort_order') sortOrder!: number;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @immutableRelation(TABLE_NAMES.WORKOUT_TEMPLATES, 'workout_template_id')
  workoutTemplate!: Relation<WorkoutTemplate>;

  @immutableRelation(TABLE_NAMES.EXERCISES, 'exercise_id')
  exercise!: Relation<Exercise>;
}
