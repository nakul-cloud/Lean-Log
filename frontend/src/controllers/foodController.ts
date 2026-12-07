import type { Database } from '@nozbe/watermelondb';

import type { MealSlot } from '../config/constants';
import { calculateScaledMacros, type DailyMacroTotals } from '../logic/nutrition';
import { getDatabase } from '../providers/DatabaseProvider';
import {
  foodLogSchema,
  updateFoodLogQuantitySchema,
  type FoodLogInput,
} from '../schemas/foodLogSchema';
import { foodSchema, type FoodInput } from '../schemas/foodSchema';
import { mealTemplateSchema, type MealTemplateInput } from '../schemas/mealTemplateSchema';
import {
  nutritionService,
  type FoodDTO,
  type FoodLogDTO,
  type MealTemplateDTO,
} from '../services/nutritionService';
import { useAppStore } from '../store/useAppStore';
import { getTodayDateString, shiftDateString } from '../utils/dateUtils';
import { executeSafe, type ServiceResponse } from '../utils/responseUtils';
import { parseWithSchema } from '../utils/validationUtils';

export interface DayFoodState {
  readonly date: string;
  readonly totals: DailyMacroTotals;
  readonly entries: FoodLogDTO[];
}

async function syncTodaySummaryIfNeeded(date: string, db: Database): Promise<void> {
  const today = getTodayDateString();
  if (date !== today) return;
  const summary = await nutritionService.getDailySummaryForDate(today, db);
  useAppStore.getState().setTodaySummary({
    date: summary.date,
    totals: summary.totals,
    entryCount: summary.entries.length,
  });
}

export const foodController = {
  async loadDayFoodState(
    date: string = getTodayDateString(),
    db: Database = getDatabase()
  ): Promise<ServiceResponse<DayFoodState>> {
    return executeSafe<DayFoodState>('foodController.loadDayFoodState', async () => {
      const summary = await nutritionService.getDailySummaryForDate(date, db);
      if (date === getTodayDateString()) {
        useAppStore.getState().setTodaySummary({
          date: summary.date,
          totals: summary.totals,
          entryCount: summary.entries.length,
        });
      }
      return summary;
    });
  },

  async listSavedFoods(
    search?: string,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodDTO[]>> {
    return executeSafe<FoodDTO[]>('foodController.listSavedFoods', async () => {
      return nutritionService.listFoods({ search }, db);
    });
  },

  async saveFood(
    input: FoodInput,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodDTO>> {
    return executeSafe<FoodDTO>('foodController.saveFood', async () => {
      const validated = parseWithSchema(foodSchema, input);
      return nutritionService.saveFood(validated, db);
    });
  },

  async toggleFavorite(
    foodId: string,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodDTO>> {
    return executeSafe<FoodDTO>('foodController.toggleFavorite', async () => {
      return nutritionService.toggleFoodFavorite(foodId, db);
    });
  },

  async deleteFood(foodId: string, db: Database = getDatabase()): Promise<ServiceResponse<void>> {
    return executeSafe<void>('foodController.deleteFood', async () => {
      await nutritionService.archiveFood(foodId, db);
    });
  },

  async listMealTemplates(db: Database = getDatabase()): Promise<ServiceResponse<MealTemplateDTO[]>> {
    return executeSafe<MealTemplateDTO[]>('foodController.listMealTemplates', async () => {
      return nutritionService.listMealTemplates(db);
    });
  },

  async saveMealTemplate(
    input: MealTemplateInput,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<MealTemplateDTO>> {
    return executeSafe<MealTemplateDTO>('foodController.saveMealTemplate', async () => {
      const validated = parseWithSchema(mealTemplateSchema, input);
      return nutritionService.saveMealTemplate(validated, db);
    });
  },

  async deleteMealTemplate(
    templateId: string,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<void>> {
    return executeSafe<void>('foodController.deleteMealTemplate', async () => {
      await nutritionService.archiveMealTemplate(templateId, db);
    });
  },

  async addSavedFoodToLog(
    params: {
      readonly date: string;
      readonly mealSlot: MealSlot;
      readonly foodId: string;
      readonly quantity: number;
    },
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodLogDTO>> {
    return executeSafe<FoodLogDTO>('foodController.addSavedFoodToLog', async () => {
      const food = await nutritionService.getFoodById(params.foodId, db);
      const scaled = calculateScaledMacros(food, params.quantity);

      const validated = parseWithSchema(foodLogSchema, {
        date: params.date,
        mealSlot: params.mealSlot,
        foodId: food.id,
        foodName: food.name,
        servingUnit: food.servingUnit,
        quantity: params.quantity,
        calories: scaled.calories,
        proteinG: scaled.proteinG,
        carbsG: scaled.carbsG,
        fatG: scaled.fatG,
        fiberG: scaled.fiberG,
      });

      const created = await nutritionService.createFoodLog(validated, db);
      await syncTodaySummaryIfNeeded(params.date, db);
      return created;
    });
  },

  async addCustomFoodToLog(
    input: FoodLogInput,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodLogDTO>> {
    return executeSafe<FoodLogDTO>('foodController.addCustomFoodToLog', async () => {
      const validated = parseWithSchema(foodLogSchema, input);
      const created = await nutritionService.createFoodLog(validated, db);
      await syncTodaySummaryIfNeeded(validated.date, db);
      return created;
    });
  },

  async updateLogQuantity(
    params: { readonly logId: string; readonly date: string; readonly quantity: number },
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodLogDTO>> {
    return executeSafe<FoodLogDTO>('foodController.updateLogQuantity', async () => {
      const validated = parseWithSchema(updateFoodLogQuantitySchema, {
        logId: params.logId,
        quantity: params.quantity,
      });
      const updated = await nutritionService.updateFoodLogQuantity(
        validated.logId,
        validated.quantity,
        db
      );
      await syncTodaySummaryIfNeeded(params.date, db);
      return updated;
    });
  },

  async deleteFoodLog(
    params: { readonly logId: string; readonly date: string },
    db: Database = getDatabase()
  ): Promise<ServiceResponse<void>> {
    return executeSafe<void>('foodController.deleteFoodLog', async () => {
      await nutritionService.deleteFoodLog(params.logId, db);
      await syncTodaySummaryIfNeeded(params.date, db);
    });
  },

  async getYesterdayRepeatPreview(
    targetDate: string,
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodLogDTO[]>> {
    return executeSafe<FoodLogDTO[]>('foodController.getYesterdayRepeatPreview', async () => {
      const yesterday = shiftDateString(targetDate, -1);
      return nutritionService.getFoodLogsForDate(yesterday, db);
    });
  },

  async confirmRepeatYesterday(
    targetDate: string,
    entriesToCopy?: readonly FoodLogDTO[],
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodLogDTO[]>> {
    return executeSafe<FoodLogDTO[]>('foodController.confirmRepeatYesterday', async () => {
      const yesterday = shiftDateString(targetDate, -1);
      const sourceEntries =
        entriesToCopy ?? (await nutritionService.getFoodLogsForDate(yesterday, db));

      const payloads = sourceEntries.map((entry) =>
        parseWithSchema(foodLogSchema, {
          date: targetDate,
          mealSlot: entry.mealSlot,
          foodId: entry.foodId,
          foodName: entry.foodName,
          servingUnit: entry.servingUnit,
          quantity: entry.quantity,
          calories: entry.calories,
          proteinG: entry.proteinG,
          carbsG: entry.carbsG,
          fatG: entry.fatG,
          fiberG: entry.fiberG,
        })
      );

      const created = await nutritionService.logFoodBatch(payloads, db);
      await syncTodaySummaryIfNeeded(targetDate, db);
      return created;
    });
  },

  async logMealTemplateToSlot(
    params: {
      readonly templateId: string;
      readonly date: string;
      readonly mealSlot: MealSlot;
    },
    db: Database = getDatabase()
  ): Promise<ServiceResponse<FoodLogDTO[]>> {
    return executeSafe<FoodLogDTO[]>('foodController.logMealTemplateToSlot', async () => {
      const templates = await nutritionService.listMealTemplates(db);
      const template = templates.find((t) => t.id === params.templateId);
      if (!template || template.items.length === 0) {
        return [];
      }

      const payloads = template.items.map((item) =>
        parseWithSchema(foodLogSchema, {
          date: params.date,
          mealSlot: params.mealSlot,
          foodId: item.foodId,
          foodName: item.foodName,
          servingUnit: item.servingUnit,
          quantity: item.quantity,
          calories: item.calories,
          proteinG: item.proteinG,
          carbsG: item.carbsG,
          fatG: item.fatG,
          fiberG: item.fiberG,
        })
      );

      const created = await nutritionService.logFoodBatch(payloads, db);
      await syncTodaySummaryIfNeeded(params.date, db);
      return created;
    });
  },
};
