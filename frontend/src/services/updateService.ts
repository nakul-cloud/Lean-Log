import * as Updates from 'expo-updates';

import { getAppSettings } from '../config/settings';
import { UpdateError } from '../exceptions/customExceptions';
import { logger } from '../utils/logger';
import { executeSafe, type ServiceResponse } from '../utils/responseUtils';

export interface OtaCheckResult {
  readonly enabled: boolean;
  readonly isUpdateAvailable: boolean;
  readonly isUpdateDownloaded: boolean;
  readonly updateId: string | null;
}

/**
 * Over-The-Air (OTA) update service built on expo-updates.
 * Safely no-ops in local development / Expo Go where Updates.isEnabled is false.
 */
export const updateService = {
  isOtaActive(): boolean {
    const settings = getAppSettings();
    return settings.otaEnabled && Updates.isEnabled;
  },

  getCurrentUpdateInfo(): {
    isEmbeddedLaunch: boolean;
    updateId: string | null;
    channel: string | null;
    runtimeVersion: string | null;
  } {
    return {
      isEmbeddedLaunch: Updates.isEmbeddedLaunch,
      updateId: Updates.updateId ?? null,
      channel: Updates.channel ?? null,
      runtimeVersion: Updates.runtimeVersion ?? null,
    };
  },

  async checkAndFetchUpdate(): Promise<ServiceResponse<OtaCheckResult>> {
    return executeSafe<OtaCheckResult>('updateService.checkAndFetchUpdate', async () => {
      if (!this.isOtaActive()) {
        logger.debug('OTA updates disabled or running in development/Expo Go');
        return {
          enabled: false,
          isUpdateAvailable: false,
          isUpdateDownloaded: false,
          updateId: Updates.updateId ?? null,
        };
      }

      const checkResult = await Updates.checkForUpdateAsync();
      if (!checkResult.isAvailable) {
        return {
          enabled: true,
          isUpdateAvailable: false,
          isUpdateDownloaded: false,
          updateId: Updates.updateId ?? null,
        };
      }

      const fetchResult = await Updates.fetchUpdateAsync();
      return {
        enabled: true,
        isUpdateAvailable: true,
        isUpdateDownloaded: !fetchResult.isRollBackToEmbedded && Boolean(fetchResult.manifest),
        updateId: fetchResult.manifest?.id ?? null,
      };
    });
  },

  async applyPendingUpdate(): Promise<ServiceResponse<void>> {
    return executeSafe<void>('updateService.applyPendingUpdate', async () => {
      if (!this.isOtaActive()) {
        throw new UpdateError('OTA reload is unavailable in development mode.');
      }
      await Updates.reloadAsync();
    });
  },
};
