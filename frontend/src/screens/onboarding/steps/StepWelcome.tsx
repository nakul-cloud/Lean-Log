import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField } from '../../../components/ui/FormField';
import { APP_STRINGS } from '../../../config/strings';
import { THEME } from '../../../config/theme';
import type { OnboardingStepProps } from '../types';

export function StepWelcome({ draft, errors, onChange }: OnboardingStepProps): React.ReactElement {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{APP_STRINGS.onboarding.steps.welcomeTitle}</Text>
        <Text style={styles.subtitle}>{APP_STRINGS.onboarding.steps.welcomeSubtitle}</Text>
      </View>

      <View style={styles.card}>
        <FormField
          label={APP_STRINGS.onboarding.steps.nameLabel}
          placeholder={APP_STRINGS.onboarding.steps.namePlaceholder}
          value={draft.name}
          onChangeText={(text) => onChange('name', text)}
          error={errors.name}
          autoCapitalize="words"
          returnKeyType="done"
        />
        <Text style={styles.privacyNote}>{APP_STRINGS.onboarding.privacyNotice}</Text>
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
  privacyNote: {
    ...THEME.typography.bodySm,
    color: THEME.colors.onSurfaceSubtle,
    backgroundColor: THEME.colors.surfaceSubtle,
    padding: THEME.spacing.md,
    borderRadius: THEME.radii.sm,
  },
});
