import { Model, Relation } from '@nozbe/watermelondb';
import { associations } from '@nozbe/watermelondb/Model';
import { date, field, immutableRelation, readonly } from '@nozbe/watermelondb/decorators';

import type { Food } from './Food';
import type { MealTemplate } from './MealTemplate';
import { TABLE_NAMES } from './tableNames';

export class MealTemplateItem extends Model {
  static table = TABLE_NAMES.MEAL_TEMPLATE_ITEMS;

  static associations = associations(
    [TABLE_NAMES.MEAL_TEMPLATES, { type: 'belongs_to', key: 'meal_template_id' }],
    [TABLE_NAMES.FOODS, { type: 'belongs_to', key: 'food_id' }]
  );

  @field('meal_template_id') mealTemplateId!: string;
  @field('food_id') foodId!: string;
  @field('quantity') quantity!: number;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @immutableRelation(TABLE_NAMES.MEAL_TEMPLATES, 'meal_template_id')
  mealTemplate!: Relation<MealTemplate>;

  @immutableRelation(TABLE_NAMES.FOODS, 'food_id')
  food!: Relation<Food>;
}
