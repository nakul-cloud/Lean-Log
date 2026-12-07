import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Settings as SettingsIcon, ArrowLeft } from 'lucide-react-native';

import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import type { RootStackParamList } from '../../routes/types';
import { OtaUpdateBanner } from './OtaUpdateBanner';

interface PlaceholderScreenShellProps {
  readonly title: string;
  readonly description: string;
  readonly showSettingsButton?: boolean;
  readonly showBackButton?: boolean;
}

/**
 * Reusable Phase 1 screen shell adhering to the LeanLog design system.
 * Keeps header navigation, OTA banner, and safe-area framing consistent without duplication.
 */
export function PlaceholderScreenShell({
  title,
  description,
  showSettingsButton = true,
  showBackButton = false,
}: PlaceholderScreenShellProps): React.ReactElement {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {showBackButton ? (
            <Pressable
              accessibilityLabel="Go back"
              accessibilityRole="button"
              hitSlop={8}
              onPress={() => navigation.goBack()}
              style={styles.iconButton}
            >
              <ArrowLeft size={18} color={THEME.colors.onSurface} />
            </Pressable>
          ) : (
            <>
              <Text style={styles.brand}>{APP_STRINGS.brandName}</Text>
              <Text style={styles.divider}>|</Text>
            </>
          )}
          <Text style={styles.headerTitle}>{title}</Text>
        </View>

        {showSettingsButton ? (
          <Pressable
            accessibilityLabel={APP_STRINGS.screens.settingsTitle}
            accessibilityRole="button"
            onPress={() => navigation.navigate('Settings')}
            style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
          >
            <SettingsIcon size={18} color={THEME.colors.onSurfaceMuted} />
          </Pressable>
        ) : null}
      </View>

      <OtaUpdateBanner />

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{APP_STRINGS.placeholders.phaseReadyBadge}</Text>
          </View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardBody}>{description}</Text>
        </View>
      </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: THEME.spacing.pageMargin,
    paddingVertical: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
  },
  brand: {
    ...THEME.typography.titleSm,
    color: THEME.colors.primary,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  divider: {
    color: THEME.colors.border,
    fontSize: 16,
  },
  headerTitle: {
    ...THEME.typography.titleMd,
    color: THEME.colors.onSurface,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonPressed: {
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  content: {
    flex: 1,
    padding: THEME.spacing.pageMargin,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    gap: THEME.spacing.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: THEME.colors.primaryTint,
    paddingHorizontal: THEME.spacing.sm + 2,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.radii.full,
  },
  badgeText: {
    ...THEME.typography.labelSm,
    color: THEME.colors.onPrimaryTint,
  },
  cardTitle: {
    ...THEME.typography.headlineMd,
    color: THEME.colors.onSurface,
  },
  cardBody: {
    ...THEME.typography.bodyMd,
    color: THEME.colors.onSurfaceSubtle,
  },
});
