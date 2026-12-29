import { Capacitor } from '@capacitor/core';
import OneSignal from '@onesignal/capacitor-plugin';
import type { CalculationMethodId, CityInfo, NotificationSettings } from '../types';
import { resolveCityTimezone } from '../utils/prayerTimes';

/**
 * OneSignal Push Notification integration for Yaqeen / يقين (`studio.yaqeen.app`).
 * Paired with Firebase Cloud Messaging (FCM) on Android via `android/app/google-services.json`.
 */
export const ONESIGNAL_APP_ID: string = '6f4d8e5a-5d91-41d5-b936-a90d0794d3db';

type WebOneSignalInstance = {
  User?: {
    addTags?: (tags: Record<string, string>) => Promise<void> | void;
    PushSubscription?: {
      id?: string | null;
      optedIn?: boolean;
      optIn?: () => Promise<void> | void;
      addEventListener?: (
        event: 'change',
        listener: (ev: { current?: { id?: string | null; optedIn?: boolean } }) => void
      ) => void;
    };
  };
  Notifications?: {
    permission?: boolean;
    requestPermission?: () => Promise<boolean | void> | void;
  };
};

declare global {
  interface Window {
    OneSignal?: WebOneSignalInstance;
    OneSignalDeferred?: Array<(os: WebOneSignalInstance) => Promise<void> | void>;
  }
}

let oneSignalInitialized = false;
let listenersAttached = false;
let webListenersAttached = false;
let latestPendingTags: Record<string, string> | null = null;
let tagSyncChain: Promise<void> = Promise.resolve();

function isNativePlatform(): boolean {
  try {
    return Boolean(Capacitor.isNativePlatform());
  } catch {
    return false;
  }
}

function getAppPlatform(): 'android' | 'ios' | 'web' {
  try {
    const p = Capacitor.getPlatform();
    if (p === 'android') return 'android';
    if (p === 'ios') return 'ios';
    return 'web';
  } catch {
    return 'web';
  }
}

function resolveOneSignalApiUrl(pathname: string): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    typeof import.meta.env?.VITE_API_BASE_URL === 'string'
      ? import.meta.env.VITE_API_BASE_URL.trim().replace(/\/+$/, '')
      : '';
  if (envBase && /^https:\/\//i.test(envBase)) {
    return `${envBase}${pathname}`;
  }
  if (isNativePlatform()) {
    return `https://yaqeen-service-2691.ai.studio${pathname}`;
  }
  return pathname;
}

export function isOneSignalConfigured(): boolean {
  return (
    Boolean(ONESIGNAL_APP_ID) &&
    ONESIGNAL_APP_ID !== 'PUT_YOUR_ONESIGNAL_APP_ID_HERE' &&
    ONESIGNAL_APP_ID.trim().length > 10
  );
}

function attachNativeListenersOnce(): void {
  if (listenersAttached || !isNativePlatform()) return;
  listenersAttached = true;
  try {
    OneSignal.User.pushSubscription.addEventListener('change', (ev) => {
      if (ev?.current?.id && latestPendingTags) {
        void OneSignal.User.addTags(latestPendingTags).catch(() => undefined);
      }
    });
    OneSignal.Notifications.addEventListener('permissionChange', (granted) => {
      if (granted) {
        void OneSignal.User.pushSubscription.optIn().catch(() => undefined);
        if (latestPendingTags) {
          void OneSignal.User.addTags(latestPendingTags).catch(() => undefined);
        }
      }
    });
  } catch {
    listenersAttached = false;
  }
}

function attachWebListenersOnce(os: WebOneSignalInstance): void {
  if (webListenersAttached || isNativePlatform()) return;
  if (typeof os.User?.PushSubscription?.addEventListener !== 'function') return;
  webListenersAttached = true;
  try {
    os.User.PushSubscription.addEventListener('change', (ev) => {
      const subId = ev?.current?.id;
      const optedIn = ev?.current?.optedIn;
      if (subId && optedIn !== false && latestPendingTags) {
        if (os.User?.addTags) {
          void Promise.resolve(os.User.addTags(latestPendingTags)).catch(() => undefined);
        }
        registerOneSignalScheduleOnServer(subId, latestPendingTags);
      }
    });
  } catch {
    webListenersAttached = false;
  }
}

/**
 * Safely initializes `@onesignal/capacitor-plugin` on native Android/iOS using
 * the configured OneSignal App ID. On Web/PWA, `index.html` initializes OneSignal Web SDK v16.
 */
export async function initOneSignalIfConfigured(opts?: {
  requestPermission?: boolean;
}): Promise<{
  initialized: boolean;
  permissionGranted?: boolean;
  subscriptionId?: string | null;
  reason?: string;
}> {
  if (!isOneSignalConfigured()) {
    return {
      initialized: false,
      reason: 'لم يتم ضبط ONESIGNAL_APP_ID بعد.',
    };
  }

  if (!isNativePlatform()) {
    return { initialized: false, reason: 'Web SDK يتم تهيئته عبر index.html.' };
  }

  try {
    if (!oneSignalInitialized) {
      await OneSignal.initialize(ONESIGNAL_APP_ID.trim());
      oneSignalInitialized = true;
      attachNativeListenersOnce();
    }

    let permissionGranted = await OneSignal.Notifications.hasPermission().catch(() => false);
    if (opts?.requestPermission && !permissionGranted) {
      permissionGranted = await OneSignal.Notifications.requestPermission(true).catch(() => false);
    }
    if (permissionGranted) {
      await OneSignal.User.pushSubscription.optIn().catch(() => undefined);
    }

    const subscriptionId = await OneSignal.User.pushSubscription
      .getIdAsync()
      .catch(() => null);

    return { initialized: true, permissionGranted, subscriptionId };
  } catch (err) {
    return {
      initialized: false,
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

/**
 * Requests Android `POST_NOTIFICATIONS` / iOS push permission via OneSignal SDK
 * and opts the push subscription in once granted.
 */
export async function requestOneSignalPermission(): Promise<boolean> {
  if (!isOneSignalConfigured()) return false;

  if (isNativePlatform()) {
    try {
      if (!oneSignalInitialized) {
        await OneSignal.initialize(ONESIGNAL_APP_ID.trim());
        oneSignalInitialized = true;
        attachNativeListenersOnce();
      }
      const already = await OneSignal.Notifications.hasPermission().catch(() => false);
      const granted = already
        ? true
        : await OneSignal.Notifications.requestPermission(true).catch(() => false);
      if (granted) {
        await OneSignal.User.pushSubscription.optIn().catch(() => undefined);
        if (latestPendingTags) {
          await OneSignal.User.addTags(latestPendingTags).catch(() => undefined);
        }
      }
      return granted;
    } catch {
      return false;
    }
  }

  return await new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (val: boolean) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };
    const timer = typeof window !== 'undefined' ? window.setTimeout(() => finish(false), 10_000) : null;
    try {
      if (typeof window !== 'undefined' && Array.isArray(window.OneSignalDeferred)) {
        window.OneSignalDeferred.push(async (os) => {
          try {
            attachWebListenersOnce(os);
            if (os.Notifications?.requestPermission) {
              await os.Notifications.requestPermission();
            }
            const granted = Boolean(os.Notifications?.permission);
            if (granted && os.User?.PushSubscription?.optIn) {
              await os.User.PushSubscription.optIn();
            }
            if (granted && latestPendingTags && os.User?.addTags) {
              await os.User.addTags(latestPendingTags);
            }
            if (granted && latestPendingTags) {
              const subId = os.User?.PushSubscription?.id;
              const optedIn = os.User?.PushSubscription?.optedIn;
              if (subId && optedIn !== false) {
                registerOneSignalScheduleOnServer(subId, latestPendingTags);
              }
            }
            if (timer !== null) window.clearTimeout(timer);
            finish(granted);
          } catch {
            if (timer !== null) window.clearTimeout(timer);
            finish(false);
          }
        });
      } else {
        if (timer !== null) window.clearTimeout(timer);
        finish(false);
      }
    } catch {
      if (timer !== null) window.clearTimeout(timer);
      finish(false);
    }
  });
}

/**
 * Builds a flat string-only tag dictionary (< 55 tags, safely under OneSignal's limit)
 * covering all user notification preferences, schedules, and city metadata so the server
 * can target scheduled pushes accurately even when the app is completely closed.
 */
export function buildOneSignalTags(
  settings: NotificationSettings,
  city: CityInfo,
  methodId: CalculationMethodId
): Record<string, string> {
  const tz = resolveCityTimezone(city) || '';
  const b = (v: boolean | undefined) => (v ? 'true' : 'false');
  const n = (v: number | undefined, fallback: number) =>
    Number.isFinite(v) ? String(v) : String(fallback);
  const t = (v: string | undefined, fallback: string) =>
    typeof v === 'string' && /^\d{2}:\d{2}$/.test(v) ? v : fallback;

  return {
    app_platform: getAppPlatform(),
    master_enabled: b(settings.masterEnabled),
    sound_enabled: b(settings.soundEnabled),

    city_id: String(city.id || 'cairo').slice(0, 48),
    city_name: String(city.name || 'القاهرة').slice(0, 64),
    city_lat: String(Number(city.lat).toFixed(4)),
    city_lng: String(Number(city.lng).toFixed(4)),
    city_tz: tz.slice(0, 64),
    city_tz_offset: String(Number.isFinite(city.timezoneOffset) ? city.timezoneOffset : 2),
    method_id: String(methodId || city.method || 'egypt'),

    prayers_fajr: b(settings.prayersEnabled?.fajr),
    prayers_dhuhr: b(settings.prayersEnabled?.dhuhr),
    prayers_asr: b(settings.prayersEnabled?.asr),
    prayers_maghrib: b(settings.prayersEnabled?.maghrib),
    prayers_isha: b(settings.prayersEnabled?.isha),
    prayer_lead_min: n(settings.prayerLeadMinutes, 0),
    ten_min_reminder: b(settings.tenMinReminderEnabled ?? true),
    adhan_auto_play: b(settings.adhanAutoPlay),
    adhan_voice_id: String(settings.adhanVoiceId || 'makkah'),
    adhan_special_fajr: b(settings.adhanUseSpecialFajr),

    nafahat_enabled: b(settings.nafahatEnabled),
    nafahat_hours: n(settings.nafahatIntervalHours, 5),

    morning_adhkar_enabled: b(settings.morningAdhkarEnabled),
    morning_adhkar_time: t(settings.morningAdhkarTime, '07:00'),
    evening_adhkar_enabled: b(settings.eveningAdhkarEnabled),
    evening_adhkar_time: t(settings.eveningAdhkarTime, '17:30'),

    wird_enabled: b(settings.wirdReminderEnabled),
    wird_time: t(settings.wirdReminderTime, '21:00'),
    qiyam_enabled: b(settings.qiyamEnabled),
    qiyam_time: t(settings.qiyamTime, '03:00'),

    salawat_enabled: b(settings.salawatEnabled),
    salawat_interval: n(settings.salawatIntervalMinutes, 30),
    salawat_start_hour: n(settings.salawatStartHour, 7),
    salawat_end_hour: n(settings.salawatEndHour, 23),

    istighfar_enabled: b(settings.istighfarEnabled),
    istighfar_interval: n(settings.istighfarIntervalMinutes, 60),

    dhikr_enabled: b(settings.dhikrEnabled ?? true),
    dhikr_interval: n(settings.dhikrIntervalMinutes ?? settings.salawatIntervalMinutes, 30),
    dhikr_start_hour: n(settings.dhikrStartHour ?? settings.salawatStartHour, 7),
    dhikr_end_hour: n(settings.dhikrEndHour ?? settings.salawatEndHour, 23),

    friday_enabled: b(settings.fridayEnabled),
    friday_kahf_time: t(settings.fridayKahfTime, '09:30'),
    friday_salawat_time: t(settings.fridaySalawatTime, '14:00'),

    fasting_enabled: b(settings.fastingEnabled),
    fasting_time: t(settings.fastingReminderTime, '20:30'),

    sadaqah_enabled: b(settings.sadaqahEnabled),
    sadaqah_time: t(settings.sadaqahTime, '12:00'),

    water_enabled: b(settings.waterEnabled),
    water_interval: n(settings.waterIntervalHours, 2),
    water_start_hour: n(settings.waterStartHour, 8),
    water_end_hour: n(settings.waterEndHour, 22),

    meds_enabled: b(settings.medicationsEnabled),
    habits_enabled: b(settings.customHabitsEnabled),
  };
}

function registerOneSignalScheduleOnServer(
  subscriptionId: string | null | undefined,
  tags: Record<string, string>
): void {
  if (!subscriptionId || subscriptionId.trim().length < 16) return;
  // Android schedules prayers/adhkar locally via AlarmManager; do not register duplicate server cron pushes.
  if (tags.app_platform === 'android') return;
  try {
    void fetch(resolveOneSignalApiUrl('/api/onesignal/register-schedule'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscriptionId: subscriptionId.trim(), tags }),
    })
      .then((res) => {
        if (!res.ok) {
          console.warn('[OneSignal] register-schedule failed with HTTP', res.status);
        }
      })
      .catch((err) => {
        console.warn('[OneSignal] register-schedule network error:', err instanceof Error ? err.message : err);
      });
  } catch {
    // ignore unexpected fetch setup error
  }
}

/**
 * Syncs all user notification preferences and city metadata to OneSignal as Tags
 * and informs the server active-schedule index so pushes fire accurately on schedule.
 */
export async function syncOneSignalUserTags(
  settings: NotificationSettings,
  city: CityInfo,
  methodId: CalculationMethodId
): Promise<boolean> {
  if (!isOneSignalConfigured()) return false;
  const tags = buildOneSignalTags(settings, city, methodId);
  latestPendingTags = tags;

  if (isNativePlatform()) {
    const task = async () => {
      try {
        if (!oneSignalInitialized) {
          await OneSignal.initialize(ONESIGNAL_APP_ID.trim());
          oneSignalInitialized = true;
          attachNativeListenersOnce();
        }
        await OneSignal.User.addTags(tags);
      } catch {
        // ignore transient SDK errors; tags remain buffered in latestPendingTags
      }
    };
    tagSyncChain = tagSyncChain.then(task, task);
    await tagSyncChain;
    return true;
  }

  try {
    if (typeof window !== 'undefined' && Array.isArray(window.OneSignalDeferred)) {
      window.OneSignalDeferred.push(async (os) => {
        try {
          attachWebListenersOnce(os);
          const webSubId = os.User?.PushSubscription?.id;
          const optedIn = os.User?.PushSubscription?.optedIn;
          if (os.User?.addTags) {
            await os.User.addTags(tags);
          }
          // Only register for server-side scheduled web push when actually subscribed & opted in
          if (webSubId && optedIn !== false) {
            registerOneSignalScheduleOnServer(webSubId, tags);
          }
        } catch {
          // ignore
        }
      });
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

/**
 * Reads the current device's OneSignal Push Subscription ID (native or web).
 */
export async function getOneSignalSubscriptionId(waitMs = 0): Promise<string | null> {
  if (!isOneSignalConfigured()) return null;

  if (isNativePlatform()) {
    try {
      if (!oneSignalInitialized) {
        await OneSignal.initialize(ONESIGNAL_APP_ID.trim());
        oneSignalInitialized = true;
        attachNativeListenersOnce();
      }
      let id = await OneSignal.User.pushSubscription.getIdAsync().catch(() => null);
      if (!id && waitMs > 0) {
        const deadline = Date.now() + waitMs;
        while (!id && Date.now() < deadline) {
          await new Promise((r) => window.setTimeout(r, 350));
          id = await OneSignal.User.pushSubscription.getIdAsync().catch(() => null);
        }
      }
      return id && id.trim() ? id.trim() : null;
    } catch {
      return null;
    }
  }

  try {
    if (typeof window !== 'undefined') {
      const directSub = window.OneSignal?.User?.PushSubscription;
      if (typeof directSub?.id === 'string' && directSub.id.trim() && directSub.optedIn !== false) {
        return directSub.id.trim();
      }
      if (Array.isArray(window.OneSignalDeferred)) {
        return await new Promise<string | null>((resolve) => {
          let done = false;
          const finish = (id: string | null) => {
            if (done) return;
            done = true;
            resolve(id);
          };
          const timer = window.setTimeout(() => finish(null), Math.max(1200, waitMs));
          window.OneSignalDeferred!.push((os) => {
            attachWebListenersOnce(os);
            const sub = os.User?.PushSubscription;
            const id =
              typeof sub?.id === 'string' && sub.id.trim() && sub.optedIn !== false
                ? sub.id.trim()
                : null;
            window.clearTimeout(timer);
            finish(id);
          });
        });
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export interface OneSignalTestPushResult {
  ok: boolean;
  id?: string;
  noSubscription?: boolean;
  missingKey?: boolean;
  error?: string;
}

/**
 * Sends a real server-side push notification through OneSignal REST API
 * (`/api/onesignal/send-test`) targeting this device's push subscription ID,
 * so the push arrives even when the app is completely closed.
 */
export async function sendOneSignalTestPush(params: {
  kind: 'general' | 'salawat' | 'istighfar' | 'dhikr' | 'nafaha' | 'adhan';
  title: string;
  body: string;
  androidChannelId?: string;
  voiceId?: NotificationSettings['adhanVoiceId'];
}): Promise<OneSignalTestPushResult> {
  if (!isOneSignalConfigured()) {
    return { ok: false, error: 'لم يتم ضبط ONESIGNAL_APP_ID بعد.' };
  }

  const subscriptionId = await getOneSignalSubscriptionId(1200);
  if (!subscriptionId) {
    return {
      ok: false,
      noSubscription: true,
      error: isNativePlatform()
        ? 'لم يتم تسجيل معرّف OneSignal/FCM لهذا الجهاز بعد. تأكد من إضافة google-services.json وربط Firebase في لوحة OneSignal ومنح إذن الإشعارات.'
        : 'لم يتم تفعيل اشتراك OneSignal على هذا المتصفح بعد.',
    };
  }

  try {
    const res = await fetch(resolveOneSignalApiUrl('/api/onesignal/send-test'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscriptionId,
        kind: params.kind,
        title: params.title,
        body: params.body,
        androidChannelId: params.androidChannelId,
        voiceId: params.voiceId,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      id?: string;
      missingKey?: boolean;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        missingKey: Boolean(data.missingKey),
        error:
          data.error ||
          `فشل إرسال إشعار OneSignal من الخادم (HTTP ${res.status}).`,
      };
    }
    return { ok: true, id: data.id };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `تعذّر الاتصال بخادم الإشعارات: ${err.message}`
          : 'تعذّر الاتصال بخادم الإشعارات.',
    };
  }
}
