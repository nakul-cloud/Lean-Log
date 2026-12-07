import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import type { MealSlot, ServingUnit } from '../config/constants';
import { TABLE_NAMES } from './tableNames';

export class FoodLog extends Model {
  static table = TABLE_NAMES.FOOD_LOGS;

  @field('date') date!: string;
  @field('meal_slot') mealSlot!: MealSlot;
  @field('food_id') foodId!: string | null;
  @text('food_name') foodName!: string;
  @field('serving_unit') servingUnit!: ServingUnit | string;
  @field('quantity') quantity!: number;
  @field('calories') calories!: number;
  @field('protein_g') proteinG!: number;
  @field('carbs_g') carbsG!: number | null;
  @field('fat_g') fatG!: number | null;
  @field('fiber_g') fiberG!: number | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
