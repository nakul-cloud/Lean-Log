import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField } from '../../../components/ui/FormField';
import { APP_STRINGS } from '../../../config/strings';
import { THEME } from '../../../config/theme';
import type { OnboardingStepProps } from '../types';

export function StepActivityTargets({
  draft,
  errors,
  onChange,
}: OnboardingStepProps): React.ReactElement {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{APP_STRINGS.onboarding.steps.activityTitle}</Text>
        <Text style={styles.subtitle}>{APP_STRINGS.onboarding.steps.activitySubtitle}</Text>
      </View>

      <View style={styles.card}>
        <FormField
          label={APP_STRINGS.onboarding.steps.stepsLabel}
          keyboardType="number-pad"
          value={draft.stepTarget}
          onChangeText={(text) => onChange('stepTarget', text)}
          error={errors.stepTarget}
          placeholder="8000"
        />

        <View style={styles.row}>
          <View style={styles.half}>
            <FormField
              label={APP_STRINGS.onboarding.steps.sleepLabel}
              keyboardType="decimal-pad"
              value={draft.sleepTargetHours}
              onChangeText={(text) => onChange('sleepTargetHours', text)}
              error={errors.sleepTargetHours}
              placeholder="8"
            />
          </View>
          <View style={styles.half}>
            <FormField
              label={APP_STRINGS.onboarding.steps.trainingDaysLabel}
              keyboardType="number-pad"
              value={draft.trainingDaysPerWeek}
              onChangeText={(text) => onChange('trainingDaysPerWeek', text)}
              error={errors.trainingDaysPerWeek}
              placeholder="5"
            />
          </View>
        </View>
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
  row: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
  },
  half: {
    flex: 1,
  },
});
