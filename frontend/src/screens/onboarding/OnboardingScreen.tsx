import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PROFILE_BOUNDS } from '../../config/constants';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { settingsController } from '../../controllers/settingsController';
import { ValidationError } from '../../exceptions/customExceptions';
import { ONBOARDING_STEP_SCHEMAS } from '../../schemas/profileSchema';
import { parseWithSchema } from '../../utils/validationUtils';
import { StepActivityTargets } from './steps/StepActivityTargets';
import { StepBaseline } from './steps/StepBaseline';
import { StepGoal } from './steps/StepGoal';
import { StepNutritionTargets } from './steps/StepNutritionTargets';
import { StepWelcome } from './steps/StepWelcome';
import { createInitialOnboardingDraft, type OnboardingDraft } from './types';

const TOTAL_STEPS = 5;

function toOptionalNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

function toRequiredNumber(raw: string): number {
  const trimmed = raw.trim();
  if (!trimmed) return Number.NaN;
  return Number(trimmed);
}

export function OnboardingScreen(): React.ReactElement {
  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<OnboardingDraft>(createInitialOnboardingDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleFieldChange = <K extends keyof OnboardingDraft>(
    field: K,
    value: OnboardingDraft[K]
  ): void => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const buildStepPayload = (index: number): unknown => {
    switch (index) {
      case 0:
        return { name: draft.name.trim() || null };
      case 1:
        return {
          age: toRequiredNumber(draft.age),
          sex: draft.sex,
          heightCm: toRequiredNumber(draft.heightCm),
          initialWeightKg: toOptionalNumber(draft.initialWeightKg),
          initialWaistCm: toOptionalNumber(draft.initialWaistCm),
        };
      case 2:
        return { goal: draft.goal };
      case 3:
        return {
          calorieTarget: toRequiredNumber(draft.calorieTarget),
          proteinTargetG: toRequiredNumber(draft.proteinTargetG),
        };
      case 4:
      default:
        return {
          stepTarget: toRequiredNumber(draft.stepTarget),
          sleepTargetHours: toRequiredNumber(draft.sleepTargetHours),
          trainingDaysPerWeek: toRequiredNumber(draft.trainingDaysPerWeek),
        };
    }
  };

  const validateCurrentStep = (): boolean => {
    try {
      const schema = ONBOARDING_STEP_SCHEMAS[stepIndex];
      parseWithSchema(schema, buildStepPayload(stepIndex));
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof ValidationError && error.details?.fieldErrors) {
        setErrors(error.details.fieldErrors);
      } else {
        setSubmitError(APP_STRINGS.errors.validationFailed);
      }
      return false;
    }
  };

  const handleBack = (): void => {
    if (stepIndex > 0) {
      setErrors({});
      setSubmitError(null);
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleNext = async (): Promise<void> => {
    if (!validateCurrentStep()) {
      return;
    }

    if (stepIndex < TOTAL_STEPS - 1) {
      setStepIndex((prev) => prev + 1);
      return;
    }

    setIsSaving(true);
    setSubmitError(null);

    const response = await settingsController.completeOnboarding(
      {
        name: draft.name.trim() || null,
        age: toRequiredNumber(draft.age),
        sex: draft.sex,
        heightCm: toRequiredNumber(draft.heightCm),
        goal: draft.goal,
        calorieTarget: toRequiredNumber(draft.calorieTarget),
        proteinTargetG: toRequiredNumber(draft.proteinTargetG),
        stepTarget: toRequiredNumber(draft.stepTarget),
        sleepTargetHours: toRequiredNumber(draft.sleepTargetHours),
        trainingDaysPerWeek: toRequiredNumber(draft.trainingDaysPerWeek),
        reviewIntervalDays: PROFILE_BOUNDS.DEFAULT_REVIEW_INTERVAL_DAYS,
      },
      {
        weightKg: toOptionalNumber(draft.initialWeightKg),
        waistCm: toOptionalNumber(draft.initialWaistCm),
      }
    );

    setIsSaving(false);

    if (!response.ok) {
      if (response.error.fieldErrors) {
        setErrors(response.error.fieldErrors);
      }
      setSubmitError(response.error.message);
    }
  };

  const renderStep = (): React.ReactElement => {
    const props = { draft, errors, onChange: handleFieldChange };
    switch (stepIndex) {
      case 0:
        return <StepWelcome {...props} />;
      case 1:
        return <StepBaseline {...props} />;
      case 2:
        return <StepGoal {...props} />;
      case 3:
        return <StepNutritionTargets {...props} />;
      case 4:
      default:
        return <StepActivityTargets {...props} />;
    }
  };

  const isLastStep = stepIndex === TOTAL_STEPS - 1;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.brand}>{APP_STRINGS.brandName}</Text>
          <Text style={styles.stepCounter}>
            {APP_STRINGS.onboarding.stepCounterPrefix} {stepIndex + 1}{' '}
            {APP_STRINGS.onboarding.stepCounterOf} {TOTAL_STEPS}
          </Text>
        </View>
        <View style={styles.progressTrack} accessibilityRole="progressbar">
          {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
            <View
              key={idx}
              style={[styles.progressSegment, idx <= stepIndex && styles.progressSegmentActive]}
            />
          ))}
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {renderStep()}
          {submitError ? <Text style={styles.submitError}>{submitError}</Text> : null}
        </ScrollView>

        <View style={styles.footer}>
          {stepIndex > 0 ? (
            <Pressable
              accessibilityRole="button"
              disabled={isSaving}
              onPress={handleBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <Text style={styles.backButtonText}>{APP_STRINGS.onboarding.back}</Text>
            </Pressable>
          ) : null}

          <Pressable
            accessibilityRole="button"
            disabled={isSaving}
            onPress={() => void handleNext()}
            style={({ pressed }) => [
              styles.primaryButton,
              stepIndex === 0 && styles.primaryButtonFull,
              pressed && styles.pressed,
              isSaving && styles.disabled,
            ]}
          >
            <Text style={styles.primaryButtonText}>
              {isSaving
                ? APP_STRINGS.onboarding.saving
                : isLastStep
                  ? APP_STRINGS.onboarding.completeSetup
                  : APP_STRINGS.onboarding.continue}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  flexOne: {
    flex: 1,
  },
  header: {
    backgroundColor: THEME.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingVertical: THEME.spacing.lg,
    gap: THEME.spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    ...THEME.typography.titleSm,
    color: THEME.colors.primary,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  stepCounter: {
    ...THEME.typography.labelMd,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  progressTrack: {
    flexDirection: 'row',
    gap: THEME.spacing.xs,
  },
  progressSegment: {
    flex: 1,
    height: 6,
    borderRadius: THEME.radii.full,
    backgroundColor: THEME.colors.border,
  },
  progressSegmentActive: {
    backgroundColor: THEME.colors.primary,
  },
  scrollContent: {
    padding: THEME.spacing.pageMargin,
    paddingBottom: THEME.spacing.xl * 2,
    gap: THEME.spacing.md,
  },
  submitError: {
    ...THEME.typography.bodySm,
    color: THEME.colors.danger,
    backgroundColor: THEME.colors.dangerBg,
    padding: THEME.spacing.md,
    borderRadius: THEME.radii.default,
  },
  footer: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingVertical: THEME.spacing.md,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
  },
  backButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    ...THEME.typography.labelLg,
    color: THEME.colors.onSurface,
  },
  primaryButton: {
    flex: 2,
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonFull: {
    flex: 1,
  },
  primaryButtonText: {
    ...THEME.typography.labelLg,
    color: THEME.colors.onPrimary,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.6,
  },
});
