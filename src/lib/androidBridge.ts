/**
 * Native Capacitor bridge for Yaqeen / يقين (`studio.yaqeen.app`).
 * Handles platform detection, Android/iOS notification permissions, channels,
 * Safe Diff/Replace local prayer scheduling, hardware Back button, StatusBar,
 * and native Push token registration with full safe fallbacks on Web/PWA.
 */

import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import {
  LocalNotifications,
  type LocalNotificationSchema,
} from '@capacitor/local-notifications';
import { PushNotifications } from '@capacitor/push-notifications';
import { StatusBar, Style } from '@capacitor/status-bar';
import type {
  CalculationMethodId,
  CityInfo,
  NotificationSettings,
  PrayerKey,
} from '../types';
import {
  PRAYER_LABELS,
  calculatePrayerTimes,
  getCityLocalParts,
  resolveCityTimezone,
} from '../utils/prayerTimes';
import {
  ADHAN_VOICES,
  IQAMAH_AUDIO_URL,
  ISTIGHFAR_AUDIO_URLS,
  ISTIGHFAR_PHRASES,
  POST_ADHAN_DUA_AUDIO_URL,
  QURANIC_NAFAHAT,
  SALAWAT_AUDIO_URLS,
  SALAWAT_PHRASES,
} from '../data/adhanVoices';
import { isFastingDayTomorrow } from '../utils/hijriCalendar';
import { preloadOfflineAudioPack } from '../utils/audioSpeech';

export const ANDROID_CHANNELS = {
  /** Legacy compatibility channels kept intact */
  REMINDERS: 'yaqeen_reminders_v1',
  SILENT_SPEECH: 'yaqeen_silent_speech_v1',
  MEDIA_PLAYBACK: 'yaqeen_media_playback_v1',
} as const;

export const ANDROID_CHANNEL_IDS = {
  ADHAN: 'adhan_v2',
  PRAYER_REMINDER: 'prayer_reminder_v2',
  SALAWAT: 'salawat_v2',
  ISTIGHFAR: 'istighfar_v2',
  DHIKR: 'dhikr_v2',
} as const;

export type YaqeenAlertType =
  | 'adhan'
  | 'prayer_reminder'
  | 'salawat'
  | 'istighfar'
  | 'dhikr';

export const ALL_RAW_SOUND_KEYS: readonly YaqeenAlertType[] = [
  'adhan',
  'prayer_reminder',
  'salawat',
  'istighfar',
  'dhikr',
] as const;

export const EXACT_ALARM_RESUME_KEY = 'yaqeen_pending_exact_alarm_resume_v1';

export const PRAYER_ALARM_ID_MIN = 700000;
export const PRAYER_ALARM_ID_MAX = 700999;
export const DHIKR_ALARM_ID_MIN = 701000;
export const DHIKR_ALARM_ID_MAX = 701999;

export const TYPE_ID_RANGES: Record<YaqeenAlertType | 'daily', [number, number]> = {
  adhan: [700000, 700499],
  prayer_reminder: [700500, 700999],
  salawat: [701000, 701299],
  istighfar: [701300, 701599],
  dhikr: [701600, 701899],
  daily: [701900, 701999],
};

const TEST_NOTIF_ID_ADHAN = 709001;
const TEST_NOTIF_ID_PRE_PRAYER = 709002;
const TEST_NOTIF_ID_SALAWAT = 709003;
const TEST_NOTIF_ID_ISTIGHFAR = 709004;
const TEST_NOTIF_ID_NAFAHA = 709005;
const TEST_NOTIF_ID_GENERAL = 709006;
const TEST_NOTIF_ID_DHIKR = 709007;

export const DHIKR_PHRASE = 'سبحان الله وبحمده، سبحان الله العظيم';

/**
 * Android supports up to 500 alarms per app; iOS caps pending local notifications at 64.
 * We schedule 7 days of Adhan/reminders + recurring dhikr alerts comfortably inside limits.
 */
const MAX_SCHEDULED_IOS_ALERTS = 56;
const MAX_SCHEDULED_ANDROID_ALERTS = 280;
const MAX_SCHEDULED_SALAWAT_ALERTS_ANDROID = 48;
const MAX_SCHEDULED_ISTIGHFAR_ALERTS_ANDROID = 48;
const MAX_SCHEDULED_DHIKR_ALERTS_ANDROID = 48;
const MAX_SCHEDULED_SALAWAT_ALERTS_IOS = 6;
const MAX_SCHEDULED_ISTIGHFAR_ALERTS_IOS = 6;
const MAX_SCHEDULED_DHIKR_ALERTS_IOS = 6;
const ADHAN_PRIORITY_WINDOW_MS = 5 * 60_000;

export type ScheduleCounts = Record<YaqeenAlertType | 'daily', number>;

export interface ScheduleBreakdown {
  total: number;
  counts: ScheduleCounts;
  missingRawSounds: string[];
  error: string | null;
}

export function getMissingRawSounds(): string[] {
  if (!isAndroidNative()) return [...ALL_RAW_SOUND_KEYS];
  try {
    const win = window as unknown as {
      YaqeenNative?: { getMissingRawSoundsJson?: () => string };
    };
    if (typeof win.YaqeenNative?.getMissingRawSoundsJson === 'function') {
      const parsed = JSON.parse(win.YaqeenNative.getMissingRawSoundsJson() || '[]');
      if (Array.isArray(parsed)) {
        return parsed.filter((x): x is string => typeof x === 'string');
      }
    }
  } catch {
    // ignore parse error and report conservatively below
  }
  return [...ALL_RAW_SOUND_KEYS];
}

const PRAYER_KEYS: Array<Exclude<PrayerKey, 'sunrise'>> = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

const LS_SCHEDULE_META_KEY = 'yaqeen_native_schedule_meta_v1';
const LS_NATIVE_PUSH_TOKEN_KEY = 'yaqeen_native_push_token_v1';
const LS_NATIVE_PUSH_STATUS_KEY = 'yaqeen_native_push_status_v1';
const LS_NATIVE_DIAG_EVENTS_KEY = 'yaqeen_native_diag_events_v1';

export type NativePermissionState = 'granted' | 'denied' | 'prompt' | 'unsupported';
export type ExactAlarmState = 'granted' | 'denied' | 'unknown';
export type BatteryOptimizationState = 'exempt' | 'restricted' | 'unknown';

interface NativeDiagEvents {
  lastTriggeredAt?: number;
  lastTriggeredLabel?: string;
  lastDeliveredAt?: number;
  lastDeliveredLabel?: string;
  lastAdhanResult?: string;
  lastAdhanAt?: number;
}

export function recordNativeAdhanResult(result: string): void {
  try {
    const prev = readLocalJson<NativeDiagEvents>(LS_NATIVE_DIAG_EVENTS_KEY) ?? {};
    writeLocalJson(LS_NATIVE_DIAG_EVENTS_KEY, {
      ...prev,
      lastAdhanResult: result.slice(0, 120),
      lastAdhanAt: Date.now(),
    } satisfies NativeDiagEvents);
  } catch {
    // ignore
  }
}

function hasNativeAdhanBridge(): boolean {
  if (!isAndroidNative()) return false;
  try {
    const win = window as unknown as {
      YaqeenNative?: { syncAdhanSchedule?: (jsonPayload: string) => boolean };
    };
    return typeof win.YaqeenNative?.syncAdhanSchedule === 'function';
  } catch {
    return false;
  }
}

export function syncNativeAdhanSchedule(
  settings: NotificationSettings,
  city: CityInfo,
  methodId: CalculationMethodId
): boolean {
  if (!isAndroidNative()) return false;
  try {
    const win = window as unknown as {
      YaqeenNative?: {
        syncAdhanSchedule?: (jsonPayload: string) => boolean;
        cancelAdhanSchedule?: () => boolean;
        downloadAdhanAudio?: (voiceId: string, url: string) => boolean;
      };
    };
    const bridge = win.YaqeenNative;
    if (!bridge || typeof bridge.syncAdhanSchedule !== 'function') {
      return false;
    }

    if (!settings.masterEnabled || !settings.adhanAutoPlay) {
      bridge.cancelAdhanSchedule?.();
      return bridge.syncAdhanSchedule(JSON.stringify({ autoPlay: false, alarms: [] }));
    }

    const nowMs = Date.now();
    const tz = resolveCityTimezone(city);
    const defaultVoice = ADHAN_VOICES.find((v) => v.id === settings.adhanVoiceId) ?? ADHAN_VOICES[0];
    const fajrVoice = ADHAN_VOICES.find((v) => v.id === 'fajr-alafasy') ?? defaultVoice;

    if (typeof bridge.downloadAdhanAudio === 'function') {
      bridge.downloadAdhanAudio(defaultVoice.id, defaultVoice.url);
      if (settings.adhanUseSpecialFajr && fajrVoice.id !== defaultVoice.id) {
        bridge.downloadAdhanAudio(fajrVoice.id, fajrVoice.url);
      }
    }

    const alarms: Array<{
      alarmKey: string;
      atMs: number;
      voiceId: string;
      voiceUrl: string;
      label: string;
    }> = [];

    for (const dayOffset of [0, 1, 2, 3, 4, 5, 6]) {
      const refUtc = new Date(nowMs + dayOffset * 86_400_000);
      const localParts = getCityLocalParts(refUtc, tz, city.timezoneOffset);
      const baseLocalDate = new Date(localParts.year, localParts.month - 1, localParts.day, 12, 0, 0, 0);
      const times = calculatePrayerTimes(
        baseLocalDate,
        city.lat,
        city.lng,
        methodId,
        localParts.offsetHours
      );

      for (const key of PRAYER_KEYS) {
        if (!settings.prayersEnabled?.[key]) continue;
        const pDate = times[key];
        const exactUtcMs =
          Date.UTC(
            pDate.getFullYear(),
            pDate.getMonth(),
            pDate.getDate(),
            pDate.getHours(),
            pDate.getMinutes(),
            0
          ) -
          localParts.offsetHours * 3_600_000;
        if (exactUtcMs <= nowMs + 15_000) continue;

        const chosenVoice = key === 'fajr' && settings.adhanUseSpecialFajr ? fajrVoice : defaultVoice;
        alarms.push({
          alarmKey: `${localParts.dateKey}-${key}`,
          atMs: exactUtcMs,
          voiceId: chosenVoice.id,
          voiceUrl: chosenVoice.url,
          label: `حان الآن موعد أذان ${PRAYER_LABELS[key]}`,
        });
      }
    }

    alarms.sort((a, b) => a.atMs - b.atMs);
    return bridge.syncAdhanSchedule(
      JSON.stringify({
        autoPlay: true,
        cityId: city.id,
        methodId,
        alarms: alarms.slice(0, 35),
      })
    );
  } catch (err) {
    console.warn('[YaqeenAdhan] syncNativeAdhanSchedule failed:', err);
    return false;
  }
}

export async function checkBatteryOptimizationStatus(): Promise<BatteryOptimizationState> {
  if (!isAndroidNative()) return 'unknown';
  try {
    const win = window as unknown as {
      YaqeenNative?: { isIgnoringBatteryOptimizations?: () => boolean | Promise<boolean> };
    };
    if (typeof win.YaqeenNative?.isIgnoringBatteryOptimizations === 'function') {
      const ignored = await win.YaqeenNative.isIgnoringBatteryOptimizations();
      return ignored ? 'exempt' : 'restricted';
    }
  } catch {
    // fall back to unknown when native bridge method is unavailable
  }
  return 'unknown';
}

export interface NativeScheduleMeta {
  lastScheduledAt: number;
  count: number;
  exactAlarmStatus: ExactAlarmState;
  fallbackUsed: boolean;
  cityId: string;
  cityName: string;
  methodId: CalculationMethodId;
  dateKey: string;
  counts?: ScheduleCounts;
  lastError?: string;
}

export interface NativeNotificationDiagnostics {
  isNative: boolean;
  isAndroid: boolean;
  isIos: boolean;
  platform: string;
  localPermission: NativePermissionState;
  pushPermission: NativePermissionState;
  exactAlarmStatus: ExactAlarmState;
  batteryOptimizationStatus: BatteryOptimizationState;
  remindersChannelReady: boolean;
  adhanChannelReady: boolean;
  channelsCount: number;
  pendingCount: number;
  pendingPrayerCount: number;
  pendingCountsByType: ScheduleCounts;
  missingRawSounds: string[];
  pendingPreview: Array<{ id: number; title?: string; at?: string }>;
  nextPrayerAlarm: { id: number; title?: string; at?: string } | null;
  lastScheduledAt: number | null;
  lastScheduledCount: number;
  lastScheduleError: string | null;
  lastTriggeredAt: number | null;
  lastTriggeredLabel: string | null;
  lastDeliveredAt: number | null;
  lastDeliveredLabel: string | null;
  lastAdhanResult: string | null;
  rebootRestorationStatus: 'configured' | 'unknown';
  fallbackUsed: boolean;
  pushTokenPresent: boolean;
  pushTokenPreview: string | null;
  pushStatus: string | null;
}

export type NativeDiagnosticKind =
  | 'adhan'
  | 'pre-prayer'
  | 'salawat'
  | 'istighfar'
  | 'dhikr'
  | 'nafaha'
  | 'general';

export interface AndroidSpeechTapPayload {
  nid?: string;
  kind?: string;
  title?: string;
  body?: string;
  prayer?: string;
  label?: string;
  text?: string;
  voiceId?: NotificationSettings['adhanVoiceId'];
  isFajr?: boolean;
  playAdhan?: boolean;
  phase?: 'adhan' | 'dua';
}

/* -------------------------------------------------------------------------- */
/*  Platform Detection                                                        */
/* -------------------------------------------------------------------------- */

export function isCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(Capacitor.isNativePlatform());
  } catch {
    return false;
  }
}

export function isAndroidNative(): boolean {
  if (!isCapacitorNative()) return false;
  try {
    return Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

export function isIosNative(): boolean {
  if (!isCapacitorNative()) return false;
  try {
    return Capacitor.getPlatform() === 'ios';
  } catch {
    return false;
  }
}

/** Backwards-compatible alias kept for existing callers */
export function isCapacitorNativeAndroid(): boolean {
  return isAndroidNative();
}

function readLocalJson<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeLocalJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function normalizePerm(raw: string | undefined): NativePermissionState {
  if (raw === 'granted') return 'granted';
  if (raw === 'denied') return 'denied';
  if (raw === 'prompt' || raw === 'prompt-with-rationale') return 'prompt';
  return 'prompt';
}

function isPluginAvailable(name: string): boolean {
  if (!isCapacitorNative()) return false;
  try {
    return Capacitor.isPluginAvailable(name);
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/*  Document classes & StatusBar / NavigationBar styling                      */
/* -------------------------------------------------------------------------- */

export function applyNativePlatformClasses(): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const native = isCapacitorNative();
  root.classList.toggle('is-capacitor-native', native);
  root.classList.toggle('is-capacitor-android', isAndroidNative());
  root.classList.toggle('is-capacitor-ios', isIosNative());
}

export async function configureNativeStatusBar(isDark: boolean): Promise<void> {
  applyNativePlatformClasses();
  const barColor = isDark ? '#0B110F' : '#184534';

  // Keep HTML theme-color synced for Android WebView / PWA chrome
  try {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', barColor);
  } catch {
    // ignore
  }

  if (!isCapacitorNative() || !isPluginAvailable('StatusBar')) return;

  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
  } catch {
    // ignore on platforms that don't support setOverlaysWebView
  }
  try {
    await StatusBar.setStyle({ style: Style.Dark });
  } catch {
    // ignore
  }
  if (isAndroidNative()) {
    try {
      await StatusBar.setBackgroundColor({ color: barColor });
    } catch {
      // ignore
    }
  }
  // Optional navigation bar hook if a custom Android bridge or plugin exposes it
  try {
    const win = window as unknown as {
      YaqeenNative?: { setNavigationBarColor?: (color: string, lightIcons: boolean) => void };
    };
    win.YaqeenNative?.setNavigationBarColor?.(isDark ? '#0B110F' : '#184534', false);
  } catch {
    // ignore
  }
}

/* -------------------------------------------------------------------------- */
/*  Channels & Permissions                                                    */
/* -------------------------------------------------------------------------- */

export async function ensureYaqeenAndroidChannels(): Promise<boolean> {
  if (!isAndroidNative() || !isPluginAvailable('LocalNotifications')) return false;
  let remindersReady = false;
  try {
    // Primary OS-level channel with high importance & default sound so alerts arrive even when app is closed/backgrounded
    await LocalNotifications.createChannel({
      id: ANDROID_CHANNELS.REMINDERS,
      name: 'تذكيرات يقين والمواقيت',
      description: 'تنبيهات الأذان واقتراب الصلاة والأذكار والورد اليومي والتذكير بالصلاة على النبي ﷺ',
      importance: 4,
      vibration: true,
      visibility: 1,
    });
    remindersReady = true;
  } catch {
    remindersReady = false;
  }

  try {
    // Compatibility silent channel (kept for legacy callers / already-installed devices)
    await LocalNotifications.createChannel({
      id: ANDROID_CHANNELS.SILENT_SPEECH,
      name: 'تنبيهات الأذان (صامت النظام)',
      description: 'إشعارات دخول وقت الصلاة وفتح مشغل الأذان بدون نغمة نظام متداخلة',
      importance: 4,
      vibration: true,
      visibility: 1,
    });
  } catch {
    // ignore secondary channel errors
  }

  try {
    // Low-importance background playback control channel
    await LocalNotifications.createChannel({
      id: ANDROID_CHANNELS.MEDIA_PLAYBACK,
      name: 'مشغل الصوت في الخلفية',
      description: 'التحكم في تشغيل القرآن الكريم والتواشيح والإذاعة في الخلفية',
      importance: 2,
      vibration: false,
      visibility: 1,
    });
  } catch {
    // ignore secondary channel errors
  }

  const missingRaw = getMissingRawSounds();
  const channelDefs: Array<{
    id: string;
    name: string;
    description: string;
    rawKey: YaqeenAlertType;
  }> = [
    {
      id: ANDROID_CHANNEL_IDS.ADHAN,
      name: 'الأذان الكامل',
      description: 'صوت الأذان الكامل عند دخول وقت كل صلاة مفعّلة',
      rawKey: 'adhan',
    },
    {
      id: ANDROID_CHANNEL_IDS.PRAYER_REMINDER,
      name: 'تنبيه ما قبل الصلاة',
      description: 'تذكير قبل دخول وقت الصلاة المحدد',
      rawKey: 'prayer_reminder',
    },
    {
      id: ANDROID_CHANNEL_IDS.SALAWAT,
      name: 'الصلاة على النبي ﷺ',
      description: 'تذكير متكرر: اللهم صلِّ على سيدنا محمد',
      rawKey: 'salawat',
    },
    {
      id: ANDROID_CHANNEL_IDS.ISTIGHFAR,
      name: 'الاستغفار',
      description: 'تذكير متكرر: أستغفر الله العظيم',
      rawKey: 'istighfar',
    },
    {
      id: ANDROID_CHANNEL_IDS.DHIKR,
      name: 'اذكر الله',
      description: 'تذكير متكرر: سبحان الله وبحمده، سبحان الله العظيم',
      rawKey: 'dhikr',
    },
  ];

  for (const ch of channelDefs) {
    try {
      const hasRaw = !missingRaw.includes(ch.rawKey);
      await LocalNotifications.createChannel({
        id: ch.id,
        name: ch.name,
        description: ch.description,
        importance: 4,
        vibration: true,
        visibility: 1,
        ...(hasRaw ? { sound: ch.rawKey } : {}),
      });
      if (ch.id === ANDROID_CHANNEL_IDS.ADHAN) remindersReady = true;
    } catch {
      // keep attempting remaining channels
    }
  }

  return remindersReady;
}

export async function checkNativeNotificationPermissions(): Promise<{
  local: NativePermissionState;
  push: NativePermissionState;
}> {
  if (!isCapacitorNative()) {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const webPerm = Notification.permission;
      const mapped: NativePermissionState =
        webPerm === 'granted' ? 'granted' : webPerm === 'denied' ? 'denied' : 'prompt';
      return { local: mapped, push: mapped };
    }
    return { local: 'unsupported', push: 'unsupported' };
  }

  let local: NativePermissionState = 'unsupported';
  let push: NativePermissionState = 'unsupported';

  if (isPluginAvailable('LocalNotifications')) {
    try {
      const res = await LocalNotifications.checkPermissions();
      local = normalizePerm(res?.display);
    } catch {
      local = 'unsupported';
    }
  }

  if (isPluginAvailable('PushNotifications')) {
    try {
      const res = await PushNotifications.checkPermissions();
      push = normalizePerm(res?.receive);
    } catch {
      push = 'unsupported';
    }
  }

  return { local, push };
}

export async function requestNativeNotificationPermissions(): Promise<{
  local: NativePermissionState;
  push: NativePermissionState;
}> {
  if (!isCapacitorNative()) {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const res = await Notification.requestPermission().catch(
        () => 'default' as NotificationPermission
      );
      const mapped: NativePermissionState =
        res === 'granted' ? 'granted' : res === 'denied' ? 'denied' : 'prompt';
      return { local: mapped, push: mapped };
    }
    return { local: 'unsupported', push: 'unsupported' };
  }

  let local: NativePermissionState = 'unsupported';
  let push: NativePermissionState = 'unsupported';

  if (isPluginAvailable('LocalNotifications')) {
    try {
      const current = await LocalNotifications.checkPermissions();
      if (current.display === 'granted') {
        local = 'granted';
      } else {
        const res = await LocalNotifications.requestPermissions();
        local = normalizePerm(res?.display);
      }
    } catch {
      local = 'unsupported';
    }
  }

  if (isPluginAvailable('PushNotifications')) {
    try {
      const current = await PushNotifications.checkPermissions();
      if (current.receive === 'granted') {
        push = 'granted';
      } else {
        const res = await PushNotifications.requestPermissions();
        push = normalizePerm(res?.receive);
      }
    } catch {
      push = 'unsupported';
    }
  }

  if (local === 'granted') {
    await ensureYaqeenAndroidChannels();
  }

  if (push === 'granted') {
    void tryRegisterNativePush();
  }

  return { local, push };
}

export async function checkExactAlarmPermission(): Promise<ExactAlarmState> {
  if (!isAndroidNative()) return 'unknown';
  try {
    const win = window as unknown as {
      YaqeenNative?: { canScheduleExactAlarms?: () => boolean };
    };
    if (typeof win.YaqeenNative?.canScheduleExactAlarms === 'function') {
      return win.YaqeenNative.canScheduleExactAlarms() ? 'granted' : 'denied';
    }
  } catch {
    // fall through to Capacitor plugin
  }
  if (!isPluginAvailable('LocalNotifications')) return 'unknown';
  try {
    const res = await LocalNotifications.checkExactNotificationSetting();
    if (res?.exact_alarm === 'granted') return 'granted';
    if (res?.exact_alarm === 'denied') return 'denied';
    return 'unknown';
  } catch {
    return 'unknown';
  }
}

/* -------------------------------------------------------------------------- */
/*  Android System Settings Helpers                                           */
/* -------------------------------------------------------------------------- */

interface NativeSettingsResult {
  opened: boolean;
  guidance: string;
}

export async function openAndroidAppNotificationSettings(): Promise<NativeSettingsResult> {
  const guidance =
    'افتح إعدادات الهاتف ← التطبيقات ← يقين / Yaqeen ← الإشعارات ← اسمح بالإشعارات وتأكد من تفعيل قناة «تذكيرات يقين والمواقيت» وقناة «تنبيهات الأذان».';
  if (!isAndroidNative()) return { opened: false, guidance };
  try {
    const win = window as unknown as {
      YaqeenNative?: { openNotificationSettings?: () => boolean | Promise<boolean> };
    };
    if (win.YaqeenNative?.openNotificationSettings) {
      const ok = await win.YaqeenNative.openNotificationSettings();
      return { opened: Boolean(ok), guidance };
    }
  } catch {
    // fall back to guidance
  }
  return { opened: false, guidance };
}

export async function openAndroidBatteryOptimizationSettings(): Promise<NativeSettingsResult> {
  const guidance =
    'افتح إعدادات الهاتف ← التطبيقات ← يقين / Yaqeen ← البطارية ← اختر «غير مقيّد / Unrestricted» حتى تصل تنبيهات الصلاة والأذان والشاشة مقفلة.';
  if (!isAndroidNative()) return { opened: false, guidance };
  try {
    const win = window as unknown as {
      YaqeenNative?: { openBatterySettings?: () => boolean | Promise<boolean> };
    };
    if (win.YaqeenNative?.openBatterySettings) {
      const ok = await win.YaqeenNative.openBatterySettings();
      return { opened: Boolean(ok), guidance };
    }
  } catch {
    // fall back to guidance
  }
  return { opened: false, guidance };
}

export async function openAndroidExactAlarmSettings(): Promise<NativeSettingsResult> {
  const guidance =
    'افتح إعدادات الهاتف ← التطبيقات ← يقين / Yaqeen ← المنبّهات والتذكيرات (Alarms & reminders) ← فعّل «السماح بضبط المنبهات الدقيقة».';
  if (!isAndroidNative()) return { opened: false, guidance };

  if (isPluginAvailable('LocalNotifications')) {
    try {
      const res = await LocalNotifications.changeExactNotificationSetting();
      return {
        opened: true,
        guidance:
          res?.exact_alarm === 'granted'
            ? 'المنبهات الدقيقة مفعّلة بنجاح على جهازك.'
            : guidance,
      };
    } catch {
      // fall through
    }
  }

  try {
    const win = window as unknown as {
      YaqeenNative?: { openExactAlarmSettings?: () => boolean | Promise<boolean> };
    };
    if (win.YaqeenNative?.openExactAlarmSettings) {
      const ok = await win.YaqeenNative.openExactAlarmSettings();
      return { opened: Boolean(ok), guidance };
    }
  } catch {
    // fall through
  }
  return { opened: false, guidance };
}

/* -------------------------------------------------------------------------- */
/*  Native Push Notifications Registration (optional FCM/APNs readiness)      */
/* -------------------------------------------------------------------------- */

export async function tryRegisterNativePush(): Promise<{ ok: boolean; error?: string }> {
  if (!isCapacitorNative() || !isPluginAvailable('PushNotifications')) {
    return { ok: false, error: 'push-plugin-unavailable' };
  }
  try {
    const perm = await PushNotifications.checkPermissions();
    if (perm.receive !== 'granted') {
      writeLocalJson(LS_NATIVE_PUSH_STATUS_KEY, `permission:${perm.receive}`);
      return { ok: false, error: `permission:${perm.receive}` };
    }
    await PushNotifications.register();
    writeLocalJson(LS_NATIVE_PUSH_STATUS_KEY, 'register-requested');
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    writeLocalJson(LS_NATIVE_PUSH_STATUS_KEY, `error:${msg.slice(0, 120)}`);
    return { ok: false, error: msg };
  }
}

export function registerNativePushListeners(callbacks?: {
  onToken?: (token: string) => void;
  onError?: (error: string) => void;
  onTap?: (payload: AndroidSpeechTapPayload) => void;
}): () => void {
  if (!isCapacitorNative() || !isPluginAvailable('PushNotifications')) return () => {};

  let disposed = false;
  const handles: Array<{ remove: () => Promise<void> }> = [];

  const attach = (p: Promise<{ remove: () => Promise<void> }>) => {
    void p
      .then((h) => {
        if (disposed) {
          void h.remove().catch(() => undefined);
        } else {
          handles.push(h);
        }
      })
      .catch(() => undefined);
  };

  attach(
    PushNotifications.addListener('registration', (token) => {
      if (token?.value) {
        writeLocalJson(LS_NATIVE_PUSH_TOKEN_KEY, token.value);
        writeLocalJson(LS_NATIVE_PUSH_STATUS_KEY, 'registered');
        callbacks?.onToken?.(token.value);
      }
    })
  );

  attach(
    PushNotifications.addListener('registrationError', (err) => {
      const msg = err?.error || 'registration-error';
      writeLocalJson(LS_NATIVE_PUSH_STATUS_KEY, `error:${String(msg).slice(0, 120)}`);
      callbacks?.onError?.(String(msg));
    })
  );

  attach(
    PushNotifications.addListener('pushNotificationActionPerformed', (action) => {
      const data = action?.notification?.data as Record<string, unknown> | undefined;
      if (!data) return;
      const isSpeech =
        data.type === 'speech' ||
        Boolean(data.silentSpeech) ||
        Boolean(data.isSpeech) ||
        Boolean(data.playAdhan);
      if (!isSpeech) return;
      callbacks?.onTap?.({
        nid: typeof data.nid === 'string' ? data.nid : undefined,
        prayer: typeof data.prayer === 'string' ? data.prayer : undefined,
        label: typeof data.label === 'string' ? data.label : undefined,
        text: typeof data.text === 'string' ? data.text : undefined,
        voiceId: data.voiceId as NotificationSettings['adhanVoiceId'] | undefined,
        isFajr: Boolean(data.isFajr),
        playAdhan: Boolean(data.playAdhan),
        phase: data.phase === 'dua' ? 'dua' : 'adhan',
      });
    })
  );

  return () => {
    disposed = true;
    for (const h of handles) {
      void h.remove().catch(() => undefined);
    }
  };
}

/* -------------------------------------------------------------------------- */
/*  Hardware Back Button & App Resume Listener (@capacitor/app)               */
/* -------------------------------------------------------------------------- */

export function registerAndroidBackButtonListener(
  onBack: () => boolean
): () => void {
  if (!isAndroidNative() || !isPluginAvailable('App')) return () => {};
  let disposed = false;
  let handle: { remove: () => Promise<void> } | null = null;

  void CapApp.addListener('backButton', () => {
    try {
      const handled = onBack();
      if (handled) return;
      // Exit cleanly when already at root (never loop through stale WebView history)
      void CapApp.exitApp().catch(() => undefined);
    } catch {
      void CapApp.exitApp().catch(() => undefined);
    }
  })
    .then((h) => {
      if (disposed) {
        void h.remove().catch(() => undefined);
      } else {
        handle = h;
      }
    })
    .catch(() => undefined);

  return () => {
    disposed = true;
    if (handle) {
      void handle.remove().catch(() => undefined);
      handle = null;
    }
  };
}

export function registerNativeResumeListener(onResume: () => void): () => void {
  if (!isCapacitorNative() || !isPluginAvailable('App')) return () => {};
  let disposed = false;
  let handle: { remove: () => Promise<void> } | null = null;

  void CapApp.addListener('appStateChange', ({ isActive }) => {
    if (isActive) {
      try {
        onResume();
      } catch {
        // never allow resume callbacks to crash the app
      }
    }
  })
    .then((h) => {
      if (disposed) {
        void h.remove().catch(() => undefined);
      } else {
        handle = h;
      }
    })
    .catch(() => undefined);

  return () => {
    disposed = true;
    if (handle) {
      void handle.remove().catch(() => undefined);
      handle = null;
    }
  };
}

/* -------------------------------------------------------------------------- */
/*  Safe Diff/Replace Local Prayer & Pre-Adhan Scheduler                      */
/* -------------------------------------------------------------------------- */

export function numericNotificationIdFromNid(nid: string): number {
  let hash = 2166136261;
  for (let i = 0; i < nid.length; i += 1) {
    hash ^= nid.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const range = PRAYER_ALARM_ID_MAX - PRAYER_ALARM_ID_MIN;
  return PRAYER_ALARM_ID_MIN + 1 + ((hash >>> 0) % range);
}

/**
 * Schedules on-device prayer & "اقتربت الصلاة" notifications using Safe Diff/Replace:
 * - Builds the full next schedule FIRST (up to 3 days, capped safely at 48 alerts for Android+iOS).
 * - Never cancels existing pending notifications until the new batch schedules successfully.
 * - Falls back automatically without `allowWhileIdle` if Exact Alarms fail or are restricted.
 */
function emptyScheduleCounts(): ScheduleCounts {
  return {
    adhan: 0,
    prayer_reminder: 0,
    salawat: 0,
    istighfar: 0,
    dhikr: 0,
    daily: 0,
  };
}

function hashToRange(nid: string, [minId, maxId]: [number, number]): number {
  let hash = 2166136261;
  for (let i = 0; i < nid.length; i += 1) {
    hash ^= nid.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const span = Math.max(1, maxId - minId + 1);
  return minId + ((hash >>> 0) % span);
}

/**
 * Schedules on-device notifications across 5 independent Android channels:
 * - adhan (channel: 'adhan_v2') — 7 days (today + 6 days)
 * - prayer_reminder (channel: 'prayer_reminder_v2') — 7 days (today + 6 days)
 * - salawat (channel: 'salawat_v2') — recurring, skips ±5m around exact Adhan
 * - istighfar (channel: 'istighfar_v2') — recurring, skips ±5m around exact Adhan
 * - dhikr (channel: 'dhikr_v2') — recurring «سبحان الله وبحمده، سبحان الله العظيم», skips ±5m around exact Adhan
 * Plus daily reminders in their own ID range.
 * Uses Safe Diff/Replace: cancels obsolete IDs ONLY after the new batch succeeds.
 */
export async function scheduleAndroidPrayerNotificationsWithReport(
  settings: NotificationSettings,
  city: CityInfo,
  methodId: CalculationMethodId,
  options?: { requestPermissionIfNeeded?: boolean; hijriOffset?: number }
): Promise<ScheduleBreakdown> {
  const missingRawSounds = getMissingRawSounds();
  const counts = emptyScheduleCounts();
  if (!isCapacitorNative() || !isPluginAvailable('LocalNotifications')) {
    return {
      total: 0,
      counts,
      missingRawSounds,
      error: 'إضافة الإشعارات المحلية غير متاحة خارج تطبيق الهاتف.',
    };
  }

  const nowMs = Date.now();
  const tz = resolveCityTimezone(city);
  const todayParts = getCityLocalParts(new Date(nowMs), tz, city.timezoneOffset);
  const existingMeta = readLocalJson<NativeScheduleMeta>(LS_SCHEDULE_META_KEY);
  const isAndroid = isAndroidNative();

  try {
    // 1) Read currently pending Yaqeen scheduled alarm IDs (DO NOT cancel yet!)
    const pendingRes = await LocalNotifications.getPending().catch(() => ({
      notifications: [] as Array<{ id: number }>,
    }));
    const oldYaqeenIds = (pendingRes?.notifications ?? [])
      .map((n) => n.id)
      .filter(
        (id) => typeof id === 'number' && id >= PRAYER_ALARM_ID_MIN && id <= DHIKR_ALARM_ID_MAX
      );

    // Master switch off => clear our own scheduled alarm IDs cleanly
    if (!settings.masterEnabled) {
      if (oldYaqeenIds.length > 0) {
        await LocalNotifications.cancel({
          notifications: oldYaqeenIds.map((id) => ({ id })),
        }).catch(() => undefined);
      }
      if (isAndroid) {
        try {
          const win = window as unknown as {
            YaqeenNative?: { cancelReminderSchedule?: () => boolean };
          };
          win.YaqeenNative?.cancelReminderSchedule?.();
        } catch {
          // ignore
        }
      }
      syncNativeAdhanSchedule(settings, city, methodId);
      writeLocalJson(LS_SCHEDULE_META_KEY, {
        lastScheduledAt: nowMs,
        count: 0,
        exactAlarmStatus: await checkExactAlarmPermission(),
        fallbackUsed: false,
        cityId: city.id,
        cityName: city.name,
        methodId,
        dateKey: todayParts.dateKey,
        counts,
      } satisfies NativeScheduleMeta);
      return { total: 0, counts, missingRawSounds, error: null };
    }

    // 2) Confirm or request POST_NOTIFICATIONS permission safely
    let permCheck = await LocalNotifications.checkPermissions().catch(() => ({
      display: 'prompt' as const,
    }));
    if (permCheck?.display !== 'granted' && options?.requestPermissionIfNeeded) {
      permCheck = await LocalNotifications.requestPermissions().catch(() => ({
        display: 'denied' as const,
      }));
    }
    if (permCheck?.display !== 'granted') {
      const errMsg = `إذن الإشعارات المحلية غير ممنوح (${permCheck?.display ?? 'prompt'})`;
      writeLocalJson(LS_SCHEDULE_META_KEY, {
        lastScheduledAt: existingMeta?.lastScheduledAt ?? 0,
        count: oldYaqeenIds.length,
        exactAlarmStatus: await checkExactAlarmPermission(),
        fallbackUsed: false,
        cityId: city.id,
        cityName: city.name,
        methodId,
        dateKey: todayParts.dateKey,
        counts: existingMeta?.counts ?? counts,
        lastError: errMsg,
      } satisfies NativeScheduleMeta);
      return { total: 0, counts, missingRawSounds, error: errMsg };
    }

    if (isAndroid) {
      await ensureYaqeenAndroidChannels();
    }

    const exactAlarmStatus = await checkExactAlarmPermission();
    const allowWhileIdlePreferred = isAndroid ? exactAlarmStatus !== 'denied' : true;
    const leadMin = Number.isFinite(settings.prayerLeadMinutes)
      ? Math.max(0, Math.min(30, Math.floor(settings.prayerLeadMinutes)))
      : 0;
    const tenMinEnabled = settings.tenMinReminderEnabled !== false;
    const nativeAdhanActive = Boolean(settings.adhanAutoPlay && isAndroid && hasNativeAdhanBridge());

    const usedIds = new Set<number>();
    const allocateTypedId = (bucket: YaqeenAlertType | 'daily', nid: string): number => {
      const [minId, maxId] = TYPE_ID_RANGES[bucket];
      let id = hashToRange(nid, [minId, maxId]);
      while (usedIds.has(id)) {
        id = id >= maxId ? minId : id + 1;
      }
      usedIds.add(id);
      return id;
    };

    const adhanTimesMs: number[] = [];
    const adhanCandidates: Array<{ fireAtMs: number; notif: LocalNotificationSchema }> = [];
    const reminderCandidates: Array<{ fireAtMs: number; notif: LocalNotificationSchema }> = [];

    // 3) Build next 7 days (today + 6 days) for Adhan and pre-prayer reminders
    for (const dayOffset of [0, 1, 2, 3, 4, 5, 6]) {
      const refUtc = new Date(nowMs + dayOffset * 86_400_000);
      const localParts = getCityLocalParts(refUtc, tz, city.timezoneOffset);
      const baseLocalDate = new Date(localParts.year, localParts.month - 1, localParts.day, 12, 0, 0, 0);
      const times = calculatePrayerTimes(
        baseLocalDate,
        city.lat,
        city.lng,
        methodId,
        localParts.offsetHours
      );

      for (const key of PRAYER_KEYS) {
        if (!settings.prayersEnabled?.[key]) continue;
        const pDate = times[key];
        const exactUtcMs =
          Date.UTC(
            pDate.getFullYear(),
            pDate.getMonth(),
            pDate.getDate(),
            pDate.getHours(),
            pDate.getMinutes(),
            0
          ) -
          localParts.offsetHours * 3_600_000;

        if (exactUtcMs > nowMs - ADHAN_PRIORITY_WINDOW_MS) {
          adhanTimesMs.push(exactUtcMs);
        }

        const prayerName = PRAYER_LABELS[key];
        const voiceId: NotificationSettings['adhanVoiceId'] =
          key === 'fajr' && settings.adhanUseSpecialFajr ? 'fajr-alafasy' : settings.adhanVoiceId;

        // Pre-Adhan 10-minute reminder
        if (tenMinEnabled && leadMin !== 10) {
          const preUtcMs = exactUtcMs - 10 * 60_000;
          if (preUtcMs > nowMs + 15_000) {
            const nid = `local-pre10-${localParts.dateKey}-${key}`;
            reminderCandidates.push({
              fireAtMs: preUtcMs,
              notif: {
                id: allocateTypedId('prayer_reminder', nid),
                title: `اقتربت صلاة ${prayerName}`,
                body: `متبقٍ ١٠ دقائق على أذان ${prayerName} في ${city.name}. استعد للصلاة والوضوء.`,
                channelId: ANDROID_CHANNEL_IDS.PRAYER_REMINDER,
                smallIcon: 'ic_stat_yaqeen',
                iconColor: '#184534',
                schedule: { at: new Date(preUtcMs), allowWhileIdle: allowWhileIdlePreferred },
                extra: {
                  nid,
                  tag: `yaqeen-pre10-${localParts.dateKey}-${key}`,
                  kind: 'prayer-reminder',
                  type: 'speech',
                  isSpeech: true,
                  playAdhan: false,
                  prayer: key,
                  label: `اقتربت صلاة ${prayerName}`,
                  text: `متبقٍ ١٠ دقائق على أذان ${prayerName} في ${city.name}. استعد للصلاة والوضوء.`,
                  url: `/?nid=${encodeURIComponent(nid)}`,
                },
              },
            });
          }
        }

        // Custom user lead-time alert (e.g., 5 / 10 / 15 min)
        if (leadMin > 0) {
          const leadUtcMs = exactUtcMs - leadMin * 60_000;
          if (leadUtcMs > nowMs + 15_000) {
            const nid = `local-lead${leadMin}-${localParts.dateKey}-${key}`;
            reminderCandidates.push({
              fireAtMs: leadUtcMs,
              notif: {
                id: allocateTypedId('prayer_reminder', nid),
                title: `اقتربت صلاة ${prayerName}`,
                body: `متبقٍ ${leadMin} دقيقة على أذان ${prayerName} في ${city.name}.`,
                channelId: ANDROID_CHANNEL_IDS.PRAYER_REMINDER,
                smallIcon: 'ic_stat_yaqeen',
                iconColor: '#184534',
                schedule: { at: new Date(leadUtcMs), allowWhileIdle: allowWhileIdlePreferred },
                extra: {
                  nid,
                  tag: `yaqeen-lead-${localParts.dateKey}-${key}`,
                  kind: 'prayer-reminder',
                  type: 'speech',
                  isSpeech: true,
                  playAdhan: false,
                  prayer: key,
                  label: `اقتربت صلاة ${prayerName}`,
                  text: `متبقٍ ${leadMin} دقيقة على أذان ${prayerName} في ${city.name}.`,
                  url: `/?nid=${encodeURIComponent(nid)}`,
                },
              },
            });
          }
        }

        // Exact Adhan alert on dedicated 'adhan' channel
        if (settings.adhanAutoPlay !== false && exactUtcMs > nowMs + 15_000) {
          const nid = `local-adhan-${localParts.dateKey}-${key}`;
          adhanCandidates.push({
            fireAtMs: exactUtcMs,
            notif: {
              id: allocateTypedId('adhan', nid),
              title: `الصلاة الآن · ${prayerName}`,
              body: `حان الآن موعد أذان ${prayerName} في ${city.name} — اضغط لفتح مشغل الأذان والدعاء.`,
              channelId: ANDROID_CHANNEL_IDS.ADHAN,
              smallIcon: 'ic_stat_yaqeen',
              iconColor: '#184534',
              schedule: { at: new Date(exactUtcMs), allowWhileIdle: allowWhileIdlePreferred },
              extra: {
                nid,
                tag: `yaqeen-adhan-${localParts.dateKey}-${key}`,
                kind: 'adhan',
                type: 'speech',
                silentSpeech: nativeAdhanActive,
                isSpeech: true,
                prayer: key,
                label: `أذان ${prayerName}`,
                isFajr: key === 'fajr',
                voiceId,
                playAdhan: settings.adhanAutoPlay,
                phase: 'adhan',
                url: `/?speak=1&nid=${encodeURIComponent(nid)}`,
              },
            },
          });
        }
      }
    }

    const overlapsAdhan = (fireMs: number): boolean =>
      adhanTimesMs.some((at) => Math.abs(at - fireMs) <= ADHAN_PRIORITY_WINDOW_MS);

    const maxTotal = isAndroid ? MAX_SCHEDULED_ANDROID_ALERTS : MAX_SCHEDULED_IOS_ALERTS;
    const maxSalawat = isAndroid ? MAX_SCHEDULED_SALAWAT_ALERTS_ANDROID : MAX_SCHEDULED_SALAWAT_ALERTS_IOS;
    const maxIstighfar = isAndroid ? MAX_SCHEDULED_ISTIGHFAR_ALERTS_ANDROID : MAX_SCHEDULED_ISTIGHFAR_ALERTS_IOS;
    const maxDhikr = isAndroid ? MAX_SCHEDULED_DHIKR_ALERTS_ANDROID : MAX_SCHEDULED_DHIKR_ALERTS_IOS;

    const salawatEnabled = Boolean(
      settings.salawatEnabled &&
        Number.isFinite(settings.salawatIntervalMinutes) &&
        settings.salawatIntervalMinutes > 0
    );
    const istighfarEnabled = Boolean(
      settings.istighfarEnabled &&
        Number.isFinite(settings.istighfarIntervalMinutes) &&
        settings.istighfarIntervalMinutes > 0
    );
    const dhikrEnabled = Boolean(
      (settings.dhikrEnabled ?? true) &&
        Number.isFinite(settings.dhikrIntervalMinutes ?? settings.salawatIntervalMinutes ?? 30) &&
        (settings.dhikrIntervalMinutes ?? settings.salawatIntervalMinutes ?? 30) > 0
    );

    const parseHHMM = (raw: string | undefined, fallbackH: number, fallbackM: number): [number, number] => {
      if (!raw || typeof raw !== 'string') return [fallbackH, fallbackM];
      const match = raw.trim().match(/^(\d{1,2}):(\d{2})$/);
      if (!match) return [fallbackH, fallbackM];
      const h = Math.max(0, Math.min(23, Number(match[1])));
      const m = Math.max(0, Math.min(59, Number(match[2])));
      return [h, m];
    };

    const dailyReminderCandidates: Array<{
      fireAtMs: number;
      nid: string;
      title: string;
      body: string;
      kind: string;
      url: string;
    }> = [];

    if (isAndroid) {
      for (const dayOffset of [0, 1, 2, 3, 4, 5, 6]) {
        const refUtc = new Date(nowMs + dayOffset * 86_400_000);
        const lp = getCityLocalParts(refUtc, tz, city.timezoneOffset);
        const dayMidnightUtcMs = Date.UTC(lp.year, lp.month - 1, lp.day, 0, 0, 0) - lp.offsetHours * 3_600_000;
        const baseLocalDate = new Date(lp.year, lp.month - 1, lp.day, 12, 0, 0, 0);
        const dayTimes = calculatePrayerTimes(baseLocalDate, city.lat, city.lng, methodId, lp.offsetHours);
        const maghribUtcMs =
          Date.UTC(
            dayTimes.maghrib.getFullYear(),
            dayTimes.maghrib.getMonth(),
            dayTimes.maghrib.getDate(),
            dayTimes.maghrib.getHours(),
            dayTimes.maghrib.getMinutes(),
            0
          ) -
          lp.offsetHours * 3_600_000;
        const dayOfWeek = new Date(Date.UTC(lp.year, lp.month - 1, lp.day, 12, 0, 0)).getUTCDay();

        const queueDaily = (
          key: string,
          timeMs: number,
          title: string,
          body: string,
          kind: string,
          url: string
        ) => {
          if (timeMs > nowMs + 15_000 && !overlapsAdhan(timeMs)) {
            dailyReminderCandidates.push({
              fireAtMs: timeMs,
              nid: `local-${key}-${lp.dateKey}`,
              title,
              body,
              kind,
              url,
            });
          }
        };

        if (settings.morningAdhkarEnabled) {
          const [h, m] = parseHHMM(settings.morningAdhkarTime, 7, 0);
          queueDaily(
            'morning-adhkar',
            dayMidnightUtcMs + (h * 60 + m) * 60_000,
            'أذكار الصباح',
            'حان موعد أذكار الصباح — حصّن يومك بذكر الله.',
            'adhkar',
            '/?tab=adhkar-morning'
          );
        }
        if (settings.eveningAdhkarEnabled) {
          const [h, m] = parseHHMM(settings.eveningAdhkarTime, 17, 30);
          const eveningMs = Math.max(dayMidnightUtcMs + (h * 60 + m) * 60_000, maghribUtcMs);
          queueDaily(
            'evening-adhkar',
            eveningMs,
            'أذكار المساء',
            'حان موعد أذكار المساء — طمأنينة لقلبك وحفظٌ بإذن الله.',
            'adhkar',
            '/?tab=adhkar-evening'
          );
        }
        if (settings.wirdReminderEnabled) {
          const [h, m] = parseHHMM(settings.wirdReminderTime, 21, 0);
          queueDaily(
            'daily-wird',
            dayMidnightUtcMs + (h * 60 + m) * 60_000,
            'وردك القرآني اليومي',
            'لا تنسَ وردك اليومي من القرآن الكريم ولو صفحة واحدة.',
            'wird',
            '/?route=mushaf'
          );
        }
        if (settings.qiyamEnabled) {
          const [h, m] = parseHHMM(settings.qiyamTime, 3, 0);
          queueDaily(
            'qiyam',
            dayMidnightUtcMs + (h * 60 + m) * 60_000,
            'قيام الليل والوتر',
            'وقت الثلث الأخير من الليل — لا تفوّت ركعتين ودعاءً مستجاباً بإذن الله.',
            'general',
            '/?route=home'
          );
        }
        if (settings.sadaqahEnabled) {
          const [h, m] = parseHHMM(settings.sadaqahTime, 10, 30);
          queueDaily(
            'sadaqah',
            dayMidnightUtcMs + (h * 60 + m) * 60_000,
            'تذكير الصدقة اليومية',
            'ما نقص مالٌ من صدقة — تصدّق اليوم ولو بكلمة طيبة أو بسمة.',
            'general',
            '/?route=habits'
          );
        }
        if (settings.fridayEnabled && dayOfWeek === 5) {
          const [kh, km] = parseHHMM(settings.fridayKahfTime, 9, 30);
          queueDaily(
            'friday-kahf',
            dayMidnightUtcMs + (kh * 60 + km) * 60_000,
            'سورة الكهف · جمعة مباركة',
            'لا تنسَ قراءة سورة الكهف اليوم والإكثار من الصلاة على النبي ﷺ.',
            'wird',
            '/?route=mushaf&surah=18'
          );
          const [sh, sm] = parseHHMM(settings.fridaySalawatTime, 14, 0);
          queueDaily(
            'friday-salawat',
            dayMidnightUtcMs + (sh * 60 + sm) * 60_000,
            'الصلاة على النبي ﷺ يوم الجمعة',
            'أكثروا من الصلاة على النبي ﷺ في هذا اليوم المبارك وساعة الاستجابة.',
            'salawat',
            '/?kind=salawat'
          );
        }
        if (settings.fastingEnabled) {
          const checkLocalDate = new Date(lp.year, lp.month - 1, lp.day, 12, 0, 0, 0);
          const fastLabel = isFastingDayTomorrow(checkLocalDate, options?.hijriOffset ?? 0);
          if (fastLabel) {
            const [fh, fm] = parseHHMM(settings.fastingReminderTime, 20, 30);
            queueDaily(
              'fasting',
              dayMidnightUtcMs + (fh * 60 + fm) * 60_000,
              'تذكير بصيام غداً',
              `غداً بمشيئة الله: ${fastLabel}. لا تنسَ النية والسحور.`,
              'general',
              '/?route=calendar'
            );
          }
        }
      }
      if (settings.nafahatEnabled && Number.isFinite(settings.nafahatIntervalHours) && settings.nafahatIntervalHours > 0) {
        const nafIntervalMs = Math.max(1, Math.floor(settings.nafahatIntervalHours)) * 3_600_000;
        let nafAdded = 0;
        for (let step = 1; step <= 40 && nafAdded < 14; step += 1) {
          const fireMs = nowMs + step * nafIntervalMs;
          const localAt = getCityLocalParts(new Date(fireMs), tz, city.timezoneOffset);
          if (localAt.hour < 7 || localAt.hour > 23) continue;
          if (overlapsAdhan(fireMs)) continue;
          const v = QURANIC_NAFAHAT[(Math.floor(fireMs / nafIntervalMs) + step) % QURANIC_NAFAHAT.length];
          dailyReminderCandidates.push({
            fireAtMs: fireMs,
            nid: `local-nafaha-${localAt.dateKey}-${localAt.hour}-${localAt.minute}`,
            title: `نفحات قرآنية · ${v.source}`,
            body: `﴿ ${v.text} ﴾ — ${v.reflection}`,
            kind: 'nafaha',
            url: '/?kind=nafaha',
          });
          nafAdded += 1;
        }
      }
      dailyReminderCandidates.sort((a, b) => a.fireAtMs - b.fireAtMs);
    }

    adhanCandidates.sort((a, b) => a.fireAtMs - b.fireAtMs);
    reminderCandidates.sort((a, b) => a.fireAtMs - b.fireAtMs);

    const selected: LocalNotificationSchema[] = [];
    // Adhan ALWAYS gets top priority across all 7 days
    const adhanSlice = isAndroid ? adhanCandidates : adhanCandidates.slice(0, 20);
    for (const item of adhanSlice) {
      selected.push(item.notif);
      counts.adhan += 1;
    }

    const reminderBudget = isAndroid
      ? reminderCandidates.length
      : Math.max(0, Math.min(reminderCandidates.length, maxTotal - selected.length - 12));
    for (const item of reminderCandidates.slice(0, reminderBudget)) {
      selected.push(item.notif);
      counts.prayer_reminder += 1;
    }

    // 3b) Recurring Salawat (channel: 'salawat')
    if (salawatEnabled) {
      const intervalMin = Math.max(10, Math.floor(settings.salawatIntervalMinutes));
      const startHour = Number.isFinite(settings.salawatStartHour) ? settings.salawatStartHour : 7;
      const endHour = Number.isFinite(settings.salawatEndHour) ? settings.salawatEndHour : 23;
      let added = 0;
      for (let step = 1; step <= 260 && added < maxSalawat && selected.length < maxTotal; step += 1) {
        const fireMs = nowMs + step * intervalMin * 60_000;
        const localAt = getCityLocalParts(new Date(fireMs), tz, city.timezoneOffset);
        if (localAt.hour < startHour || localAt.hour > endHour) continue;
        if (overlapsAdhan(fireMs)) continue;
        const phrase = SALAWAT_PHRASES[(step - 1) % SALAWAT_PHRASES.length];
        const nid = `local-salawat-${localAt.dateKey}-${localAt.hour}-${localAt.minute}`;
        selected.push({
          id: allocateTypedId('salawat', nid),
          title: 'صلِّ على محمد ﷺ',
          body: phrase,
          channelId: ANDROID_CHANNEL_IDS.SALAWAT,
          smallIcon: 'ic_stat_yaqeen',
          iconColor: '#9A7B3E',
          schedule: { at: new Date(fireMs), allowWhileIdle: allowWhileIdlePreferred },
          extra: {
            nid,
            tag: `yaqeen-salawat-${nid}`,
            kind: 'salawat',
            type: 'speech',
            silentSpeech: false,
            isSpeech: true,
            playAdhan: false,
            label: 'صلِّ على محمد ﷺ',
            text: phrase,
            url: '/?kind=salawat',
          },
        });
        added += 1;
        counts.salawat += 1;
      }
    }

    // 3c) Recurring Istighfar (channel: 'istighfar') — stagger +2m when interval matches Salawat so two alarms never collide on the same ms
    if (istighfarEnabled) {
      const intervalMin = Math.max(10, Math.floor(settings.istighfarIntervalMinutes));
      const salawatIntervalMin = salawatEnabled ? Math.max(10, Math.floor(settings.salawatIntervalMinutes)) : 0;
      const istighfarPhaseShiftMs = salawatEnabled && salawatIntervalMin === intervalMin ? 2 * 60_000 : 0;
      let added = 0;
      for (let step = 1; step <= 260 && added < maxIstighfar && selected.length < maxTotal; step += 1) {
        const fireMs = nowMs + istighfarPhaseShiftMs + step * intervalMin * 60_000;
        const localAt = getCityLocalParts(new Date(fireMs), tz, city.timezoneOffset);
        if (localAt.hour < 7 || localAt.hour > 23) continue;
        if (overlapsAdhan(fireMs)) continue;
        const phrase = ISTIGHFAR_PHRASES[(step - 1) % ISTIGHFAR_PHRASES.length];
        const nid = `local-istighfar-${localAt.dateKey}-${localAt.hour}-${localAt.minute}`;
        selected.push({
          id: allocateTypedId('istighfar', nid),
          title: 'أستغفر الله العظيم',
          body: phrase,
          channelId: ANDROID_CHANNEL_IDS.ISTIGHFAR,
          smallIcon: 'ic_stat_yaqeen',
          iconColor: '#184534',
          schedule: { at: new Date(fireMs), allowWhileIdle: allowWhileIdlePreferred },
          extra: {
            nid,
            tag: `yaqeen-istighfar-${nid}`,
            kind: 'istighfar',
            type: 'speech',
            silentSpeech: false,
            isSpeech: true,
            playAdhan: false,
            label: 'أستغفر الله العظيم',
            text: phrase,
            url: '/?kind=istighfar',
          },
        });
        added += 1;
        counts.istighfar += 1;
      }
    }

    // 3d) Recurring «اذكر الله» (channel: 'dhikr') — offset slightly so it doesn't collide with Salawat
    if (dhikrEnabled) {
      const intervalMin = Math.max(
        10,
        Math.floor(settings.dhikrIntervalMinutes ?? settings.salawatIntervalMinutes ?? 30)
      );
      const startHour = Number.isFinite(settings.dhikrStartHour) ? (settings.dhikrStartHour as number) : 7;
      const endHour = Number.isFinite(settings.dhikrEndHour) ? (settings.dhikrEndHour as number) : 23;
      const phaseShiftMs = Math.round(intervalMin * 0.5) * 60_000;
      let added = 0;
      for (let step = 0; step <= 260 && added < maxDhikr && selected.length < maxTotal; step += 1) {
        const fireMs = nowMs + phaseShiftMs + step * intervalMin * 60_000;
        if (fireMs <= nowMs + 60_000) continue;
        const localAt = getCityLocalParts(new Date(fireMs), tz, city.timezoneOffset);
        if (localAt.hour < startHour || localAt.hour > endHour) continue;
        if (overlapsAdhan(fireMs)) continue;
        const nid = `local-dhikr-${localAt.dateKey}-${localAt.hour}-${localAt.minute}`;
        selected.push({
          id: allocateTypedId('dhikr', nid),
          title: 'اذكر الله',
          body: DHIKR_PHRASE,
          channelId: ANDROID_CHANNEL_IDS.DHIKR,
          smallIcon: 'ic_stat_yaqeen',
          iconColor: '#184534',
          schedule: { at: new Date(fireMs), allowWhileIdle: allowWhileIdlePreferred },
          extra: {
            nid,
            tag: `yaqeen-dhikr-${nid}`,
            kind: 'dhikr',
            type: 'speech',
            silentSpeech: false,
            isSpeech: true,
            playAdhan: false,
            label: 'اذكر الله',
            text: DHIKR_PHRASE,
            url: '/?kind=dhikr',
          },
        });
        added += 1;
        counts.dhikr += 1;
      }
    }

    if (dailyReminderCandidates.length > 0 && isAndroid) {
      const hasNativeReminderBridge = typeof (window as unknown as {
        YaqeenNative?: { syncReminderSchedule?: (jsonPayload: string) => string };
      }).YaqeenNative?.syncReminderSchedule === 'function';
      const dailyCap = hasNativeReminderBridge
        ? 60
        : Math.min(28, Math.max(0, maxTotal - selected.length));
      for (const rem of dailyReminderCandidates.slice(0, dailyCap)) {
        selected.push({
          id: allocateTypedId('daily', rem.nid),
          title: rem.title,
          body: rem.body,
          channelId: ANDROID_CHANNELS.REMINDERS,
          smallIcon: 'ic_stat_yaqeen',
          iconColor: '#184534',
          schedule: { at: new Date(rem.fireAtMs), allowWhileIdle: allowWhileIdlePreferred },
          extra: {
            nid: rem.nid,
            tag: `yaqeen-${rem.nid}`,
            kind: rem.kind,
            type: 'speech',
            silentSpeech: false,
            isSpeech: true,
            playAdhan: false,
            label: rem.title,
            text: rem.body,
            url: rem.url,
          },
        });
        counts.daily += 1;
      }
    }

    const cappedSelected = selected.slice(0, maxTotal);
    if (cappedSelected.length === 0) {
      writeLocalJson(LS_SCHEDULE_META_KEY, {
        lastScheduledAt: nowMs,
        count: 0,
        exactAlarmStatus,
        fallbackUsed: false,
        cityId: city.id,
        cityName: city.name,
        methodId,
        dateKey: todayParts.dateKey,
        counts,
      } satisfies NativeScheduleMeta);
      return { total: 0, counts, missingRawSounds, error: null };
    }

    // 4) Schedule via native Android AlarmManager (NotificationReceiver + YaqeenAdhanReceiver) when available
    let fallbackUsed = exactAlarmStatus === 'denied';
    let fallbackError: string | null = null;
    let scheduledTotal = cappedSelected.length;

    const nativeBridge = isAndroid
      ? (window as unknown as {
          YaqeenNative?: { syncReminderSchedule?: (jsonPayload: string) => string };
        }).YaqeenNative
      : undefined;

    if (isAndroid && typeof nativeBridge?.syncReminderSchedule === 'function') {
      const allReminderItems = selected
        .filter((n) => n.extra?.kind !== 'adhan')
        .map((n) => ({
          id: n.id,
          atMs: n.schedule?.at ? new Date(n.schedule.at).getTime() : 0,
          title: n.title || 'يقين',
          body: n.body || '',
          channelId: n.channelId || ANDROID_CHANNEL_IDS.DHIKR,
          kind: typeof n.extra?.kind === 'string' ? n.extra.kind : 'dhikr',
          alarmKey: typeof n.extra?.nid === 'string' ? n.extra.nid : `rem-${n.id}`,
        }))
        .filter((a) => a.atMs > nowMs + 5000)
        .sort((a, b) => a.atMs - b.atMs);
      const reminderPayload = {
        alarms: allReminderItems.slice(0, 260),
      };

      try {
        const rawRes = nativeBridge.syncReminderSchedule(JSON.stringify(reminderPayload));
        const parsed = JSON.parse(rawRes || '{}') as {
          ok?: boolean;
          count?: number;
          error?: string;
        };
        if (parsed.ok) {
          const adhanOk = syncNativeAdhanSchedule(settings, city, methodId);
          // Count native Adhan alarms + native Reminder alarms (no duplicates via Capacitor)
          scheduledTotal = (parsed.count ?? 0) + (adhanOk ? counts.adhan : 0);
          if (parsed.error) fallbackError = parsed.error.slice(0, 180);
          if (oldYaqeenIds.length > 0) {
            await LocalNotifications.cancel({
              notifications: oldYaqeenIds.map((id) => ({ id })),
            }).catch(() => undefined);
          }
          // If native Adhan bridge failed for any reason, schedule Adhan via LocalNotifications so nothing is lost
          if (!adhanOk) {
            const adhanOnly = cappedSelected.filter((n) => n.extra?.kind === 'adhan');
            if (adhanOnly.length > 0) {
              await LocalNotifications.schedule({ notifications: adhanOnly }).catch(() => undefined);
              scheduledTotal = (parsed.count ?? 0) + adhanOnly.length;
            }
          }
        } else {
          throw new Error(parsed.error || 'native-reminder-schedule-failed');
        }
      } catch (nativeErr) {
        fallbackUsed = true;
        const msg = nativeErr instanceof Error ? nativeErr.message : String(nativeErr);
        fallbackError = `native: ${msg}`.slice(0, 180);
        await LocalNotifications.schedule({ notifications: cappedSelected });
        syncNativeAdhanSchedule(settings, city, methodId);
      }
    } else {
      // Fallback for older APKs or iOS: Capacitor LocalNotifications (with safe fallbacks for restricted ROMs)
      try {
        await LocalNotifications.schedule({ notifications: cappedSelected });
      } catch (err1) {
        fallbackUsed = true;
        const msg1 = err1 instanceof Error ? err1.message : String(err1);
        fallbackError = `exact/icon: ${msg1}`.slice(0, 180);
        console.warn('[YaqeenNotifications] Primary schedule failed, retrying without allowWhileIdle:', err1);
        const relaxed = cappedSelected.map((n) => ({
          ...n,
          schedule: n.schedule?.at ? { at: n.schedule.at, allowWhileIdle: false } : n.schedule,
        }));
        try {
          await LocalNotifications.schedule({ notifications: relaxed });
        } catch (err2) {
          const msg2 = err2 instanceof Error ? err2.message : String(err2);
          fallbackError = `relaxed: ${msg2}`.slice(0, 180);
          console.warn('[YaqeenNotifications] Relaxed schedule failed, retrying without smallIcon:', err2);
          const minimal = relaxed.map(({ smallIcon: _si, ...rest }) => rest);
          await LocalNotifications.schedule({ notifications: minimal });
        }
      }

      // 5) Safe Diff/Replace: ONLY cancel obsolete IDs AFTER the new schedule succeeded!
      const nextIdSet = new Set(cappedSelected.map((n) => n.id));
      const obsoleteIds = oldYaqeenIds.filter((id) => !nextIdSet.has(id));
      if (obsoleteIds.length > 0) {
        await LocalNotifications.cancel({
          notifications: obsoleteIds.map((id) => ({ id })),
        }).catch((cancelErr) => {
          console.warn('[YaqeenNotifications] Failed to cancel obsolete IDs:', cancelErr);
        });
      }

      syncNativeAdhanSchedule(settings, city, methodId);
    }

    writeLocalJson(LS_SCHEDULE_META_KEY, {
      lastScheduledAt: nowMs,
      count: scheduledTotal,
      exactAlarmStatus,
      fallbackUsed,
      cityId: city.id,
      cityName: city.name,
      methodId,
      dateKey: todayParts.dateKey,
      counts,
      ...(fallbackError ? { lastError: fallbackError } : {}),
    } satisfies NativeScheduleMeta);

    return { total: scheduledTotal, counts, missingRawSounds, error: fallbackError };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[YaqeenNotifications] scheduleAndroidPrayerNotificationsWithReport failed:', err);
    writeLocalJson(LS_SCHEDULE_META_KEY, {
      lastScheduledAt: existingMeta?.lastScheduledAt ?? 0,
      count: existingMeta?.count ?? 0,
      exactAlarmStatus: await checkExactAlarmPermission(),
      fallbackUsed: true,
      cityId: city.id,
      cityName: city.name,
      methodId,
      dateKey: todayParts.dateKey,
      counts: existingMeta?.counts ?? counts,
      lastError: msg.slice(0, 180),
    } satisfies NativeScheduleMeta);
    return { total: 0, counts, missingRawSounds, error: msg.slice(0, 180) };
  }
}

export async function scheduleAndroidPrayerNotifications(
  settings: NotificationSettings,
  city: CityInfo,
  methodId: CalculationMethodId,
  options?: { requestPermissionIfNeeded?: boolean; hijriOffset?: number }
): Promise<number> {
  const report = await scheduleAndroidPrayerNotificationsWithReport(settings, city, methodId, options);
  return report.total;
}

/**
 * Schedules a dedicated 10-second test notification for ONE of the 5 independent types
 * on its own channel so the user can close the app from Recents and verify delivery.
 */
export async function scheduleSingleTypeTest10s(
  kind: YaqeenAlertType,
  settings: NotificationSettings,
  cityName: string
): Promise<{ ok: boolean; error?: string; channelId: string; missingRawSound: boolean }> {
  const channelId = ANDROID_CHANNEL_IDS[kind.toUpperCase() as keyof typeof ANDROID_CHANNEL_IDS];
  const missingRaw = getMissingRawSounds().includes(kind);
  if (!isCapacitorNative() || !isPluginAvailable('LocalNotifications')) {
    return {
      ok: false,
      channelId,
      missingRawSound: missingRaw,
      error: 'اختبار إغلاق التطبيق متاح داخل تطبيق أندرويد فقط (ليس داخل المتصفح).',
    };
  }
  try {
    const perms = await LocalNotifications.checkPermissions();
    if (perms.display !== 'granted') {
      const req = await LocalNotifications.requestPermissions();
      if (req.display !== 'granted') {
        return {
          ok: false,
          channelId,
          missingRawSound: missingRaw,
          error: 'تم رفض إذن الإشعارات (POST_NOTIFICATIONS).',
        };
      }
    }
    if (isAndroidNative()) {
      await ensureYaqeenAndroidChannels();
    }
    const exactAlarmStatus = await checkExactAlarmPermission();
    const fireAt = new Date(Date.now() + 10_000);
    const nid = `test10s-${kind}-${Date.now()}`;

    const map: Record<YaqeenAlertType, { id: number; title: string; body: string; color: string; playAdhan: boolean }> = {
      adhan: {
        id: TEST_NOTIF_ID_ADHAN,
        title: 'اختبار الأذان (بعد ١٠ ثوانٍ)',
        body: `حان الآن موعد الأذان في ${cityName} — قناة ${ANDROID_CHANNEL_IDS.ADHAN}.`,
        color: '#184534',
        playAdhan: true,
      },
      prayer_reminder: {
        id: TEST_NOTIF_ID_PRE_PRAYER,
        title: 'اختبار تنبيه ما قبل الصلاة (بعد ١٠ ثوانٍ)',
        body: `اقتربت الصلاة في ${cityName} — قناة ${ANDROID_CHANNEL_IDS.PRAYER_REMINDER}.`,
        color: '#184534',
        playAdhan: false,
      },
      salawat: {
        id: TEST_NOTIF_ID_SALAWAT,
        title: 'صلِّ على محمد ﷺ',
        body: 'اللهم صلِّ على سيدنا محمد',
        color: '#9A7B3E',
        playAdhan: false,
      },
      istighfar: {
        id: TEST_NOTIF_ID_ISTIGHFAR,
        title: 'الاستغفار',
        body: 'أستغفر الله العظيم',
        color: '#184534',
        playAdhan: false,
      },
      dhikr: {
        id: TEST_NOTIF_ID_DHIKR,
        title: 'اذكر الله',
        body: DHIKR_PHRASE,
        color: '#184534',
        playAdhan: false,
      },
    };
    const spec = map[kind];
    await LocalNotifications.schedule({
      notifications: [
        {
          id: spec.id,
          title: spec.title,
          body: spec.body,
          channelId,
          smallIcon: 'ic_stat_yaqeen',
          iconColor: spec.color,
          schedule: { at: fireAt, allowWhileIdle: exactAlarmStatus !== 'denied' },
          extra: {
            nid,
            tag: `yaqeen-test10s-${kind}`,
            kind: kind === 'prayer_reminder' ? 'prayer-reminder' : kind,
            type: 'speech',
            isSpeech: true,
            playAdhan: spec.playAdhan,
            voiceId: settings.adhanVoiceId,
            label: spec.title,
            text: spec.body,
            url: '/',
          },
        },
      ],
    });
    return { ok: true, channelId, missingRawSound: missingRaw };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, channelId, missingRawSound: missingRaw, error: msg.slice(0, 180) };
  }
}

/**
 * Schedules ONE real notification 60 seconds from now using the exact same
 * AlarmManager scheduling pipeline used for real prayer & dhikr alerts
 * so the user can swipe/close the app completely and verify closed-app delivery.
 */
export async function scheduleOneMinuteTestNotification(
  cityName: string
): Promise<{
  ok: boolean;
  triggerAtMs?: number;
  method?: string;
  canExact?: boolean;
  channelId: string;
  error?: string;
}> {
  const channelId = ANDROID_CHANNEL_IDS.DHIKR;
  if (!isCapacitorNative()) {
    return {
      ok: false,
      channelId,
      error: 'اختبار «بعد دقيقة» عبر AlarmManager متاح داخل تطبيق أندرويد فقط.',
    };
  }
  try {
    if (isPluginAvailable('LocalNotifications')) {
      const perms = await LocalNotifications.checkPermissions();
      if (perms.display !== 'granted') {
        const req = await LocalNotifications.requestPermissions();
        if (req.display !== 'granted') {
          return {
            ok: false,
            channelId,
            error: 'تم رفض إذن الإشعارات (POST_NOTIFICATIONS).',
          };
        }
      }
    }
    if (isAndroidNative()) {
      await ensureYaqeenAndroidChannels();
    }

    const title = 'اختبار إشعار يقين بعد دقيقة';
    const body = `سبحان الله وبحمده، سبحان الله العظيم · (${cityName}) — وصل التنبيه والتطبيق مغلق.`;

    // Primary path on Android: native AlarmManager -> NotificationReceiver -> NotificationManager
    if (isAndroidNative()) {
      const bridge = (window as unknown as {
        YaqeenNative?: {
          scheduleTestAlarm60s?: (t: string, b: string, c: string) => string;
        };
      }).YaqeenNative;
      if (typeof bridge?.scheduleTestAlarm60s === 'function') {
        const raw = bridge.scheduleTestAlarm60s(title, body, channelId);
        const parsed = JSON.parse(raw || '{}') as {
          ok?: boolean;
          triggerAtMs?: number;
          method?: string;
          canExact?: boolean;
          channelId?: string;
          error?: string;
        };
        if (parsed.ok) {
          return {
            ok: true,
            triggerAtMs: parsed.triggerAtMs,
            method: parsed.method || 'AlarmManager',
            canExact: Boolean(parsed.canExact),
            channelId: parsed.channelId || channelId,
          };
        }
        const errorText =
          parsed.error === 'notifications-disabled'
            ? 'إشعارات التطبيق معطّلة من إعدادات نظام أندرويد (POST_NOTIFICATIONS).'
            : parsed.error || 'تعذّر جدولة اختبار AlarmManager.';
        return {
          ok: false,
          channelId,
          error: errorText,
        };
      }
    }

    // Fallback for older APKs / iOS: Capacitor LocalNotifications with the exact same 60s schedule
    const exactAlarmStatus = await checkExactAlarmPermission();
    const fireAtMs = Date.now() + 60_000;
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 709060,
          title,
          body,
          channelId,
          smallIcon: 'ic_stat_yaqeen',
          iconColor: '#184534',
          schedule: { at: new Date(fireAtMs), allowWhileIdle: exactAlarmStatus !== 'denied' },
          extra: {
            nid: `test60s-${fireAtMs}`,
            tag: 'yaqeen-test60s',
            kind: 'dhikr',
            type: 'speech',
            isSpeech: true,
            playAdhan: false,
            label: title,
            text: body,
            url: '/?kind=dhikr',
          },
        },
      ],
    });
    return {
      ok: true,
      triggerAtMs: fireAtMs,
      method: exactAlarmStatus === 'denied' ? 'LocalNotifications(inexact)' : 'LocalNotifications(exact)',
      canExact: exactAlarmStatus === 'granted',
      channelId,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, channelId, error: msg.slice(0, 180) };
  }
}

/* -------------------------------------------------------------------------- */
/*  Diagnostic Test Notifications & Status Snapshot                           */
/* -------------------------------------------------------------------------- */

export async function sendNativeDiagnosticNotification(
  kind: NativeDiagnosticKind,
  voiceId: NotificationSettings['adhanVoiceId'],
  cityName: string,
  prayerLabel = 'الظهر',
  leadMinutes = 10,
  customTitle?: string,
  customBody?: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isCapacitorNative() || !isPluginAvailable('LocalNotifications')) {
    return { ok: false, error: 'إضافة الإشعارات المحلية غير متاحة خارج تطبيق الهاتف.' };
  }
  try {
    const perms = await LocalNotifications.checkPermissions();
    if (perms.display !== 'granted') {
      const req = await LocalNotifications.requestPermissions();
      if (req.display !== 'granted') {
        return { ok: false, error: 'تم رفض إذن الإشعارات من إعدادات الجهاز.' };
      }
    }
    if (isAndroidNative()) {
      await ensureYaqeenAndroidChannels();
    }

    const exactAlarmStatus = await checkExactAlarmPermission();
    const fireAt = new Date(Date.now() + 2500);
    const nid = `diag-${kind}-${Date.now()}`;
    const isFajr = voiceId === 'fajr-alafasy';

    let notifId = TEST_NOTIF_ID_GENERAL;
    let title = customTitle?.trim() || 'تنبيه من يقين';
    let body = customBody?.trim() || 'إشعار تجريبي من تطبيق يقين يعمل بنجاح.';
    let channelId: string = ANDROID_CHANNELS.REMINDERS;
    let iconColor = '#184534';
    let extra: Record<string, unknown> = {
      nid,
      tag: `yaqeen-diag-${kind}-${nid}`,
      kind,
      url: '/',
    };

    if (kind === 'adhan') {
      notifId = TEST_NOTIF_ID_ADHAN;
      title =
        customTitle?.trim() ||
        (isFajr ? 'حان الآن موعد أذان الفجر (اختبار)' : 'حان الآن موعد الأذان (اختبار)');
      body =
        customBody?.trim() ||
        'سيعمل صوت الأذان تلقائياً — اضغط لفتح مشغل الأذان والدعاء.';
      channelId = ANDROID_CHANNELS.REMINDERS;
      extra = {
        nid,
        tag: `yaqeen-diag-adhan-${nid}`,
        kind: 'adhan',
        type: 'speech',
        silentSpeech: false,
        isSpeech: true,
        label: isFajr ? 'أذان الفجر المبارك' : 'تجربة الأذان والدعاء',
        isFajr,
        voiceId,
        playAdhan: true,
        phase: 'adhan',
        url: `/?speak=1&nid=${encodeURIComponent(nid)}`,
      };
    } else if (kind === 'pre-prayer') {
      notifId = TEST_NOTIF_ID_PRE_PRAYER;
      title = customTitle?.trim() || `اقتربت صلاة ${prayerLabel} (اختبار)`;
      body =
        customBody?.trim() ||
        `متبقٍ ${leadMinutes} دقائق على أذان ${prayerLabel} في ${cityName} — اختبار تنبيه قبل الصلاة.`;
      channelId = ANDROID_CHANNELS.REMINDERS;
      extra = {
        nid,
        tag: `yaqeen-diag-pre-${nid}`,
        kind: 'prayer-reminder',
        type: 'speech',
        isSpeech: true,
        playAdhan: false,
        label: title,
        text: body,
        url: `/?nid=${encodeURIComponent(nid)}`,
      };
    } else if (kind === 'salawat') {
      notifId = TEST_NOTIF_ID_SALAWAT;
      const salawatText = customBody?.trim() || SALAWAT_PHRASES[0];
      title = customTitle?.trim() || 'صلِّ على محمد ﷺ';
      body = salawatText;
      channelId = ANDROID_CHANNELS.REMINDERS;
      iconColor = '#9A7B3E';
      extra = {
        nid,
        tag: `yaqeen-diag-salawat-${nid}`,
        kind: 'salawat',
        type: 'speech',
        silentSpeech: false,
        isSpeech: true,
        playAdhan: false,
        label: title,
        text: salawatText,
        url: '/?kind=salawat',
      };
    } else if (kind === 'istighfar') {
      notifId = TEST_NOTIF_ID_ISTIGHFAR;
      const istText = customBody?.trim() || ISTIGHFAR_PHRASES[0];
      title = customTitle?.trim() || 'ذكر واستغفار وتسبيح';
      body = istText;
      channelId = ANDROID_CHANNELS.REMINDERS;
      extra = {
        nid,
        tag: `yaqeen-diag-istighfar-${nid}`,
        kind: 'istighfar',
        type: 'speech',
        silentSpeech: false,
        isSpeech: true,
        playAdhan: false,
        label: title,
        text: istText,
        url: '/?kind=istighfar',
      };
    } else if (kind === 'dhikr') {
      notifId = TEST_NOTIF_ID_DHIKR;
      const dhikrText = customBody?.trim() || DHIKR_PHRASE;
      title = customTitle?.trim() || 'اذكر الله';
      body = dhikrText;
      channelId = ANDROID_CHANNEL_IDS.DHIKR;
      extra = {
        nid,
        tag: `yaqeen-diag-dhikr-${nid}`,
        kind: 'dhikr',
        type: 'speech',
        silentSpeech: false,
        isSpeech: true,
        playAdhan: false,
        label: title,
        text: dhikrText,
        url: '/?kind=dhikr',
      };
    } else if (kind === 'nafaha') {
      notifId = TEST_NOTIF_ID_NAFAHA;
      title = customTitle?.trim() || 'نفحات قرآنية';
      body = customBody?.trim() || 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ';
      channelId = ANDROID_CHANNELS.REMINDERS;
      extra = {
        nid,
        tag: `yaqeen-diag-nafaha-${nid}`,
        kind: 'nafaha',
        type: 'speech',
        silentSpeech: false,
        isSpeech: true,
        playAdhan: false,
        label: title,
        text: body,
        url: '/?kind=nafaha',
      };
    } else {
      notifId = TEST_NOTIF_ID_GENERAL;
      title = customTitle?.trim() || 'صلِّ على محمد ﷺ';
      body = customBody?.trim() || SALAWAT_PHRASES[0];
      channelId = ANDROID_CHANNELS.REMINDERS;
      extra = {
        nid,
        tag: `yaqeen-diag-general-${nid}`,
        kind: 'salawat',
        type: 'speech',
        isSpeech: true,
        playAdhan: false,
        label: title,
        text: body,
        url: '/?kind=salawat',
      };
    }

    const diagNotif: LocalNotificationSchema = {
      id: notifId,
      title,
      body,
      channelId,
      smallIcon: 'ic_stat_yaqeen',
      iconColor,
      schedule: { at: fireAt, allowWhileIdle: exactAlarmStatus !== 'denied' },
      extra,
    };

    try {
      await LocalNotifications.schedule({ notifications: [diagNotif] });
    } catch (err1) {
      console.warn('[YaqeenNotifications] Diagnostic schedule failed, retrying without allowWhileIdle:', err1);
      try {
        await LocalNotifications.schedule({
          notifications: [{ ...diagNotif, schedule: { at: fireAt, allowWhileIdle: false } }],
        });
      } catch (err2) {
        console.warn('[YaqeenNotifications] Diagnostic relaxed schedule failed, retrying without smallIcon:', err2);
        const { smallIcon: _si, ...minimal } = diagNotif;
        await LocalNotifications.schedule({
          notifications: [{ ...minimal, schedule: { at: fireAt, allowWhileIdle: false } }],
        });
      }
    }
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[YaqeenNotifications] sendNativeDiagnosticNotification failed:', err);
    const prev = readLocalJson<NativeScheduleMeta>(LS_SCHEDULE_META_KEY);
    if (prev) {
      writeLocalJson(LS_SCHEDULE_META_KEY, {
        ...prev,
        lastError: `test(${kind}): ${msg}`.slice(0, 180),
      } satisfies NativeScheduleMeta);
    } else {
      writeLocalJson(LS_SCHEDULE_META_KEY, {
        lastScheduledAt: 0,
        count: 0,
        exactAlarmStatus: 'unknown',
        fallbackUsed: true,
        cityId: '',
        cityName,
        methodId: 'umm_al_qura',
        dateKey: '',
        lastError: `test(${kind}): ${msg}`.slice(0, 180),
      } satisfies NativeScheduleMeta);
    }
    return { ok: false, error: msg };
  }
}

/**
 * Quietly pre-caches Adhan, Iqamah, Post-Adhan Dua, Salawat, and Istighfar MP3s
 * inside Android native mode whenever online so they work completely offline with zero
 * manual "حفظ بدون نت" buttons needed.
 */
let preloadStarted = false;
export async function preloadAllAndroidAdhanAudio(): Promise<void> {
  if (!isAndroidNative() || preloadStarted) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  preloadStarted = true;
  try {
    const adhanUrls = [
      ...ADHAN_VOICES.map((v) => v.url),
      IQAMAH_AUDIO_URL,
      POST_ADHAN_DUA_AUDIO_URL,
    ];
    const dhikrUrls = [...SALAWAT_AUDIO_URLS, ...ISTIGHFAR_AUDIO_URLS];
    await Promise.all([
      preloadOfflineAudioPack('yaqeen-adhan-audio-v2', adhanUrls, 2),
      preloadOfflineAudioPack('yaqeen-notif-voice-v1', dhikrUrls, 2),
    ]);
  } catch {
    preloadStarted = false;
  }
}

export async function getNativeNotificationDiagnostics(): Promise<NativeNotificationDiagnostics> {
  const native = isCapacitorNative();
  const android = isAndroidNative();
  const ios = isIosNative();
  const platform = (() => {
    try {
      return Capacitor.getPlatform();
    } catch {
      return 'web';
    }
  })();

  const perms = await checkNativeNotificationPermissions();
  const exactAlarmStatus = await checkExactAlarmPermission();
  const batteryOptimizationStatus = await checkBatteryOptimizationStatus();
  const meta = readLocalJson<NativeScheduleMeta>(LS_SCHEDULE_META_KEY);
  const events = readLocalJson<NativeDiagEvents>(LS_NATIVE_DIAG_EVENTS_KEY);
  const token = readLocalJson<string>(LS_NATIVE_PUSH_TOKEN_KEY);
  const pushStatus = readLocalJson<string>(LS_NATIVE_PUSH_STATUS_KEY);

  let remindersChannelReady = !android;
  let adhanChannelReady = !android;
  let channelsCount = 0;

  if (android && isPluginAvailable('LocalNotifications')) {
    try {
      const chRes = await LocalNotifications.listChannels();
      const channels = chRes?.channels ?? [];
      channelsCount = channels.length;
      const v2ReminderIds = [
        ANDROID_CHANNEL_IDS.PRAYER_REMINDER,
        ANDROID_CHANNEL_IDS.SALAWAT,
        ANDROID_CHANNEL_IDS.ISTIGHFAR,
        ANDROID_CHANNEL_IDS.DHIKR,
      ];
      remindersChannelReady =
        v2ReminderIds.every((id) => channels.some((c) => c.id === id)) ||
        channels.some((c) => c.id === ANDROID_CHANNELS.REMINDERS);
      adhanChannelReady =
        channels.some((c) => c.id === ANDROID_CHANNEL_IDS.ADHAN) ||
        channels.some((c) => c.id === ANDROID_CHANNELS.SILENT_SPEECH);
    } catch {
      remindersChannelReady = false;
      adhanChannelReady = false;
    }
  }

  let pendingList: Array<{ id: number; title?: string; at?: string }> = [];
  let nextPrayerAlarm: { id: number; title?: string; at?: string } | null = null;
  let pendingTotalCount = 0;
  let pendingPrayerCount = 0;
  const pendingCountsByType: ScheduleCounts = emptyScheduleCounts();
  let pendingReadFailed: string | null = null;
  if (native && isPluginAvailable('LocalNotifications')) {
    try {
      const pending = await LocalNotifications.getPending();
      const items = pending?.notifications ?? [];
      pendingTotalCount = items.length;
      for (const n of items) {
        if (typeof n.id !== 'number') continue;
        for (const key of Object.keys(TYPE_ID_RANGES) as Array<keyof typeof TYPE_ID_RANGES>) {
          const [minId, maxId] = TYPE_ID_RANGES[key];
          if (n.id >= minId && n.id <= maxId) {
            pendingCountsByType[key] += 1;
            break;
          }
        }
      }
      const normalized = items
        .map((n) => {
          const atDate = n.schedule?.at ? new Date(n.schedule.at) : null;
          const atMs = atDate && Number.isFinite(atDate.getTime()) ? atDate.getTime() : Number.POSITIVE_INFINITY;
          return {
            id: n.id,
            title: n.title,
            at: atDate && Number.isFinite(atDate.getTime()) ? atDate.toISOString() : n.schedule?.at ? String(n.schedule.at) : undefined,
            atMs,
          };
        })
        .sort((a, b) => a.atMs - b.atMs);
      pendingList = normalized.slice(0, 8).map(({ id, title, at }) => ({ id, title, at }));
      const nextPrayerItem = normalized.find(
        (n) => typeof n.id === 'number' && n.id >= PRAYER_ALARM_ID_MIN && n.id <= PRAYER_ALARM_ID_MAX && n.atMs > Date.now()
      );
      nextPrayerAlarm = nextPrayerItem
        ? { id: nextPrayerItem.id, title: nextPrayerItem.title, at: nextPrayerItem.at }
        : null;
      pendingPrayerCount = items.filter(
        (n) => typeof n.id === 'number' && n.id >= PRAYER_ALARM_ID_MIN && n.id <= DHIKR_ALARM_ID_MAX
      ).length;
    } catch (pendingErr) {
      pendingReadFailed = pendingErr instanceof Error ? pendingErr.message : String(pendingErr);
      console.warn('[YaqeenNotifications] LocalNotifications.getPending failed:', pendingErr);
    }
  }

  let nativeAdhanResult: string | null = null;
  let nativeAdhanScheduledCount = 0;
  let nativeReminderScheduledCount = 0;
  let nativeReminderLastError: string | null = null;
  let nativeReminderDeliveredAt: number | null = null;
  let nativeReminderDeliveredLabel: string | null = null;
  let nativeFirstFive: Array<{ id: number; title?: string; at?: string }> = [];
  if (android) {
    try {
      const win = window as unknown as {
        YaqeenNative?: {
          getLastAdhanStatus?: () => string;
          getReminderScheduleSummary?: () => string;
        };
      };
      if (typeof win.YaqeenNative?.getLastAdhanStatus === 'function') {
        const parsed = JSON.parse(win.YaqeenNative.getLastAdhanStatus() || '{}') as {
          lastAdhanResult?: string;
          scheduledCount?: number;
        };
        if (parsed.lastAdhanResult) nativeAdhanResult = parsed.lastAdhanResult;
        if (typeof parsed.scheduledCount === 'number') nativeAdhanScheduledCount = parsed.scheduledCount;
      }
      if (typeof win.YaqeenNative?.getReminderScheduleSummary === 'function') {
        const summary = JSON.parse(win.YaqeenNative.getReminderScheduleSummary() || '{}') as {
          scheduledCount?: number;
          lastError?: string;
          lastDeliveredAt?: number;
          lastDeliveredLabel?: string;
          firstFive?: Array<{ atMs?: number; title?: string; kind?: string }>;
        };
        if (typeof summary.scheduledCount === 'number') nativeReminderScheduledCount = summary.scheduledCount;
        if (summary.lastError) nativeReminderLastError = summary.lastError;
        if (summary.lastDeliveredAt) nativeReminderDeliveredAt = summary.lastDeliveredAt;
        if (summary.lastDeliveredLabel) nativeReminderDeliveredLabel = summary.lastDeliveredLabel;
        if (Array.isArray(summary.firstFive)) {
          nativeFirstFive = summary.firstFive
            .filter((r) => typeof r.atMs === 'number' && r.atMs > 0)
            .map((r, idx) => ({
              id: 810000 + idx,
              title: r.title,
              at: new Date(r.atMs as number).toISOString(),
            }));
        }
      }
    } catch {
      // ignore native status parse errors
    }
  }

  const nativeTotal = nativeAdhanScheduledCount + nativeReminderScheduledCount;
  const useNativeStats = android && nativeTotal > 0;
  const missingRawSounds = getMissingRawSounds();

  return {
    isNative: native,
    isAndroid: android,
    isIos: ios,
    platform,
    localPermission: perms.local,
    pushPermission: perms.push,
    exactAlarmStatus,
    batteryOptimizationStatus,
    remindersChannelReady,
    adhanChannelReady,
    channelsCount,
    pendingCount: useNativeStats
      ? nativeTotal
      : pendingReadFailed
      ? (meta?.count ?? 0)
      : pendingTotalCount,
    pendingPrayerCount: useNativeStats ? nativeAdhanScheduledCount : pendingPrayerCount,
    pendingCountsByType: useNativeStats
      ? (meta?.counts ?? pendingCountsByType)
      : pendingReadFailed
      ? (meta?.counts ?? pendingCountsByType)
      : pendingCountsByType,
    missingRawSounds,
    pendingPreview: useNativeStats && nativeFirstFive.length > 0 ? nativeFirstFive : pendingList,
    nextPrayerAlarm,
    lastScheduledAt: meta?.lastScheduledAt ?? null,
    lastScheduledCount: meta?.count ?? 0,
    lastScheduleError: nativeReminderLastError ?? meta?.lastError ?? null,
    lastTriggeredAt: events?.lastTriggeredAt ?? null,
    lastTriggeredLabel: events?.lastTriggeredLabel ?? null,
    lastDeliveredAt: nativeReminderDeliveredAt ?? events?.lastDeliveredAt ?? null,
    lastDeliveredLabel: nativeReminderDeliveredLabel ?? events?.lastDeliveredLabel ?? null,
    lastAdhanResult: nativeAdhanResult ?? events?.lastAdhanResult ?? null,
    rebootRestorationStatus: android ? 'configured' : 'unknown',
    fallbackUsed: Boolean(meta?.fallbackUsed),
    pushTokenPresent: Boolean(token),
    pushTokenPreview: token ? `${token.slice(0, 10)}…${token.slice(-6)}` : null,
    pushStatus,
  };
}

/* -------------------------------------------------------------------------- */
/*  Actual Stored Native Schedule (read directly from SharedPreferences)      */
/* -------------------------------------------------------------------------- */

const LS_RUN_NATIVE_SYNC_META_KEY = 'yaqeen_last_run_native_sync_meta_v1';

export interface NativeStoredScheduleEntry {
  atMs: number;
  kind: string;
  title: string;
  channelId: string;
  source: 'adhan_prefs' | 'reminder_prefs';
}

export interface NativeStoredScheduleSnapshot {
  available: boolean;
  reason?: string;
  nowMs: number;
  canExactAlarms: boolean | null;
  adhanAutoPlay: boolean;
  adhanStoredTotal: number;
  adhanFutureCount: number;
  adhanPastCount: number;
  adhanLastScheduledCount: number;
  adhanLastError: string | null;
  remindersStoredTotal: number;
  remindersFutureCount: number;
  remindersPastCount: number;
  remindersLastScheduledCount: number;
  remindersLastSyncAt: number | null;
  remindersLastError: string | null;
  storedTotal: number;
  futureCount: number;
  pastCount: number;
  lastRunNativeSyncAt: number | null;
  lastRunNativeSyncCount: number | null;
  lastRunNativeSyncError: string | null;
  upcomingTop10: NativeStoredScheduleEntry[];
  latestPastItem: NativeStoredScheduleEntry | null;
}

export function recordRunNativeSync(scheduledCount: number, errorMsg?: string | null): void {
  const safeCount = Math.max(0, Math.floor(Number.isFinite(scheduledCount) ? scheduledCount : 0));
  const safeErr = errorMsg ? String(errorMsg).slice(0, 180) : '';
  writeLocalJson(LS_RUN_NATIVE_SYNC_META_KEY, {
    at: Date.now(),
    count: safeCount,
    error: safeErr,
  });
  if (!isAndroidNative()) return;
  try {
    const win = window as unknown as {
      YaqeenNative?: { recordRunNativeSync?: (count: number, err: string) => void };
    };
    win.YaqeenNative?.recordRunNativeSync?.(safeCount, safeErr);
  } catch {
    // ignore bridge errors
  }
}

/**
 * Reads the exact SharedPreferences schedule JSON that YaqeenAdhanReceiver
 * and NotificationReceiver restore from after reboot — never recalculates in JS.
 */
export async function getNativeStoredScheduleSnapshot(): Promise<NativeStoredScheduleSnapshot> {
  const localSync = readLocalJson<{ at?: number; count?: number; error?: string }>(
    LS_RUN_NATIVE_SYNC_META_KEY
  );
  const base: NativeStoredScheduleSnapshot = {
    available: false,
    nowMs: Date.now(),
    canExactAlarms: null,
    adhanAutoPlay: false,
    adhanStoredTotal: 0,
    adhanFutureCount: 0,
    adhanPastCount: 0,
    adhanLastScheduledCount: 0,
    adhanLastError: null,
    remindersStoredTotal: 0,
    remindersFutureCount: 0,
    remindersPastCount: 0,
    remindersLastScheduledCount: 0,
    remindersLastSyncAt: null,
    remindersLastError: null,
    storedTotal: 0,
    futureCount: 0,
    pastCount: 0,
    lastRunNativeSyncAt: typeof localSync?.at === 'number' && localSync.at > 0 ? localSync.at : null,
    lastRunNativeSyncCount: typeof localSync?.count === 'number' ? localSync.count : null,
    lastRunNativeSyncError: localSync?.error ? localSync.error : null,
    upcomingTop10: [],
    latestPastItem: null,
  };

  if (!isAndroidNative()) {
    return {
      ...base,
      reason: 'قراءة التخزين النيتف متاحة داخل تطبيق أندرويد فقط (وليس داخل المتصفح).',
    };
  }

  const win = window as unknown as {
    YaqeenNative?: {
      getNativeStoredScheduleJson?: () => string;
      canScheduleExactAlarms?: () => boolean;
    };
  };

  if (typeof win.YaqeenNative?.getNativeStoredScheduleJson !== 'function') {
    const exactFallback = await checkExactAlarmPermission().catch(() => 'unknown' as const);
    return {
      ...base,
      canExactAlarms: exactFallback === 'granted' ? true : exactFallback === 'denied' ? false : null,
      reason:
        'نسخة التطبيق الحالية قديمة ولا تحتوي قارئ تخزين الـ Receiver الجديد. أعد بناء وتثبيت APK جديد لعرض الإشعارات المخزّنة فعلياً في SharedPreferences.',
    };
  }

  try {
    const raw = win.YaqeenNative.getNativeStoredScheduleJson();
    const parsed = JSON.parse(raw || '{}') as Partial<NativeStoredScheduleSnapshot> & {
      error?: string;
    };
    if (!parsed.available) {
      return {
        ...base,
        reason: parsed.error || 'تعذّرت قراءة التخزين النيتف.',
      };
    }
    const syncAtNative =
      typeof parsed.lastRunNativeSyncAt === 'number' && parsed.lastRunNativeSyncAt > 0
        ? parsed.lastRunNativeSyncAt
        : null;
    return {
      available: true,
      nowMs: typeof parsed.nowMs === 'number' ? parsed.nowMs : Date.now(),
      canExactAlarms:
        typeof parsed.canExactAlarms === 'boolean' ? parsed.canExactAlarms : null,
      adhanAutoPlay: Boolean(parsed.adhanAutoPlay),
      adhanStoredTotal: Number(parsed.adhanStoredTotal ?? 0),
      adhanFutureCount: Number(parsed.adhanFutureCount ?? 0),
      adhanPastCount: Number(parsed.adhanPastCount ?? 0),
      adhanLastScheduledCount: Number(parsed.adhanLastScheduledCount ?? 0),
      adhanLastError: parsed.adhanLastError ? String(parsed.adhanLastError) : null,
      remindersStoredTotal: Number(parsed.remindersStoredTotal ?? 0),
      remindersFutureCount: Number(parsed.remindersFutureCount ?? 0),
      remindersPastCount: Number(parsed.remindersPastCount ?? 0),
      remindersLastScheduledCount: Number(parsed.remindersLastScheduledCount ?? 0),
      remindersLastSyncAt:
        typeof parsed.remindersLastSyncAt === 'number' && parsed.remindersLastSyncAt > 0
          ? parsed.remindersLastSyncAt
          : null,
      remindersLastError: parsed.remindersLastError ? String(parsed.remindersLastError) : null,
      storedTotal: Number(parsed.storedTotal ?? 0),
      futureCount: Number(parsed.futureCount ?? 0),
      pastCount: Number(parsed.pastCount ?? 0),
      lastRunNativeSyncAt: syncAtNative ?? base.lastRunNativeSyncAt,
      lastRunNativeSyncCount:
        syncAtNative !== null && typeof parsed.lastRunNativeSyncCount === 'number'
          ? parsed.lastRunNativeSyncCount
          : base.lastRunNativeSyncCount,
      lastRunNativeSyncError:
        syncAtNative !== null
          ? parsed.lastRunNativeSyncError
            ? String(parsed.lastRunNativeSyncError)
            : null
          : base.lastRunNativeSyncError,
      upcomingTop10: Array.isArray(parsed.upcomingTop10)
        ? parsed.upcomingTop10.filter(
            (x): x is NativeStoredScheduleEntry =>
              Boolean(x) && typeof x.atMs === 'number' && x.atMs > 0
          )
        : [],
      latestPastItem:
        parsed.latestPastItem && typeof parsed.latestPastItem.atMs === 'number'
          ? parsed.latestPastItem
          : null,
    };
  } catch (err) {
    return {
      ...base,
      reason: err instanceof Error ? err.message : 'تعذّر تحليل بيانات التخزين النيتف.',
    };
  }
}

/* -------------------------------------------------------------------------- */
/*  Local Notification Tap & Received Listeners                               */
/* -------------------------------------------------------------------------- */

function parseNativeNotificationPayload(
  title?: string,
  body?: string,
  extra?: Record<string, unknown>
): AndroidSpeechTapPayload | null {
  if (!extra || typeof extra !== 'object') return null;
  const kind = typeof extra.kind === 'string' ? extra.kind : undefined;
  const isSpeech =
    extra.type === 'speech' ||
    Boolean(extra.silentSpeech) ||
    Boolean(extra.isSpeech) ||
    Boolean(extra.playAdhan) ||
    kind === 'salawat' ||
    kind === 'istighfar' ||
    kind === 'nafaha' ||
    kind === 'prayer-reminder' ||
    kind === 'general' ||
    kind === 'adhan';
  if (!isSpeech) return null;

  return {
    nid: typeof extra.nid === 'string' ? extra.nid : undefined,
    kind,
    title: typeof title === 'string' ? title : undefined,
    body: typeof body === 'string' ? body : undefined,
    prayer: typeof extra.prayer === 'string' ? extra.prayer : undefined,
    label: typeof extra.label === 'string' ? extra.label : typeof title === 'string' ? title : undefined,
    text: typeof extra.text === 'string' ? extra.text : typeof body === 'string' ? body : undefined,
    voiceId: extra.voiceId as NotificationSettings['adhanVoiceId'] | undefined,
    isFajr: Boolean(extra.isFajr),
    playAdhan: Boolean(extra.playAdhan),
    phase: extra.phase === 'dua' ? 'dua' : 'adhan',
  };
}

export function registerAndroidNotificationTapListener(
  onSpeechTap: (payload: AndroidSpeechTapPayload) => void
): () => void {
  if (!isCapacitorNative() || !isPluginAvailable('LocalNotifications')) return () => {};

  let disposed = false;
  let handle: { remove: () => Promise<void> } | null = null;

  void LocalNotifications.addListener('localNotificationActionPerformed', (event) => {
    try {
      const parsed = parseNativeNotificationPayload(
        event?.notification?.title,
        event?.notification?.body,
        event?.notification?.extra as Record<string, unknown> | undefined
      );
      const prev = readLocalJson<NativeDiagEvents>(LS_NATIVE_DIAG_EVENTS_KEY) ?? {};
      writeLocalJson(LS_NATIVE_DIAG_EVENTS_KEY, {
        ...prev,
        lastDeliveredAt: Date.now(),
        lastDeliveredLabel: (event?.notification?.title || parsed?.label || 'notification').slice(0, 80),
      } satisfies NativeDiagEvents);
      if (!parsed) return;
      onSpeechTap(parsed);
    } catch {
      // never allow notification tap parsing errors to crash the app
    }
  })
    .then((listener) => {
      if (disposed) {
        void listener.remove().catch(() => undefined);
      } else {
        handle = listener;
      }
    })
    .catch(() => undefined);

  return () => {
    disposed = true;
    if (handle) {
      void handle.remove().catch(() => undefined);
      handle = null;
    }
  };
}

export function registerAndroidNotificationReceivedListener(
  onSpeechReceived: (payload: AndroidSpeechTapPayload) => void
): () => void {
  if (!isAndroidNative() || !isPluginAvailable('LocalNotifications')) return () => {};

  let disposed = false;
  let handle: { remove: () => Promise<void> } | null = null;

  void LocalNotifications.addListener('localNotificationReceived', (notification) => {
    try {
      const parsed = parseNativeNotificationPayload(
        notification?.title,
        notification?.body,
        notification?.extra as Record<string, unknown> | undefined
      );
      const prev = readLocalJson<NativeDiagEvents>(LS_NATIVE_DIAG_EVENTS_KEY) ?? {};
      writeLocalJson(LS_NATIVE_DIAG_EVENTS_KEY, {
        ...prev,
        lastTriggeredAt: Date.now(),
        lastTriggeredLabel: (notification?.title || parsed?.label || 'notification').slice(0, 80),
      } satisfies NativeDiagEvents);
      if (!parsed) return;
      onSpeechReceived(parsed);
    } catch {
      // never allow notification receive errors to crash the app
    }
  })
    .then((listener) => {
      if (disposed) {
        void listener.remove().catch(() => undefined);
      } else {
        handle = listener;
      }
    })
    .catch(() => undefined);

  return () => {
    disposed = true;
    if (handle) {
      void handle.remove().catch(() => undefined);
      handle = null;
    }
  };
}
