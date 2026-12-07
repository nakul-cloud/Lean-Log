import { z } from 'zod';

import { FOOD_BOUNDS, MEAL_SLOTS } from '../config/constants';
import { APP_STRINGS } from '../config/strings';

export const mealTemplateItemInputSchema = z.object({
  foodId: z.string().min(1, APP_STRINGS.validation.requiredField),
  quantity: z
    .number({ error: APP_STRINGS.validation.positiveNumber })
    .min(FOOD_BOUNDS.QUANTITY_MIN, APP_STRINGS.validation.positiveNumber)
    .max(FOOD_BOUNDS.QUANTITY_MAX, APP_STRINGS.validation.positiveNumber),
});

export const mealTemplateSchema = z.object({
  id: z.string().optional(),
  name: z
    .string({ error: APP_STRINGS.validation.foodNameRange })
    .trim()
    .min(FOOD_BOUNDS.NAME_MIN_LEN, APP_STRINGS.validation.foodNameRange)
    .max(FOOD_BOUNDS.NAME_MAX_LEN, APP_STRINGS.validation.foodNameRange),
  defaultSlot: z.enum(MEAL_SLOTS).nullable().optional(),
  items: z
    .array(mealTemplateItemInputSchema)
    .min(1, APP_STRINGS.validation.mealItemsRequired),
});

export type MealTemplateInput = z.input<typeof mealTemplateSchema>;
export type ValidatedMealTemplateInput = z.output<typeof mealTemplateSchema>;
