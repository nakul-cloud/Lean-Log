import { FOOD_BOUNDS, TREND_AND_REVIEW_THRESHOLDS } from '../config/constants';

export interface MacroEntry {
  readonly calories: number;
  readonly proteinG: number;
  readonly carbsG?: number | null;
  readonly fatG?: number | null;
  readonly fiberG?: number | null;
}

export interface DailyMacroTotals {
  readonly calories: number;
  readonly proteinG: number;
  readonly carbsG: number;
  readonly fatG: number;
  readonly fiberG: number;
}

export interface ScalableFoodLike extends MacroEntry {
  readonly baseQuantity: number;
}

export interface ScaledMacros {
  readonly calories: number;
  readonly proteinG: number;
  readonly carbsG: number | null;
  readonly fatG: number | null;
  readonly fiberG: number | null;
}

export interface ProteinRankableFood {
  readonly id: string;
  readonly name: string;
  readonly calories: number;
  readonly proteinG: number;
  readonly baseQuantity: number;
  readonly servingUnit: string;
  readonly isArchived?: boolean;
}

export interface RankedProteinFood extends ProteinRankableFood {
  readonly proteinPer100Kcal: number;
}

function roundTo(value: number, decimals = 1): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function calculateDailyTotals(entries: readonly MacroEntry[]): DailyMacroTotals {
  let calories = 0;
  let proteinG = 0;
  let carbsG = 0;
  let fatG = 0;
  let fiberG = 0;

  for (const entry of entries) {
    calories += Number.isFinite(entry.calories) ? entry.calories : 0;
    proteinG += Number.isFinite(entry.proteinG) ? entry.proteinG : 0;
    carbsG += typeof entry.carbsG === 'number' && Number.isFinite(entry.carbsG) ? entry.carbsG : 0;
    fatG += typeof entry.fatG === 'number' && Number.isFinite(entry.fatG) ? entry.fatG : 0;
    fiberG += typeof entry.fiberG === 'number' && Number.isFinite(entry.fiberG) ? entry.fiberG : 0;
  }

  return {
    calories: Math.round(calories),
    proteinG: roundTo(proteinG, 1),
    carbsG: roundTo(carbsG, 1),
    fatG: roundTo(fatG, 1),
    fiberG: roundTo(fiberG, 1),
  };
}

export function calculateScaledMacros(food: ScalableFoodLike, quantity: number): ScaledMacros {
  if (food.baseQuantity <= 0 || quantity <= 0 || !Number.isFinite(quantity)) {
    return {
      calories: 0,
      proteinG: 0,
      carbsG: food.carbsG != null ? 0 : null,
      fatG: food.fatG != null ? 0 : null,
      fiberG: food.fiberG != null ? 0 : null,
    };
  }

  const ratio = quantity / food.baseQuantity;
  return {
    calories: Math.round(food.calories * ratio),
    proteinG: roundTo(food.proteinG * ratio, 1),
    carbsG: food.carbsG != null ? roundTo(food.carbsG * ratio, 1) : null,
    fatG: food.fatG != null ? roundTo(food.fatG * ratio, 1) : null,
    fiberG: food.fiberG != null ? roundTo(food.fiberG * ratio, 1) : null,
  };
}

export function calculateProteinRemaining(targetG: number, consumedG: number): number {
  if (!Number.isFinite(targetG) || targetG <= 0) return 0;
  const consumed = Number.isFinite(consumedG) ? consumedG : 0;
  return Math.max(0, roundTo(targetG - consumed, 1));
}

export function calculateCaloriesRemaining(targetKcal: number, consumedKcal: number): number {
  if (!Number.isFinite(targetKcal) || targetKcal <= 0) return 0;
  const consumed = Number.isFinite(consumedKcal) ? consumedKcal : 0;
  return Math.max(0, Math.round(targetKcal - consumed));
}

export function calculateAdherence(totalDays: number, daysOnTarget: number): number {
  if (!Number.isFinite(totalDays) || totalDays <= 0) return 0;
  const clampedOnTarget = Math.max(0, Math.min(totalDays, Number.isFinite(daysOnTarget) ? daysOnTarget : 0));
  return Math.round((clampedOnTarget / totalDays) * 100);
}

export function isCalorieDayOnTarget(
  consumedKcal: number,
  targetKcal: number,
  toleranceRatio: number = TREND_AND_REVIEW_THRESHOLDS.CALORIE_ADHERENCE_TOLERANCE_RATIO
): boolean {
  if (targetKcal <= 0 || consumedKcal <= 0) return false;
  const lowerBound = targetKcal * (1 - toleranceRatio);
  const upperBound = targetKcal * (1 + toleranceRatio);
  return consumedKcal >= lowerBound && consumedKcal <= upperBound;
}

export function isProteinDayOnTarget(
  consumedG: number,
  targetG: number,
  minRatio: number = TREND_AND_REVIEW_THRESHOLDS.PROTEIN_ADHERENCE_MIN_RATIO
): boolean {
  if (targetG <= 0 || consumedG <= 0) return false;
  return consumedG >= targetG * minRatio;
}

export function calculateProteinEfficiency(proteinG: number, calories: number): number {
  if (!Number.isFinite(proteinG) || !Number.isFinite(calories) || calories <= 0 || proteinG <= 0) {
    return 0;
  }
  return roundTo((proteinG / calories) * FOOD_BOUNDS.PROTEIN_EFFICIENCY_BASE_KCAL, 1);
}

export function rankFoodsByProteinEfficiency<T extends ProteinRankableFood>(
  foods: readonly T[]
): Array<T & { readonly proteinPer100Kcal: number }> {
  return foods
    .filter((food) => !food.isArchived && food.calories > 0 && food.proteinG > 0)
    .map((food) => ({
      ...food,
      proteinPer100Kcal: calculateProteinEfficiency(food.proteinG, food.calories),
    }))
    .sort((a, b) => b.proteinPer100Kcal - a.proteinPer100Kcal);
}

export function calculateBMI(weightKg: number, heightCm: number): number | null {
  if (!Number.isFinite(weightKg) || !Number.isFinite(heightCm) || weightKg <= 0 || heightCm <= 0) {
    return null;
  }
  const heightM = heightCm / 100;
  return roundTo(weightKg / (heightM * heightM), 1);
}

export function calculateWaistToHeightRatio(waistCm: number, heightCm: number): number | null {
  if (!Number.isFinite(waistCm) || !Number.isFinite(heightCm) || waistCm <= 0 || heightCm <= 0) {
    return null;
  }
  return roundTo(waistCm / heightCm, 2);
}
