import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField } from '../../../components/ui/FormField';
import { APP_STRINGS } from '../../../config/strings';
import { THEME } from '../../../config/theme';
import type { OnboardingStepProps } from '../types';

const LOW_CALORIE_GUIDANCE_THRESHOLD = 1200;

export function StepNutritionTargets({
  draft,
  errors,
  onChange,
}: OnboardingStepProps): React.ReactElement {
  const parsedCalories = Number(draft.calorieTarget);
  const showLowCalorieGuidance =
    draft.calorieTarget.trim() !== '' &&
    Number.isFinite(parsedCalories) &&
    parsedCalories > 0 &&
    parsedCalories < LOW_CALORIE_GUIDANCE_THRESHOLD;

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{APP_STRINGS.onboarding.steps.nutritionTitle}</Text>
        <Text style={styles.subtitle}>{APP_STRINGS.onboarding.steps.nutritionSubtitle}</Text>
      </View>

      <View style={styles.card}>
        <FormField
          label={APP_STRINGS.onboarding.steps.calorieLabel}
          keyboardType="number-pad"
          value={draft.calorieTarget}
          onChangeText={(text) => onChange('calorieTarget', text)}
          error={errors.calorieTarget}
          warningText={
            showLowCalorieGuidance ? APP_STRINGS.onboarding.steps.lowCalorieGuidance : undefined
          }
          placeholder="1800"
        />

        <FormField
          label={APP_STRINGS.onboarding.steps.proteinLabel}
          keyboardType="number-pad"
          value={draft.proteinTargetG}
          onChangeText={(text) => onChange('proteinTargetG', text)}
          error={errors.proteinTargetG}
          placeholder="115"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: THEME.spacing.lg,
  },
  title: {
    ...THEME.typography.headlineLg,
    color: THEME.colors.onSurface,
  },
  subtitle: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurfaceMuted,
    marginTop: THEME.spacing.xs,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
  },
});
