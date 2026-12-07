import { Model, Query } from '@nozbe/watermelondb';
import { associations } from '@nozbe/watermelondb/Model';
import { children, date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import { TABLE_NAMES } from './tableNames';
import type { WorkoutTemplateExercise } from './WorkoutTemplateExercise';

export class WorkoutTemplate extends Model {
  static table = TABLE_NAMES.WORKOUT_TEMPLATES;

  static associations = associations([
    TABLE_NAMES.WORKOUT_TEMPLATE_EXERCISES,
    { type: 'has_many', foreignKey: 'workout_template_id' },
  ]);

  @text('name') name!: string;
  @field('day_of_week') dayOfWeek!: number | null;
  @field('is_archived') isArchived!: boolean;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children(TABLE_NAMES.WORKOUT_TEMPLATE_EXERCISES)
  templateExercises!: Query<WorkoutTemplateExercise>;
}
