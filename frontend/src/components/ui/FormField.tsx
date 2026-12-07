import React from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { THEME } from '../../config/theme';

interface FormFieldProps extends TextInputProps {
  readonly label: string;
  readonly error?: string;
  readonly hint?: string;
  readonly warningText?: string;
}

export function FormField({
  label,
  error,
  hint,
  warningText,
  style,
  ...inputProps
}: FormFieldProps): React.ReactElement {
  const hasError = Boolean(error);
  const hasWarning = !hasError && Boolean(warningText);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={THEME.colors.onSurfaceMuted}
        style={[
          styles.input,
          hasError && styles.inputError,
          hasWarning && styles.inputWarning,
          style,
        ]}
        {...inputProps}
      />
      {hasError ? <Text style={styles.errorText}>{error}</Text> : null}
      {hasWarning ? (
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>{warningText}</Text>
        </View>
      ) : null}
      {!hasError && !hasWarning && hint ? <Text style={styles.hintText}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: THEME.spacing.xs,
  },
  label: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onSurfaceMuted,
  },
  input: {
    ...THEME.typography.bodyMd,
    ...THEME.tabularNums,
    color: THEME.colors.onSurface,
    backgroundColor: THEME.colors.background,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm + 2,
  },
  inputError: {
    borderColor: THEME.colors.danger,
    backgroundColor: THEME.colors.dangerBg,
  },
  inputWarning: {
    borderColor: THEME.colors.statusWarning,
    backgroundColor: THEME.colors.statusWarningBg,
  },
  errorText: {
    ...THEME.typography.bodySm,
    color: THEME.colors.danger,
  },
  hintText: {
    ...THEME.typography.bodySm,
    color: THEME.colors.onSurfaceMuted,
  },
  warningBox: {
    backgroundColor: THEME.colors.statusWarningBg,
    borderRadius: THEME.radii.sm,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
  },
  warningText: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onStatusWarningBg,
  },
});
