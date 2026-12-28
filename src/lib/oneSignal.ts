import { Capacitor } from '@capacitor/core';
import OneSignal from '@onesignal/capacitor-plugin';

/**
 * OneSignal Push Notification integration for Yaqeen / يقين (`studio.yaqeen.app`).
 *
 * IMPORTANT:
 * Replace the placeholder below with your real OneSignal App ID after linking
 * Firebase Cloud Messaging (`android/app/google-services.json`) in OneSignal.
 * While `ONESIGNAL_APP_ID` stays on the placeholder value, initialization is
 * safely skipped and on-device local notifications continue working normally.
 */
export const ONESIGNAL_APP_ID: string = 'PUT_YOUR_ONESIGNAL_APP_ID_HERE';

let oneSignalInitialized = false;

export function isOneSignalConfigured(): boolean {
  return (
    Boolean(ONESIGNAL_APP_ID) &&
    ONESIGNAL_APP_ID !== 'PUT_YOUR_ONESIGNAL_APP_ID_HERE' &&
    ONESIGNAL_APP_ID.trim().length > 10
  );
}

/**
 * Safely initializes `@onesignal/capacitor-plugin` on native Android/iOS when a
 * real App ID is configured. Safe no-op on Web/PWA or while placeholder is set.
 */
export async function initOneSignalIfConfigured(): Promise<{
  initialized: boolean;
  reason?: string;
}> {
  if (!isOneSignalConfigured()) {
    return {
      initialized: false,
      reason: 'لم يتم ضبط ONESIGNAL_APP_ID بعد (ما زال على القيمة الافتراضية).',
    };
  }

  let isNative = false;
  try {
    isNative = Boolean(Capacitor.isNativePlatform());
  } catch {
    isNative = false;
  }

  if (!isNative) {
    return { initialized: false, reason: 'OneSignal مخصص لتطبيق الهاتف الأصلي فقط.' };
  }

  try {
    if (!oneSignalInitialized) {
      await OneSignal.initialize(ONESIGNAL_APP_ID.trim());
      oneSignalInitialized = true;
    }
    await OneSignal.Notifications.requestPermission(false);
    return { initialized: true };
  } catch (err) {
    return {
      initialized: false,
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}
