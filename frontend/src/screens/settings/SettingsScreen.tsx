import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ArrowLeft,
  ChevronRight,
  CloudDownload,
  CloudUpload,
  Download,
  RefreshCw,
  Upload,
} from 'lucide-react-native';

import { getAppSettings } from '../../config/settings';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import type { RootStackParamList } from '../../routes/types';
import { updateService } from '../../services/updateService';
import { useAppStore } from '../../store/useAppStore';
import { EditProfileModal } from './EditProfileModal';

interface SettingsRowProps {
  readonly label: string;
  readonly value?: string;
  readonly onPress?: () => void;
  readonly disabled?: boolean;
  readonly accent?: boolean;
  readonly rightIcon?: React.ReactNode;
}

function SettingsRow({
  label,
  value,
  onPress,
  disabled = false,
  accent = false,
  rightIcon,
}: SettingsRowProps): React.ReactElement {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : 'text'}
      disabled={disabled || !onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        pressed && onPress && !disabled && styles.rowPressed,
        disabled && styles.rowDisabled,
      ]}
    >
      <Text style={[styles.rowLabel, accent && styles.rowLabelAccent]}>{label}</Text>
      <View style={styles.rowRight}>
        {value ? <Text style={styles.rowValue}>{value}</Text> : null}
        {rightIcon ?? (onPress ? <ChevronRight size={16} color={THEME.colors.onSurfaceMuted} /> : null)}
      </View>
    </Pressable>
  );
}

export function SettingsScreen(): React.ReactElement {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const profile = useAppStore((state) => state.profile);
  const appSettings = getAppSettings();

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isCheckingOta, setIsCheckingOta] = useState(false);

  const handleCheckOta = async (): Promise<void> => {
    setIsCheckingOta(true);
    setStatusMessage(APP_STRINGS.settings.checkingOta);

    const res = await updateService.checkAndFetchUpdate();
    setIsCheckingOta(false);

    if (!res.ok) {
      setStatusMessage(res.error.message);
      return;
    }

    if (!res.data.enabled) {
      setStatusMessage(APP_STRINGS.settings.otaUnavailableDev);
      return;
    }

    if (res.data.isUpdateDownloaded) {
      setStatusMessage(APP_STRINGS.settings.otaDownloaded);
      await updateService.applyPendingUpdate();
      return;
    }

    setStatusMessage(APP_STRINGS.settings.otaUpToDate);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Pressable
          accessibilityLabel="Back"
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <ArrowLeft size={18} color={THEME.colors.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>{APP_STRINGS.screens.settingsTitle}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {statusMessage ? (
          <View style={styles.noticeBanner}>
            <Text style={styles.noticeText}>{statusMessage}</Text>
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{APP_STRINGS.settings.profileSection}</Text>
          <View style={styles.groupCard}>
            <SettingsRow
              label="Profile & Height"
              value={
                profile
                  ? `${profile.name ? `${profile.name} • ` : ''}${profile.heightCm} cm`
                  : undefined
              }
              onPress={profile ? () => setEditModalVisible(true) : undefined}
            />
            <View style={styles.separator} />
            <SettingsRow
              label="Daily Targets"
              value={
                profile
                  ? `${profile.calorieTarget} kcal • ${profile.proteinTargetG}g P`
                  : undefined
              }
              onPress={profile ? () => setEditModalVisible(true) : undefined}
            />
            <View style={styles.separator} />
            <SettingsRow
              label="Movement & Sleep"
              value={
                profile
                  ? `${profile.stepTarget} steps • ${profile.sleepTargetHours}h`
                  : undefined
              }
              onPress={profile ? () => setEditModalVisible(true) : undefined}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{APP_STRINGS.settings.databasesSection}</Text>
          <View style={styles.groupCard}>
            <SettingsRow
              label={APP_STRINGS.settings.manageSavedFoods}
              onPress={() => navigation.navigate('SavedFoods')}
            />
            <View style={styles.separator} />
            <SettingsRow
              label={APP_STRINGS.settings.manageMealTemplates}
              onPress={() => navigation.navigate('SavedMeals')}
            />
            <View style={styles.separator} />
            <SettingsRow
              label={APP_STRINGS.settings.exerciseLibrary}
              value={APP_STRINGS.settings.comingSoonPhase}
              disabled
            />
            <View style={styles.separator} />
            <SettingsRow
              label={APP_STRINGS.settings.trainingSplit}
              value={APP_STRINGS.settings.comingSoonPhase}
              disabled
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{APP_STRINGS.settings.localBackupSection}</Text>
          <View style={styles.groupCard}>
            <SettingsRow
              label={APP_STRINGS.settings.exportJson}
              value={APP_STRINGS.settings.comingSoonPhase}
              disabled
              rightIcon={<Download size={16} color={THEME.colors.onSurfaceMuted} />}
            />
            <View style={styles.separator} />
            <SettingsRow
              label={APP_STRINGS.settings.importJson}
              value={APP_STRINGS.settings.comingSoonPhase}
              disabled
              rightIcon={<Upload size={16} color={THEME.colors.onSurfaceMuted} />}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{APP_STRINGS.settings.cloudSyncSection}</Text>
          <Text style={styles.sectionNote}>{APP_STRINGS.settings.cloudSyncNote}</Text>
          <View style={styles.groupCard}>
            <SettingsRow
              label={APP_STRINGS.settings.signInRegister}
              value={APP_STRINGS.settings.comingSoonPhase}
              disabled
            />
            <View style={styles.separator} />
            <SettingsRow
              label={APP_STRINGS.settings.uploadBackup}
              disabled
              rightIcon={<CloudUpload size={16} color={THEME.colors.onSurfaceMuted} />}
            />
            <View style={styles.separator} />
            <SettingsRow
              label={APP_STRINGS.settings.restoreBackup}
              disabled
              rightIcon={<CloudDownload size={16} color={THEME.colors.onSurfaceMuted} />}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{APP_STRINGS.settings.updatesSection}</Text>
          <View style={styles.groupCard}>
            <SettingsRow
              label={APP_STRINGS.settings.currentVersion}
              value={`v${appSettings.appVersion} (${APP_STRINGS.settings.offlineModeLabel})`}
            />
            <View style={styles.separator} />
            <SettingsRow
              label={APP_STRINGS.settings.checkOtaUpdate}
              accent
              disabled={isCheckingOta}
              onPress={() => void handleCheckOta()}
              rightIcon={<RefreshCw size={16} color={THEME.colors.primary} />}
            />
          </View>
        </View>
      </ScrollView>

      {profile ? (
        <EditProfileModal
          visible={editModalVisible}
          profile={profile}
          onClose={() => setEditModalVisible(false)}
          onSaved={() => setStatusMessage(APP_STRINGS.settings.savedSuccess)}
        />
      ) : null}
    </SafeAreaView>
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
    gap: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingVertical: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...THEME.typography.headlineMd,
    color: THEME.colors.onSurface,
  },
  scrollContent: {
    padding: THEME.spacing.pageMargin,
    paddingBottom: THEME.spacing.xl * 2,
    gap: THEME.spacing.lg,
  },
  noticeBanner: {
    backgroundColor: THEME.colors.primaryTint,
    borderColor: THEME.colors.border,
    borderWidth: 1,
    borderRadius: THEME.radii.md,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm + 2,
  },
  noticeText: {
    ...THEME.typography.bodySm,
    color: THEME.colors.onPrimaryTint,
    fontWeight: '500',
  },
  section: {
    gap: THEME.spacing.xs,
  },
  sectionTitle: {
    ...THEME.typography.labelSm,
    color: THEME.colors.onSurfaceMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    paddingHorizontal: THEME.spacing.xs,
  },
  sectionNote: {
    ...THEME.typography.bodySm,
    color: THEME.colors.onSurfaceMuted,
    paddingHorizontal: THEME.spacing.xs,
    marginBottom: THEME.spacing.xs,
  },
  groupCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    gap: THEME.spacing.sm,
  },
  rowPressed: {
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  rowDisabled: {
    opacity: 0.55,
  },
  rowLabel: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurface,
  },
  rowLabelAccent: {
    color: THEME.colors.primary,
    fontWeight: '500',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
    flexShrink: 1,
  },
  rowValue: {
    ...THEME.typography.bodySm,
    ...THEME.tabularNums,
    color: THEME.colors.onSurfaceMuted,
  },
  separator: {
    height: 1,
    backgroundColor: THEME.colors.border,
  },
});
