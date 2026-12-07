import { Q, type Database } from '@nozbe/watermelondb';

import {
  FOOD_BOUNDS,
  TREND_AND_REVIEW_THRESHOLDS,
  type FoodSource,
  type MealSlot,
} from '../config/constants';
import { DatabaseError, NotFoundError } from '../exceptions/customExceptions';
import {
  calculateAdherence,
  calculateDailyTotals,
  calculateProteinEfficiency,
  calculateScaledMacros,
  isCalorieDayOnTarget,
  isProteinDayOnTarget,
  rankFoodsByProteinEfficiency,
  type DailyMacroTotals,
} from '../logic/nutrition';
import { Food, FoodLog, MealTemplate, MealTemplateItem, TABLE_NAMES } from '../models';
import { getDatabase } from '../providers/DatabaseProvider';
import type { ValidatedFoodLogInput } from '../schemas/foodLogSchema';
import type { ValidatedFoodInput } from '../schemas/foodSchema';
import type { ValidatedMealTemplateInput } from '../schemas/mealTemplateSchema';
import { getTodayDateString, shiftDateString } from '../utils/dateUtils';

export interface FoodDTO {
  readonly id: string;
  readonly name: string;
  readonly brand: string | null;
  readonly servingUnit: string;
  readonly baseQuantity: number;
  readonly calories: number;
  readonly proteinG: number;
  readonly carbsG: number | null;
  readonly fatG: number | null;
  readonly fiberG: number | null;
  readonly source: FoodSource;
  readonly isFavorite: boolean;
  readonly isAutoDaily: boolean;
  readonly isArchived: boolean;
  readonly proteinPer100Kcal: number;
}

export interface FoodLogDTO {
  readonly id: string;
  readonly date: string;
  readonly mealSlot: MealSlot;
  readonly foodId: string | null;
  readonly foodName: string;
  readonly servingUnit: string;
  readonly quantity: number;
  readonly calories: number;
  readonly proteinG: number;
  readonly carbsG: number | null;
  readonly fatG: number | null;
  readonly fiberG: number | null;
  readonly createdAtMs: number;
}

export interface MealTemplateItemDTO {
  readonly id: string;
  readonly foodId: string;
  readonly foodName: string;
  readonly servingUnit: string;
  readonly quantity: number;
  readonly calories: number;
  readonly proteinG: number;
  readonly carbsG: number | null;
  readonly fatG: number | null;
  readonly fiberG: number | null;
}

export interface MealTemplateDTO {
  readonly id: string;
  readonly name: string;
  readonly defaultSlot: MealSlot | null;
  readonly items: MealTemplateItemDTO[];
  readonly totalCalories: number;
  readonly totalProteinG: number;
}

export interface DailyAdherenceMetrics {
  readonly daysEvaluated: number;
  readonly daysLogged: number;
  readonly calorieAdherencePct: number;
  readonly proteinAdherencePct: number;
  readonly loggingCoveragePct: number;
}

function mapFoodToDTO(model: Food): FoodDTO {
  return {
    id: model.id,
    name: model.name,
    brand: model.brand ?? null,
    servingUnit: model.servingUnit,
    baseQuantity: model.baseQuantity,
    calories: model.calories,
    proteinG: model.proteinG,
    carbsG: model.carbsG ?? null,
    fatG: model.fatG ?? null,
    fiberG: model.fiberG ?? null,
    source: model.source,
    isFavorite: model.isFavorite,
    isAutoDaily: model.isAutoDaily,
    isArchived: model.isArchived,
    proteinPer100Kcal: calculateProteinEfficiency(model.proteinG, model.calories),
  };
}

function mapFoodLogToDTO(model: FoodLog): FoodLogDTO {
  return {
    id: model.id,
    date: model.date,
    mealSlot: model.mealSlot,
    foodId: model.foodId ?? null,
    foodName: model.foodName,
    servingUnit: model.servingUnit,
    quantity: model.quantity,
    calories: model.calories,
    proteinG: model.proteinG,
    carbsG: model.carbsG ?? null,
    fatG: model.fatG ?? null,
    fiberG: model.fiberG ?? null,
    createdAtMs: model.createdAt?.getTime?.() ?? Date.now(),
  };
}

function applyFoodFields(record: Food, input: ValidatedFoodInput): void {
  record.name = input.name.trim();
  record.brand = input.brand?.trim() || null;
  record.servingUnit = input.servingUnit.trim();
  record.baseQuantity = input.baseQuantity;
  record.calories = input.calories;
  record.proteinG = input.proteinG;
  record.carbsG = input.carbsG ?? null;
  record.fatG = input.fatG ?? null;
  record.fiberG = input.fiberG ?? null;
  record.source = input.source;
  record.isFavorite = input.isFavorite;
  record.isAutoDaily = input.isAutoDaily;
  record.isArchived = false;
}

function applyFoodLogFields(record: FoodLog, input: ValidatedFoodLogInput): void {
  record.date = input.date;
  record.mealSlot = input.mealSlot;
  record.foodId = input.foodId ?? null;
  record.foodName = input.foodName.trim();
  record.servingUnit = input.servingUnit.trim();
  record.quantity = input.quantity;
  record.calories = input.calories;
  record.proteinG = input.proteinG;
  record.carbsG = input.carbsG ?? null;
  record.fatG = input.fatG ?? null;
  record.fiberG = input.fiberG ?? null;
}

export const nutritionService = {
  async listFoods(
    options?: { readonly includeArchived?: boolean; readonly search?: string },
    db: Database = getDatabase()
  ): Promise<FoodDTO[]> {
    try {
      const clauses = options?.includeArchived ? [] : [Q.where('is_archived', false)];
      const records = await db
        .get<Food>(TABLE_NAMES.FOODS)
        .query(...clauses, Q.sortBy('is_favorite', Q.desc), Q.sortBy('name', Q.asc))
        .fetch();

      const mapped = records.map(mapFoodToDTO);
      const query = options?.search?.trim().toLowerCase();
      if (!query) return mapped;

      return mapped.filter(
        (food) =>
          food.name.toLowerCase().includes(query) ||
          (food.brand?.toLowerCase().includes(query) ?? false)
      );
    } catch (error) {
      throw new DatabaseError('Failed to list saved foods.', error);
    }
  },

  async getFoodById(id: string, db: Database = getDatabase()): Promise<FoodDTO> {
    try {
      const model = await db.get<Food>(TABLE_NAMES.FOODS).find(id);
      return mapFoodToDTO(model);
    } catch (error) {
      throw new NotFoundError('Saved food not found.', error);
    }
  },

  async saveFood(input: ValidatedFoodInput, db: Database = getDatabase()): Promise<FoodDTO> {
    try {
      const saved = await db.write(async () => {
        const collection = db.get<Food>(TABLE_NAMES.FOODS);
        if (input.id) {
          const existing = await collection.find(input.id);
          return existing.update((record) => applyFoodFields(record, input));
        }
        return collection.create((record) => applyFoodFields(record, input));
      });
      return mapFoodToDTO(saved);
    } catch (error) {
      throw new DatabaseError('Failed to save food.', error);
    }
  },

  async toggleFoodFavorite(id: string, db: Database = getDatabase()): Promise<FoodDTO> {
    try {
      const updated = await db.write(async () => {
        const model = await db.get<Food>(TABLE_NAMES.FOODS).find(id);
        return model.update((record) => {
          record.isFavorite = !record.isFavorite;
        });
      });
      return mapFoodToDTO(updated);
    } catch (error) {
      throw new DatabaseError('Failed to toggle food favorite status.', error);
    }
  },

  async archiveFood(id: string, db: Database = getDatabase()): Promise<void> {
    try {
      await db.write(async () => {
        const model = await db.get<Food>(TABLE_NAMES.FOODS).find(id);
        await model.update((record) => {
          record.isArchived = true;
        });
      });
    } catch (error) {
      throw new DatabaseError('Failed to remove saved food.', error);
    }
  },

  async getTopProteinFoods(
    limit: number = FOOD_BOUNDS.TOP_PROTEIN_OPTIONS_LIMIT,
    db: Database = getDatabase()
  ): Promise<FoodDTO[]> {
    const foods = await this.listFoods({ includeArchived: false }, db);
    return rankFoodsByProteinEfficiency(foods).slice(0, limit);
  },

  async listMealTemplates(db: Database = getDatabase()): Promise<MealTemplateDTO[]> {
    try {
      const [templates, items, foods] = await Promise.all([
        db
          .get<MealTemplate>(TABLE_NAMES.MEAL_TEMPLATES)
          .query(Q.where('is_archived', false), Q.sortBy('name', Q.asc))
          .fetch(),
        db.get<MealTemplateItem>(TABLE_NAMES.MEAL_TEMPLATE_ITEMS).query().fetch(),
        db.get<Food>(TABLE_NAMES.FOODS).query().fetch(),
      ]);

      const foodById = new Map(foods.map((f) => [f.id, f]));
      const itemsByTemplate = new Map<string, MealTemplateItem[]>();
      for (const item of items) {
        const group = itemsByTemplate.get(item.mealTemplateId) ?? [];
        group.push(item);
        itemsByTemplate.set(item.mealTemplateId, group);
      }

      return templates.map((template) => {
        const templateItems = itemsByTemplate.get(template.id) ?? [];
        const resolvedItems: MealTemplateItemDTO[] = [];

        for (const item of templateItems) {
          const food = foodById.get(item.foodId);
          if (!food) continue;
          const scaled = calculateScaledMacros(food, item.quantity);
          resolvedItems.push({
            id: item.id,
            foodId: food.id,
            foodName: food.name,
            servingUnit: food.servingUnit,
            quantity: item.quantity,
            calories: scaled.calories,
            proteinG: scaled.proteinG,
            carbsG: scaled.carbsG,
            fatG: scaled.fatG,
            fiberG: scaled.fiberG,
          });
        }

        const totals = calculateDailyTotals(resolvedItems);
        return {
          id: template.id,
          name: template.name,
          defaultSlot: template.defaultSlot ?? null,
          items: resolvedItems,
          totalCalories: totals.calories,
          totalProteinG: totals.proteinG,
        };
      });
    } catch (error) {
      throw new DatabaseError('Failed to load saved meal templates.', error);
    }
  },

  async saveMealTemplate(
    input: ValidatedMealTemplateInput,
    db: Database = getDatabase()
  ): Promise<MealTemplateDTO> {
    try {
      const templateId = await db.write(async () => {
        const templateCollection = db.get<MealTemplate>(TABLE_NAMES.MEAL_TEMPLATES);
        const itemCollection = db.get<MealTemplateItem>(TABLE_NAMES.MEAL_TEMPLATE_ITEMS);

        let templateModel: MealTemplate;
        if (input.id) {
          templateModel = await templateCollection.find(input.id);
          await templateModel.update((record) => {
            record.name = input.name.trim();
            record.defaultSlot = input.defaultSlot ?? null;
            record.isArchived = false;
          });
          const existingItems = await itemCollection
            .query(Q.where('meal_template_id', templateModel.id))
            .fetch();
          if (existingItems.length > 0) {
            await db.batch(existingItems.map((item) => item.prepareDestroyPermanently()));
          }
        } else {
          templateModel = await templateCollection.create((record) => {
            record.name = input.name.trim();
            record.defaultSlot = input.defaultSlot ?? null;
            record.isArchived = false;
          });
        }

        const preparedItems = input.items.map((item) =>
          itemCollection.prepareCreate((record) => {
            record.mealTemplateId = templateModel.id;
            record.foodId = item.foodId;
            record.quantity = item.quantity;
          })
        );
        await db.batch(preparedItems);

        return templateModel.id;
      });

      const all = await this.listMealTemplates(db);
      const match = all.find((t) => t.id === templateId);
      if (!match) {
        throw new NotFoundError('Saved meal template could not be reloaded.');
      }
      return match;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      throw new DatabaseError('Failed to save meal template.', error);
    }
  },

  async archiveMealTemplate(id: string, db: Database = getDatabase()): Promise<void> {
    try {
      await db.write(async () => {
        const model = await db.get<MealTemplate>(TABLE_NAMES.MEAL_TEMPLATES).find(id);
        await model.update((record) => {
          record.isArchived = true;
        });
      });
    } catch (error) {
      throw new DatabaseError('Failed to archive meal template.', error);
    }
  },

  async getFoodLogsForDate(date: string, db: Database = getDatabase()): Promise<FoodLogDTO[]> {
    try {
      const records = await db
        .get<FoodLog>(TABLE_NAMES.FOOD_LOGS)
        .query(Q.where('date', date), Q.sortBy('created_at', Q.asc))
        .fetch();
      return records.map(mapFoodLogToDTO);
    } catch (error) {
      throw new DatabaseError('Failed to fetch food logs.', error);
    }
  },

  async getDailySummaryForDate(
    date: string,
    db: Database = getDatabase()
  ): Promise<{ readonly date: string; readonly totals: DailyMacroTotals; readonly entries: FoodLogDTO[] }> {
    const entries = await this.getFoodLogsForDate(date, db);
    const totals = calculateDailyTotals(entries);
    return { date, totals, entries };
  },

  async getRecentLoggedFoods(
    limit = 20,
    db: Database = getDatabase()
  ): Promise<FoodLogDTO[]> {
    try {
      const logs = await db
        .get<FoodLog>(TABLE_NAMES.FOOD_LOGS)
        .query(Q.sortBy('created_at', Q.desc), Q.take(limit * 3))
        .fetch();

      const seenNames = new Set<string>();
      const unique: FoodLogDTO[] = [];
      for (const log of logs) {
        const key = log.foodId ?? log.foodName.toLowerCase();
        if (seenNames.has(key)) continue;
        seenNames.add(key);
        unique.push(mapFoodLogToDTO(log));
        if (unique.length >= limit) break;
      }
      return unique;
    } catch (error) {
      throw new DatabaseError('Failed to load recent foods.', error);
    }
  },

  async createFoodLog(input: ValidatedFoodLogInput, db: Database = getDatabase()): Promise<FoodLogDTO> {
    try {
      const created = await db.write(async () => {
        return db
          .get<FoodLog>(TABLE_NAMES.FOOD_LOGS)
          .create((record) => applyFoodLogFields(record, input));
      });
      return mapFoodLogToDTO(created);
    } catch (error) {
      throw new DatabaseError('Failed to log food entry.', error);
    }
  },

  async logFoodBatch(
    inputs: readonly ValidatedFoodLogInput[],
    db: Database = getDatabase()
  ): Promise<FoodLogDTO[]> {
    if (inputs.length === 0) return [];
    try {
      const createdModels = await db.write(async () => {
        const collection = db.get<FoodLog>(TABLE_NAMES.FOOD_LOGS);
        const prepared = inputs.map((item) =>
          collection.prepareCreate((record) => applyFoodLogFields(record, item))
        );
        await db.batch(prepared);
        return prepared;
      });
      return createdModels.map(mapFoodLogToDTO);
    } catch (error) {
      throw new DatabaseError('Failed to log food entries.', error);
    }
  },

  async updateFoodLogQuantity(
    logId: string,
    newQuantity: number,
    db: Database = getDatabase()
  ): Promise<FoodLogDTO> {
    try {
      const updated = await db.write(async () => {
        const model = await db.get<FoodLog>(TABLE_NAMES.FOOD_LOGS).find(logId);
        const baseQuantity = model.quantity > 0 ? model.quantity : 1;
        const scaled = calculateScaledMacros(
          {
            baseQuantity,
            calories: model.calories,
            proteinG: model.proteinG,
            carbsG: model.carbsG,
            fatG: model.fatG,
            fiberG: model.fiberG,
          },
          newQuantity
        );

        return model.update((record) => {
          record.quantity = newQuantity;
          record.calories = scaled.calories;
          record.proteinG = scaled.proteinG;
          record.carbsG = scaled.carbsG;
          record.fatG = scaled.fatG;
          record.fiberG = scaled.fiberG;
        });
      });
      return mapFoodLogToDTO(updated);
    } catch (error) {
      throw new DatabaseError('Failed to update food log quantity.', error);
    }
  },

  async deleteFoodLog(logId: string, db: Database = getDatabase()): Promise<void> {
    try {
      await db.write(async () => {
        const model = await db.get<FoodLog>(TABLE_NAMES.FOOD_LOGS).find(logId);
        await model.destroyPermanently();
      });
    } catch (error) {
      throw new DatabaseError('Failed to delete food log entry.', error);
    }
  },

  async getDailyAdherence(
    calorieTarget: number,
    proteinTargetG: number,
    windowDays: number = TREND_AND_REVIEW_THRESHOLDS.ADHERENCE_WINDOW_DAYS,
    endDate: string = getTodayDateString(),
    db: Database = getDatabase()
  ): Promise<DailyAdherenceMetrics> {
    try {
      const startDate = shiftDateString(endDate, -(windowDays - 1));
      const logs = await db
        .get<FoodLog>(TABLE_NAMES.FOOD_LOGS)
        .query(Q.where('date', Q.gte(startDate)), Q.where('date', Q.lte(endDate)))
        .fetch();

      const byDate = new Map<string, FoodLog[]>();
      for (const log of logs) {
        const list = byDate.get(log.date) ?? [];
        list.push(log);
        byDate.set(log.date, list);
      }

      let daysLogged = 0;
      let calorieDaysOnTarget = 0;
      let proteinDaysOnTarget = 0;

      for (const [, dayLogs] of byDate) {
        if (dayLogs.length === 0) continue;
        daysLogged += 1;
        const totals = calculateDailyTotals(dayLogs);
        if (isCalorieDayOnTarget(totals.calories, calorieTarget)) {
          calorieDaysOnTarget += 1;
        }
        if (isProteinDayOnTarget(totals.proteinG, proteinTargetG)) {
          proteinDaysOnTarget += 1;
        }
      }

      return {
        daysEvaluated: windowDays,
        daysLogged,
        calorieAdherencePct: calculateAdherence(windowDays, calorieDaysOnTarget),
        proteinAdherencePct: calculateAdherence(windowDays, proteinDaysOnTarget),
        loggingCoveragePct: calculateAdherence(windowDays, daysLogged),
      };
    } catch (error) {
      throw new DatabaseError('Failed to evaluate nutrition adherence.', error);
    }
  },
};
