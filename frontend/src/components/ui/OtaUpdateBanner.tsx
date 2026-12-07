import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Updates from 'expo-updates';
import { Download, X } from 'lucide-react-native';

import { getAppSettings } from '../../config/settings';
import { APP_STRINGS } from '../../config/strings';
import { THEME } from '../../config/theme';
import { updateService } from '../../services/updateService';
import { logger } from '../../utils/logger';

/**
 * Non-blocking, dismissible OTA update banner.
 * Appears only when an OTA update has been downloaded and is pending app reload.
 */
export function OtaUpdateBanner(): React.ReactElement | null {
  const { isUpdateAvailable, isUpdatePending } = Updates.useUpdates();
  const [dismissed, setDismissed] = useState(false);
  const [downloadedUpdate, setDownloadedUpdate] = useState(false);

  useEffect(() => {
    const settings = getAppSettings();
    if (!settings.otaEnabled || !settings.otaCheckOnLaunch || !updateService.isOtaActive()) {
      return;
    }

    let isMounted = true;
    void updateService.checkAndFetchUpdate().then((result) => {
      if (isMounted && result.ok && result.data.isUpdateDownloaded) {
        setDownloadedUpdate(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const showBanner = !dismissed && (isUpdatePending || downloadedUpdate || isUpdateAvailable);
  if (!showBanner) {
    return null;
  }

  const handleApply = async (): Promise<void> => {
    const res = await updateService.applyPendingUpdate();
    if (!res.ok) {
      logger.warn('Failed to apply OTA update', res.error);
    }
  };

  return (
    <View style={styles.container} accessibilityRole="alert">
      <Pressable style={styles.actionArea} onPress={handleApply}>
        <Download size={16} color={THEME.colors.onInfoBg} />
        <Text style={styles.text} numberOfLines={1}>
          {isUpdatePending || downloadedUpdate
            ? APP_STRINGS.ota.updateReady
            : APP_STRINGS.ota.downloading}
        </Text>
      </Pressable>
      <Pressable
        accessibilityLabel={APP_STRINGS.ota.dismissLabel}
        accessibilityRole="button"
        hitSlop={8}
        onPress={() => setDismissed(true)}
      >
        <X size={16} color={THEME.colors.onInfoBg} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: THEME.colors.infoBg,
    borderColor: THEME.colors.border,
    borderWidth: 1,
    borderRadius: THEME.radii.md,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm + 2,
    marginHorizontal: THEME.spacing.pageMargin,
    marginTop: THEME.spacing.sm,
    gap: THEME.spacing.sm,
  },
  actionArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm,
  },
  text: {
    ...THEME.typography.bodySm,
    fontWeight: '500',
    color: THEME.colors.onInfoBg,
    flexShrink: 1,
  },
});
