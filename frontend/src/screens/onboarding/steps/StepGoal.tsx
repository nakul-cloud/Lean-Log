import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GOAL_OPTIONS } from '../../../config/constants';
import { APP_STRINGS } from '../../../config/strings';
import { THEME } from '../../../config/theme';
import type { OnboardingStepProps } from '../types';

export function StepGoal({ draft, onChange }: OnboardingStepProps): React.ReactElement {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{APP_STRINGS.onboarding.steps.goalTitle}</Text>
        <Text style={styles.subtitle}>{APP_STRINGS.onboarding.steps.goalSubtitle}</Text>
      </View>

      <View style={styles.list}>
        {GOAL_OPTIONS.map((goalKey) => {
          const isSelected = draft.goal === goalKey;
          return (
            <Pressable
              key={goalKey}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              onPress={() => onChange('goal', goalKey)}
              style={[styles.optionCard, isSelected && styles.optionCardSelected]}
            >
              <View style={[styles.radioDot, isSelected && styles.radioDotSelected]} />
              <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                {APP_STRINGS.labels.goals[goalKey]}
              </Text>
            </Pressable>
          );
        })}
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
  list: {
    gap: THEME.spacing.md,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.md,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
  },
  optionCardSelected: {
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.primaryTint,
  },
  radioDot: {
    width: 18,
    height: 18,
    borderRadius: THEME.radii.full,
    borderWidth: 2,
    borderColor: THEME.colors.onSurfaceMuted,
  },
  radioDotSelected: {
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.primary,
  },
  optionLabel: {
    ...THEME.typography.titleMd,
    color: THEME.colors.onSurface,
    flexShrink: 1,
  },
  optionLabelSelected: {
    color: THEME.colors.onPrimaryTint,
  },
});
