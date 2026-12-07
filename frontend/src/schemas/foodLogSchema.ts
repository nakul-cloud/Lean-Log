import { z } from 'zod';

import { FOOD_BOUNDS, MEAL_SLOTS } from '../config/constants';
import { APP_STRINGS } from '../config/strings';

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const foodLogSchema = z.object({
  date: z.string().regex(DATE_REGEX, APP_STRINGS.validation.invalidDate),
  mealSlot: z.enum(MEAL_SLOTS),
  foodId: z.string().nullable().optional(),
  foodName: z
    .string({ error: APP_STRINGS.validation.foodNameRange })
    .trim()
    .min(FOOD_BOUNDS.NAME_MIN_LEN, APP_STRINGS.validation.foodNameRange)
    .max(FOOD_BOUNDS.NAME_MAX_LEN, APP_STRINGS.validation.foodNameRange),
  servingUnit: z.string().trim().min(1, APP_STRINGS.validation.requiredField).max(30),
  quantity: z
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
  carbsG: z
    .number()
    .min(0, APP_STRINGS.validation.foodCarbsRange)
    .max(FOOD_BOUNDS.CARBS_G_MAX, APP_STRINGS.validation.foodCarbsRange)
    .nullable()
    .optional(),
  fatG: z
    .number()
    .min(0, APP_STRINGS.validation.foodFatRange)
    .max(FOOD_BOUNDS.FAT_G_MAX, APP_STRINGS.validation.foodFatRange)
    .nullable()
    .optional(),
  fiberG: z
    .number()
    .min(0, APP_STRINGS.validation.foodFiberRange)
    .max(FOOD_BOUNDS.FIBER_G_MAX, APP_STRINGS.validation.foodFiberRange)
    .nullable()
    .optional(),
});

export const updateFoodLogQuantitySchema = z.object({
  logId: z.string().min(1),
  quantity: z
    .number({ error: APP_STRINGS.validation.positiveNumber })
    .min(FOOD_BOUNDS.QUANTITY_MIN, APP_STRINGS.validation.positiveNumber)
    .max(FOOD_BOUNDS.QUANTITY_MAX, APP_STRINGS.validation.positiveNumber),
});

export type FoodLogInput = z.input<typeof foodLogSchema>;
export type ValidatedFoodLogInput = z.output<typeof foodLogSchema>;
