import type { Database } from '@nozbe/watermelondb';
import { addColumns, schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

import {
  Exercise,
  Food,
  MealTemplate,
  MealTemplateItem,
  MODEL_CLASSES,
  TABLE_NAMES,
  WorkoutSession,
  WorkoutSet,
} from '../../src/models';
import { createAppDatabase } from '../../src/providers/DatabaseProvider';

describe('Phase 2 Database Layer (WatermelonDB)', () => {
  let db: Database;

  beforeEach(() => {
    db = createAppDatabase({
      adapterMode: 'loki',
      dbName: `leanlog_test_${Date.now()}_${Math.random()}`,
    });
  });

  afterEach(async () => {
    await db.write(async () => {
      await db.unsafeResetDatabase();
    });
  });

  it('registers all 15 WatermelonDB tables and collections', () => {
    const tableNames = Object.values(TABLE_NAMES);
    expect(tableNames).toHaveLength(15);
    expect(MODEL_CLASSES).toHaveLength(15);

    for (const table of tableNames) {
      expect(db.get(table)).toBeDefined();
    }
  });

  it('inserts, reads, and updates a Food record accurately', async () => {
    const createdFood = await db.write(async () => {
      return db.get<Food>(TABLE_NAMES.FOODS).create((record) => {
        record.name = 'Soy chunks';
        record.brand = 'Nutrela';
        record.servingUnit = 'g';
        record.baseQuantity = 50;
        record.calories = 170;
        record.proteinG = 25;
        record.carbsG = 16;
        record.fatG = 0.5;
        record.fiberG = 6;
        record.source = 'package_label';
        record.isFavorite = true;
        record.isAutoDaily = false;
        record.isArchived = false;
      });
    });

    const fetched = await db.get<Food>(TABLE_NAMES.FOODS).find(createdFood.id);
    expect(fetched.name).toBe('Soy chunks');
    expect(fetched.brand).toBe('Nutrela');
    expect(fetched.calories).toBe(170);
    expect(fetched.proteinG).toBe(25);
    expect(fetched.isFavorite).toBe(true);
    expect(fetched.createdAt).toBeInstanceOf(Date);

    await db.write(async () => {
      await fetched.update((record) => {
        record.calories = 172;
      });
    });

    const updated = await db.get<Food>(TABLE_NAMES.FOODS).find(createdFood.id);
    expect(updated.calories).toBe(172);
  });

  it('persists and traverses relational MealTemplate and WorkoutSet records', async () => {
    const { templateId, sessionId } = await db.write(async () => {
      const food = await db.get<Food>(TABLE_NAMES.FOODS).create((f) => {
        f.name = 'Low-fat curd';
        f.brand = null;
        f.servingUnit = 'g';
        f.baseQuantity = 150;
        f.calories = 90;
        f.proteinG = 6;
        f.carbsG = 7;
        f.fatG = 3;
        f.fiberG = 0;
        f.source = 'package_label';
        f.isFavorite = false;
        f.isAutoDaily = false;
        f.isArchived = false;
      });

      const template = await db.get<MealTemplate>(TABLE_NAMES.MEAL_TEMPLATES).create((t) => {
        t.name = 'Quick Lunch';
        t.defaultSlot = 'lunch';
        t.isArchived = false;
      });

      await db.get<MealTemplateItem>(TABLE_NAMES.MEAL_TEMPLATE_ITEMS).create((item) => {
        item.mealTemplateId = template.id;
        item.foodId = food.id;
        item.quantity = 150;
      });

      const exercise = await db.get<Exercise>(TABLE_NAMES.EXERCISES).create((ex) => {
        ex.name = 'Bench Press';
        ex.primaryMuscle = 'chest';
        ex.secondaryMuscle = 'triceps';
        ex.repRangeLow = 8;
        ex.repRangeHigh = 12;
        ex.targetSets = 3;
        ex.defaultRir = 2;
        ex.loadIncrementKg = 2.5;
        ex.notes = null;
        ex.isArchived = false;
      });

      const session = await db.get<WorkoutSession>(TABLE_NAMES.WORKOUT_SESSIONS).create((s) => {
        s.date = '2026-09-06';
        s.sessionName = 'Push';
        s.templateId = null;
        s.isCompleted = true;
        s.durationMinutes = 55;
        s.notes = null;
      });

      await db.get<WorkoutSet>(TABLE_NAMES.WORKOUT_SETS).create((ws) => {
        ws.sessionId = session.id;
        ws.exerciseId = exercise.id;
        ws.exerciseName = exercise.name;
        ws.setNumber = 1;
        ws.weightKg = 60;
        ws.reps = 9;
        ws.rir = 2;
        ws.formRating = 'good';
        ws.notes = null;
      });

      return { templateId: template.id, sessionId: session.id };
    });

    const loadedTemplate = await db.get<MealTemplate>(TABLE_NAMES.MEAL_TEMPLATES).find(templateId);
    const templateItems = await loadedTemplate.items.fetch();
    expect(templateItems).toHaveLength(1);
    const linkedFood = await templateItems[0].food.fetch();
    expect(linkedFood.name).toBe('Low-fat curd');

    const loadedSession = await db.get<WorkoutSession>(TABLE_NAMES.WORKOUT_SESSIONS).find(sessionId);
    const sessionSets = await loadedSession.sets.fetch();
    expect(sessionSets).toHaveLength(1);
    expect(sessionSets[0].weightKg).toBe(60);
    expect(sessionSets[0].reps).toBe(9);
  });

  it('validates incremental v2 schema migrations cleanly', () => {
    const sampleV2Migrations = schemaMigrations({
      migrations: [
        {
          toVersion: 2,
          steps: [
            addColumns({
              table: TABLE_NAMES.BODY_LOGS,
              columns: [{ name: 'resting_hr', type: 'number', isOptional: true }],
            }),
          ],
        },
      ],
    });

    expect(sampleV2Migrations.validated).toBe(true);
    expect(sampleV2Migrations.maxVersion).toBe(2);
  });
});
