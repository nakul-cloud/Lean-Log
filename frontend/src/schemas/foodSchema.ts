import { z } from 'zod';

import { FOOD_BOUNDS, FOOD_SOURCES } from '../config/constants';
import { APP_STRINGS } from '../config/strings';

const optionalNonNegativeMacro = (max: number, message: string) =>
  z
    .number({ error: message })
    .min(0, message)
    .max(max, message)
    .nullable()
    .optional();

export const foodSchema = z.object({
  id: z.string().optional(),
  name: z
    .string({ error: APP_STRINGS.validation.foodNameRange })
    .trim()
    .min(FOOD_BOUNDS.NAME_MIN_LEN, APP_STRINGS.validation.foodNameRange)
    .max(FOOD_BOUNDS.NAME_MAX_LEN, APP_STRINGS.validation.foodNameRange),
  brand: z
    .string()
    .trim()
    .max(FOOD_BOUNDS.BRAND_MAX_LEN)
    .nullable()
    .optional(),
  servingUnit: z
    .string({ error: APP_STRINGS.validation.requiredField })
    .trim()
    .min(1, APP_STRINGS.validation.requiredField)
    .max(30),
  baseQuantity: z
    .number({ error: APP_STRINGS.validation.positiveNumber })
    .min(FOOD_BOUNDS.QUANTITY_MIN, APP_STRINGS.validation.positiveNumber)
    .max(FOOD_BOUNDS.QUANTITY_MAX, APP_STRINGS.validation.positiveNumber),
  calories: z
    .number({ error: APP_STRINGS.validation.foodCaloriesRange })
    .min(FOOD_BOUNDS.CALORIES_MIN, APP_STRINGS.validation.foodCaloriesRange)
    .max(FOOD_BOUNDS.CALORIES_MAX, APP_STRINGS.validation.foodCaloriesRange),
  proteinG: z
    .number({ error: APP_STRINGS.validation.foodProteinRange })
    .min(FOOD_BOUNDS.PROTEIN_G_MIN, APP_STRINGS.validation.foodProteinRange)
    .max(FOOD_BOUNDS.PROTEIN_G_MAX, APP_STRINGS.validation.foodProteinRange),
  carbsG: optionalNonNegativeMacro(FOOD_BOUNDS.CARBS_G_MAX, APP_STRINGS.validation.foodCarbsRange),
  fatG: optionalNonNegativeMacro(FOOD_BOUNDS.FAT_G_MAX, APP_STRINGS.validation.foodFatRange),
  fiberG: optionalNonNegativeMacro(FOOD_BOUNDS.FIBER_G_MAX, APP_STRINGS.validation.foodFiberRange),
  source: z.enum(FOOD_SOURCES).default('manual_estimate'),
  isFavorite: z.boolean().default(false),
  isAutoDaily: z.boolean().default(false),
});

export type FoodInput = z.input<typeof foodSchema>;
export type ValidatedFoodInput = z.output<typeof foodSchema>;
