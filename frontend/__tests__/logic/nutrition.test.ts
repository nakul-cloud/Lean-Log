import {
  calculateAdherence,
  calculateBMI,
  calculateCaloriesRemaining,
  calculateDailyTotals,
  calculateProteinEfficiency,
  calculateProteinRemaining,
  calculateScaledMacros,
  calculateWaistToHeightRatio,
  isCalorieDayOnTarget,
  isProteinDayOnTarget,
  rankFoodsByProteinEfficiency,
} from '../../src/logic/nutrition';

describe('nutrition pure logic', () => {
  it('calculates daily totals accurately including optional macros', () => {
    const totals = calculateDailyTotals([
      { calories: 340, proteinG: 50, carbsG: 32, fatG: 1, fiberG: 12 },
      { calories: 170, proteinG: 8, carbsG: null, fatG: undefined, fiberG: null },
      { calories: 45, proteinG: 0, fatG: 5 },
    ]);

    expect(totals).toEqual({
      calories: 555,
      proteinG: 58,
      carbsG: 32,
      fatG: 6,
      fiberG: 12,
    });

    expect(calculateDailyTotals([])).toEqual({
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      fiberG: 0,
    });
  });

  it('scales macros proportionally without inventing missing optional macros', () => {
    const scaled = calculateScaledMacros(
      { baseQuantity: 50, calories: 170, proteinG: 25, carbsG: null, fatG: 0.5, fiberG: null },
      100
    );

    expect(scaled).toEqual({
      calories: 340,
      proteinG: 50,
      carbsG: null,
      fatG: 1,
      fiberG: null,
    });
  });

  it('floors protein and calories remaining at zero', () => {
    expect(calculateProteinRemaining(115, 86)).toBe(29);
    expect(calculateProteinRemaining(115, 140)).toBe(0);
    expect(calculateCaloriesRemaining(1800, 1300)).toBe(500);
    expect(calculateCaloriesRemaining(1800, 2100)).toBe(0);
  });

  it('calculates adherence percentages and day-on-target helpers', () => {
    expect(calculateAdherence(7, 6)).toBe(86);
    expect(calculateAdherence(0, 3)).toBe(0);
    expect(calculateAdherence(7, 10)).toBe(100);

    expect(isCalorieDayOnTarget(1800, 1800)).toBe(true);
    expect(isCalorieDayOnTarget(1650, 1800)).toBe(true);
    expect(isCalorieDayOnTarget(1200, 1800)).toBe(false);
    expect(isProteinDayOnTarget(105, 115)).toBe(true);
    expect(isProteinDayOnTarget(90, 115)).toBe(false);
  });

  it('ranks personal foods by protein per 100 kcal descending', () => {
    expect(calculateProteinEfficiency(25, 170)).toBe(14.7);
    expect(calculateProteinEfficiency(10, 0)).toBe(0);

    const ranked = rankFoodsByProteinEfficiency([
      { id: '1', name: 'Peanuts', calories: 170, proteinG: 8, baseQuantity: 30, servingUnit: 'g' },
      { id: '2', name: 'Soy chunks', calories: 170, proteinG: 25, baseQuantity: 50, servingUnit: 'g' },
      { id: '3', name: 'Hung curd', calories: 150, proteinG: 20, baseQuantity: 100, servingUnit: 'g' },
      { id: '4', name: 'Oil', calories: 45, proteinG: 0, baseQuantity: 1, servingUnit: 'tsp' },
      { id: '5', name: 'Archived Whey', calories: 120, proteinG: 24, baseQuantity: 30, servingUnit: 'scoop', isArchived: true },
    ]);

    expect(ranked.map((f) => f.name)).toEqual(['Soy chunks', 'Hung curd', 'Peanuts']);
    expect(ranked[0].proteinPer100Kcal).toBe(14.7);
  });

  it('calculates BMI and waist-to-height ratio safely', () => {
    expect(calculateBMI(70, 165)).toBe(25.7);
    expect(calculateBMI(0, 165)).toBeNull();
    expect(calculateWaistToHeightRatio(88, 165)).toBe(0.53);
    expect(calculateWaistToHeightRatio(88, 0)).toBeNull();
  });
});
