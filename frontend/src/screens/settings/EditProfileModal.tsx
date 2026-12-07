import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';

import { FormField } from '../../components/ui/FormField';
import { SegmentedToggle } from '../../components/ui/SegmentedToggle';
import {
  GOAL_OPTIONS,
  PROFILE_BOUNDS,
  SEX_OPTIONS,
  type GoalOption,
  type SexOption,
} from '../../config/constants';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { settingsController } from '../../controllers/settingsController';
import type { ProfileDTO } from '../../services/profileService';

interface EditProfileModalProps {
  readonly visible: boolean;
  readonly profile: ProfileDTO;
  readonly onClose: () => void;
  readonly onSaved: () => void;
}

interface EditProfileFormState {
  readonly name: string;
  readonly age: string;
  readonly sex: SexOption;
  readonly heightCm: string;
  readonly goal: GoalOption;
  readonly calorieTarget: string;
  readonly proteinTargetG: string;
  readonly stepTarget: string;
  readonly sleepTargetHours: string;
  readonly trainingDaysPerWeek: string;
}

function toFormState(profile: ProfileDTO): EditProfileFormState {
  return {
    name: profile.name ?? '',
    age: String(profile.age),
    sex: profile.sex,
    heightCm: String(profile.heightCm),
    goal: profile.goal,
    calorieTarget: String(profile.calorieTarget),
    proteinTargetG: String(profile.proteinTargetG),
    stepTarget: String(profile.stepTarget),
    sleepTargetHours: String(profile.sleepTargetHours),
    trainingDaysPerWeek: String(profile.trainingDaysPerWeek),
  };
}

export function EditProfileModal({
  visible,
  profile,
  onClose,
  onSaved,
}: EditProfileModalProps): React.ReactElement {
  const [form, setForm] = useState<EditProfileFormState>(() => toFormState(profile));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setForm(toFormState(profile));
      setErrors({});
      setGeneralError(null);
    }
  }, [visible, profile]);

  const updateField = <K extends keyof EditProfileFormState>(
    key: K,
    value: EditProfileFormState[K]
  ): void => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (generalError) setGeneralError(null);
  };

  const handleSave = async (): Promise<void> => {
    setIsSaving(true);
    setGeneralError(null);

    const response = await settingsController.updateProfile({
      name: form.name.trim() || null,
      age: Number(form.age),
      sex: form.sex,
      heightCm: Number(form.heightCm),
      goal: form.goal,
      calorieTarget: Number(form.calorieTarget),
      calorieTargetMin: profile.calorieTargetMin,
      calorieTargetMax: profile.calorieTargetMax,
      proteinTargetG: Number(form.proteinTargetG),
      stepTarget: Number(form.stepTarget),
      sleepTargetHours: Number(form.sleepTargetHours),
      trainingDaysPerWeek: Number(form.trainingDaysPerWeek),
      estimatedMaintenanceKcal: profile.estimatedMaintenanceKcal,
      observedMaintenanceKcal: profile.observedMaintenanceKcal,
      reviewIntervalDays: profile.reviewIntervalDays || PROFILE_BOUNDS.DEFAULT_REVIEW_INTERVAL_DAYS,
    });

    setIsSaving(false);

    if (!response.ok) {
      if (response.error.fieldErrors) {
        setErrors(response.error.fieldErrors);
      }
      setGeneralError(response.error.message);
      return;
    }

    onSaved();
    onClose();
  };

  const sexOptions = SEX_OPTIONS.map((value) => ({
    value,
    label: APP_STRINGS.labels.sexes[value],
  }));

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{APP_STRINGS.settings.editProfileTitle}</Text>
          <Pressable
            accessibilityLabel="Close"
            accessibilityRole="button"
            hitSlop={8}
            onPress={onClose}
            style={styles.closeButton}
          >
            <X size={18} color={THEME.colors.onSurface} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <FormField
              label={APP_STRINGS.onboarding.steps.nameLabel}
              value={form.name}
              onChangeText={(text) => updateField('name', text)}
              error={errors.name}
            />
            <View style={styles.row}>
              <View style={styles.half}>
                <FormField
                  label={APP_STRINGS.onboarding.steps.ageLabel}
                  keyboardType="number-pad"
                  value={form.age}
                  onChangeText={(text) => updateField('age', text)}
                  error={errors.age}
                />
              </View>
              <View style={styles.half}>
                <FormField
                  label={APP_STRINGS.onboarding.steps.heightLabel}
                  keyboardType="decimal-pad"
                  value={form.heightCm}
                  onChangeText={(text) => updateField('heightCm', text)}
                  error={errors.heightCm}
                />
              </View>
            </View>
            <SegmentedToggle
              label={APP_STRINGS.onboarding.steps.sexLabel}
              options={sexOptions}
              value={form.sex}
              onChange={(nextSex) => updateField('sex', nextSex)}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionLabel}>{APP_STRINGS.onboarding.steps.goalTitle}</Text>
            <View style={styles.goalList}>
              {GOAL_OPTIONS.map((goalKey) => {
                const selected = form.goal === goalKey;
                return (
                  <Pressable
                    key={goalKey}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    onPress={() => updateField('goal', goalKey)}
                    style={[styles.goalChip, selected && styles.goalChipSelected]}
                  >
                    <Text style={[styles.goalText, selected && styles.goalTextSelected]}>
                      {APP_STRINGS.labels.goals[goalKey]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.row}>
              <View style={styles.half}>
                <FormField
                  label={APP_STRINGS.onboarding.steps.calorieLabel}
                  keyboardType="number-pad"
                  value={form.calorieTarget}
                  onChangeText={(text) => updateField('calorieTarget', text)}
                  error={errors.calorieTarget}
                />
              </View>
              <View style={styles.half}>
                <FormField
                  label={APP_STRINGS.onboarding.steps.proteinLabel}
                  keyboardType="number-pad"
                  value={form.proteinTargetG}
                  onChangeText={(text) => updateField('proteinTargetG', text)}
                  error={errors.proteinTargetG}
                />
              </View>
            </View>

            <FormField
              label={APP_STRINGS.onboarding.steps.stepsLabel}
              keyboardType="number-pad"
              value={form.stepTarget}
              onChangeText={(text) => updateField('stepTarget', text)}
              error={errors.stepTarget}
            />

            <View style={styles.row}>
              <View style={styles.half}>
                <FormField
                  label={APP_STRINGS.onboarding.steps.sleepLabel}
                  keyboardType="decimal-pad"
                  value={form.sleepTargetHours}
                  onChangeText={(text) => updateField('sleepTargetHours', text)}
                  error={errors.sleepTargetHours}
                />
              </View>
              <View style={styles.half}>
                <FormField
                  label={APP_STRINGS.onboarding.steps.trainingDaysLabel}
                  keyboardType="number-pad"
                  value={form.trainingDaysPerWeek}
                  onChangeText={(text) => updateField('trainingDaysPerWeek', text)}
                  error={errors.trainingDaysPerWeek}
                />
              </View>
            </View>
          </View>

          {generalError ? <Text style={styles.errorBanner}>{generalError}</Text> : null}
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            disabled={isSaving}
            onPress={() => void handleSave()}
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.pressed,
              isSaving && styles.disabled,
            ]}
          >
            <Text style={styles.saveButtonText}>
              {isSaving ? APP_STRINGS.onboarding.saving : APP_STRINGS.settings.saveChanges}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingVertical: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  headerTitle: {
    ...THEME.typography.headlineMd,
    color: THEME.colors.onSurface,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: THEME.spacing.pageMargin,
    gap: THEME.spacing.md,
    paddingBottom: THEME.spacing.xl,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
  },
  sectionLabel: {
    ...THEME.typography.labelMd,
    color: THEME.colors.onSurfaceMuted,
  },
  goalList: {
    gap: THEME.spacing.sm,
  },
  goalChip: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radii.default,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm + 2,
    backgroundColor: THEME.colors.background,
  },
  goalChipSelected: {
    borderColor: THEME.colors.primary,
    backgroundColor: THEME.colors.primaryTint,
  },
  goalText: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurface,
  },
  goalTextSelected: {
    color: THEME.colors.onPrimaryTint,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
  },
  half: {
    flex: 1,
  },
  errorBanner: {
    ...THEME.typography.bodySm,
    color: THEME.colors.danger,
    backgroundColor: THEME.colors.dangerBg,
    padding: THEME.spacing.md,
    borderRadius: THEME.radii.default,
  },
  footer: {
    padding: THEME.spacing.pageMargin,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
  },
  saveButton: {
    backgroundColor: THEME.colors.primary,
    borderRadius: THEME.radii.default,
    paddingVertical: THEME.spacing.md,
    alignItems: 'center',
  },
  saveButtonText: {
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
