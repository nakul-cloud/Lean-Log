import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import type { FoodSource, ServingUnit } from '../config/constants';
import { TABLE_NAMES } from './tableNames';

export class Food extends Model {
  static table = TABLE_NAMES.FOODS;

  @text('name') name!: string;
  @text('brand') brand!: string | null;
  @field('serving_unit') servingUnit!: ServingUnit | string;
  @field('base_quantity') baseQuantity!: number;
  @field('calories') calories!: number;
  @field('protein_g') proteinG!: number;
  @field('carbs_g') carbsG!: number | null;
  @field('fat_g') fatG!: number | null;
  @field('fiber_g') fiberG!: number | null;
  @field('source') source!: FoodSource;
  @field('is_favorite') isFavorite!: boolean;
  @field('is_auto_daily') isAutoDaily!: boolean;
  @field('is_archived') isArchived!: boolean;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
