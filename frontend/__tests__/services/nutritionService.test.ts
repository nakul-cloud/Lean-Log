import type { Database } from '@nozbe/watermelondb';

import { foodController } from '../../src/controllers/foodController';
import { createAppDatabase } from '../../src/providers/DatabaseProvider';
import { nutritionService } from '../../src/services/nutritionService';
import { useAppStore } from '../../src/store/useAppStore';
import { getTodayDateString, shiftDateString } from '../../src/utils/dateUtils';

describe('Phase 4 Food Logging Service & Controller', () => {
  let db: Database;

  beforeEach(() => {
    useAppStore.getState().reset();
    db = createAppDatabase({
      adapterMode: 'loki',
      dbName: `leanlog_food_test_${Date.now()}_${Math.random()}`,
    });
  });

  afterEach(async () => {
    await db.write(async () => {
      await db.unsafeResetDatabase();
    });
  });

  it('rejects invalid food inputs and persists valid saved foods', async () => {
    const errSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const badName = await foodController.saveFood(
      {
        name: '   ',
        servingUnit: 'g',
        baseQuantity: 50,
        calories: 170,
        proteinG: 25,
        source: 'package_label',
      },
      db
    );
    expect(badName.ok).toBe(false);

    const badCalories = await foodController.saveFood(
      {
        name: 'Soy chunks',
        servingUnit: 'g',
        baseQuantity: 50,
        calories: -10,
        proteinG: 25,
        source: 'package_label',
      },
      db
    );
    expect(badCalories.ok).toBe(false);
    errSpy.mockRestore();

    const saved = await foodController.saveFood(
      {
        name: 'Soy chunks',
        brand: 'Nutrela',
        servingUnit: 'g',
        baseQuantity: 50,
        calories: 170,
        proteinG: 25,
        carbsG: null,
        fatG: 0.5,
        fiberG: null,
        source: 'package_label',
        isFavorite: true,
      },
      db
    );
    expect(saved.ok).toBe(true);
    if (!saved.ok) return;

    expect(saved.data.proteinPer100Kcal).toBe(14.7);
    expect(saved.data.carbsG).toBeNull();

    const listRes = await foodController.listSavedFoods('soy', db);
    expect(listRes.ok).toBe(true);
    if (listRes.ok) {
      expect(listRes.data).toHaveLength(1);
    }
  });

  it('logs scaled foods, updates quantities, deletes entries, and syncs todaySummary', async () => {
    const today = getTodayDateString();
    const soyRes = await foodController.saveFood(
      {
        name: 'Soy chunks',
        servingUnit: 'g',
        baseQuantity: 50,
        calories: 170,
        proteinG: 25,
        source: 'package_label',
      },
      db
    );
    expect(soyRes.ok).toBe(true);
    if (!soyRes.ok) return;

    const logRes = await foodController.addSavedFoodToLog(
      {
        date: today,
        mealSlot: 'lunch',
        foodId: soyRes.data.id,
        quantity: 100,
      },
      db
    );
    expect(logRes.ok).toBe(true);
    if (!logRes.ok) return;

    expect(logRes.data.calories).toBe(340);
    expect(logRes.data.proteinG).toBe(50);
    expect(useAppStore.getState().todaySummary?.totals.calories).toBe(340);
    expect(useAppStore.getState().todaySummary?.totals.proteinG).toBe(50);

    const updateRes = await foodController.updateLogQuantity(
      { logId: logRes.data.id, date: today, quantity: 50 },
      db
    );
    expect(updateRes.ok).toBe(true);
    if (updateRes.ok) {
      expect(updateRes.data.calories).toBe(170);
      expect(updateRes.data.proteinG).toBe(25);
    }
    expect(useAppStore.getState().todaySummary?.totals.calories).toBe(170);

    const delRes = await foodController.deleteFoodLog(
      { logId: logRes.data.id, date: today },
      db
    );
    expect(delRes.ok).toBe(true);
    expect(useAppStore.getState().todaySummary?.totals.calories).toBe(0);
    expect(useAppStore.getState().todaySummary?.entryCount).toBe(0);
  });

  it('creates meal templates, logs them in one tap, and repeats yesterday', async () => {
    const today = getTodayDateString();
    const yesterday = shiftDateString(today, -1);

    const f1 = await foodController.saveFood(
      {
        name: 'Soy chunks',
        servingUnit: 'g',
        baseQuantity: 50,
        calories: 170,
        proteinG: 25,
        source: 'package_label',
      },
      db
    );
    const f2 = await foodController.saveFood(
      {
        name: 'Cooking oil',
        servingUnit: 'tsp',
        baseQuantity: 1,
        calories: 45,
        proteinG: 0,
        fatG: 5,
        source: 'verified_reference',
      },
      db
    );
    if (!f1.ok || !f2.ok) throw new Error('Failed to create test foods');

    const mealRes = await foodController.saveMealTemplate(
      {
        name: 'Soy Bhurji Lunch',
        defaultSlot: 'lunch',
        items: [
          { foodId: f1.data.id, quantity: 50 },
          { foodId: f2.data.id, quantity: 1 },
        ],
      },
      db
    );
    expect(mealRes.ok).toBe(true);
    if (!mealRes.ok) return;

    expect(mealRes.data.totalCalories).toBe(215);
    expect(mealRes.data.totalProteinG).toBe(25);

    const loggedYesterday = await foodController.logMealTemplateToSlot(
      {
        templateId: mealRes.data.id,
        date: yesterday,
        mealSlot: 'lunch',
      },
      db
    );
    expect(loggedYesterday.ok).toBe(true);
    if (loggedYesterday.ok) {
      expect(loggedYesterday.data).toHaveLength(2);
    }

    const previewRes = await foodController.getYesterdayRepeatPreview(today, db);
    expect(previewRes.ok).toBe(true);
    if (!previewRes.ok) return;
    expect(previewRes.data).toHaveLength(2);

    const confirmRes = await foodController.confirmRepeatYesterday(today, previewRes.data, db);
    expect(confirmRes.ok).toBe(true);
    expect(useAppStore.getState().todaySummary?.totals.calories).toBe(215);
    expect(useAppStore.getState().todaySummary?.totals.proteinG).toBe(25);

    const adherence = await nutritionService.getDailyAdherence(215, 25, 7, today, db);
    expect(adherence.daysLogged).toBe(2);
    expect(adherence.calorieAdherencePct).toBe(29);
  });
});
