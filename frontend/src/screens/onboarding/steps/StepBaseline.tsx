import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField } from '../../../components/ui/FormField';
import { SegmentedToggle } from '../../../components/ui/SegmentedToggle';
import { SEX_OPTIONS } from '../../../config/constants';
import { APP_STRINGS } from '../../../config/strings';
import { THEME } from '../../../config/theme';
import type { OnboardingStepProps } from '../types';

export function StepBaseline({ draft, errors, onChange }: OnboardingStepProps): React.ReactElement {
  const sexOptions = SEX_OPTIONS.map((value) => ({
    value,
    label: APP_STRINGS.labels.sexes[value],
  }));

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{APP_STRINGS.onboarding.steps.baselineTitle}</Text>
        <Text style={styles.subtitle}>{APP_STRINGS.onboarding.steps.baselineSubtitle}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.half}>
            <FormField
              label={APP_STRINGS.onboarding.steps.ageLabel}
              keyboardType="number-pad"
              value={draft.age}
              onChangeText={(text) => onChange('age', text)}
              error={errors.age}
              placeholder="24"
            />
          </View>
          <View style={styles.half}>
            <FormField
              label={APP_STRINGS.onboarding.steps.heightLabel}
              keyboardType="decimal-pad"
              value={draft.heightCm}
              onChangeText={(text) => onChange('heightCm', text)}
              error={errors.heightCm}
              placeholder="165"
            />
          </View>
        </View>

        <SegmentedToggle
          label={APP_STRINGS.onboarding.steps.sexLabel}
          options={sexOptions}
          value={draft.sex}
          onChange={(nextSex) => onChange('sex', nextSex)}
        />

        <View style={styles.row}>
          <View style={styles.half}>
            <FormField
              label={APP_STRINGS.onboarding.steps.weightLabel}
              keyboardType="decimal-pad"
              value={draft.initialWeightKg}
              onChangeText={(text) => onChange('initialWeightKg', text)}
              error={errors.initialWeightKg}
              placeholder="70.0"
            />
          </View>
          <View style={styles.half}>
            <FormField
              label={APP_STRINGS.onboarding.steps.waistLabel}
              keyboardType="decimal-pad"
              value={draft.initialWaistCm}
              onChangeText={(text) => onChange('initialWaistCm', text)}
              error={errors.initialWaistCm}
              placeholder="88.0"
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
