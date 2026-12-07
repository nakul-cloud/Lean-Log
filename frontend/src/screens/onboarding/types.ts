import {
  GOAL_OPTIONS,
  PROFILE_BOUNDS,
  SEX_OPTIONS,
  type GoalOption,
  type SexOption,
} from '../../config/constants';

export interface OnboardingDraft {
  readonly name: string;
  readonly age: string;
  readonly sex: SexOption;
  readonly heightCm: string;
  readonly initialWeightKg: string;
  readonly initialWaistCm: string;
  readonly goal: GoalOption;
  readonly calorieTarget: string;
  readonly proteinTargetG: string;
  readonly stepTarget: string;
  readonly sleepTargetHours: string;
  readonly trainingDaysPerWeek: string;
}

export function createInitialOnboardingDraft(): OnboardingDraft {
  return {
    name: '',
    age: '',
    sex: SEX_OPTIONS[0],
    heightCm: '',
    initialWeightKg: '',
    initialWaistCm: '',
    goal: GOAL_OPTIONS[0],
    calorieTarget: '',
    proteinTargetG: '',
    stepTarget: String(PROFILE_BOUNDS.DEFAULT_STEP_TARGET),
    sleepTargetHours: String(PROFILE_BOUNDS.DEFAULT_SLEEP_TARGET_HOURS),
    trainingDaysPerWeek: '5',
  };
}

export interface OnboardingStepProps {
  readonly draft: OnboardingDraft;
  readonly errors: Record<string, string>;
  readonly onChange: <K extends keyof OnboardingDraft>(field: K, value: OnboardingDraft[K]) => void;
}
