import { Model, Query } from '@nozbe/watermelondb';
import { associations } from '@nozbe/watermelondb/Model';
import { children, date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import type { MealSlot } from '../config/constants';
import type { MealTemplateItem } from './MealTemplateItem';
import { TABLE_NAMES } from './tableNames';

export class MealTemplate extends Model {
  static table = TABLE_NAMES.MEAL_TEMPLATES;

  static associations = associations([
    TABLE_NAMES.MEAL_TEMPLATE_ITEMS,
    { type: 'has_many', foreignKey: 'meal_template_id' },
  ]);

  @text('name') name!: string;
  @field('default_slot') defaultSlot!: MealSlot | null;
  @field('is_archived') isArchived!: boolean;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children(TABLE_NAMES.MEAL_TEMPLATE_ITEMS) items!: Query<MealTemplateItem>;
}
