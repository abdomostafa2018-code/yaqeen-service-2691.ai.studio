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
  SALAWAT_AUDIO_URLS,
  SALAWAT_PHRASES,
} from '../data/adhanVoices';
import { preloadOfflineAudioPack } from '../utils/audioSpeech';

export const ANDROID_CHANNELS = {
  /** Regular reminders (pre-prayer alert, general alerts) */
  REMINDERS: 'yaqeen_reminders_v1',
  /** Spoken audio & Adhan/Dhikr alerts — strictly NO OS chime so system sound never overlaps Adhan/TTS */
  SILENT_SPEECH: 'yaqeen_silent_speech_v1',
  /** Background media playback foreground service channel */
  MEDIA_PLAYBACK: 'yaqeen_media_playback_v1',
} as const;

export const PRAYER_ALARM_ID_MIN = 700000;
export const PRAYER_ALARM_ID_MAX = 700999;
export const DHIKR_ALARM_ID_MIN = 701000;
export const DHIKR_ALARM_ID_MAX = 701999;

const TEST_NOTIF_ID_ADHAN = 709001;
const TEST_NOTIF_ID_PRE_PRAYER = 709002;
const TEST_NOTIF_ID_SALAWAT = 709003;
const TEST_NOTIF_ID_ISTIGHFAR = 709004;
const TEST_NOTIF_ID_NAFAHA = 709005;
const TEST_NOTIF_ID_GENERAL = 709006;

/**
 * Safe upper bound across both Android (500 alarms) and iOS (64 pending local notifications).
 * Keeping Yaqeen local alerts <= 56 leaves ample headroom for other system/app alerts.
 */
const MAX_SCHEDULED_PRAYER_ALERTS = 56;
const MAX_SCHEDULED_SALAWAT_ALERTS = 8;
const MAX_SCHEDULED_ISTIGHFAR_ALERTS = 8;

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

    for (const dayOffset of [0, 1, 2]) {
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
        alarms: alarms.slice(0, 20),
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
  if (!isAndroidNative() || !isPluginAvailable('LocalNotifications')) return 'unknown';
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
export async function scheduleAndroidPrayerNotifications(
  settings: NotificationSettings,
  city: CityInfo,
  methodId: CalculationMethodId,
  options?: { requestPermissionIfNeeded?: boolean }
): Promise<number> {
  if (!isCapacitorNative() || !isPluginAvailable('LocalNotifications')) return 0;

  const nowMs = Date.now();
  const tz = resolveCityTimezone(city);
  const todayParts = getCityLocalParts(new Date(nowMs), tz, city.timezoneOffset);

  const existingMeta = readLocalJson<NativeScheduleMeta>(LS_SCHEDULE_META_KEY);

  try {
    // 1) Read currently pending Yaqeen scheduled alarm IDs (prayer + dhikr, DO NOT cancel yet!)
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
      } satisfies NativeScheduleMeta);
      return 0;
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
      writeLocalJson(LS_SCHEDULE_META_KEY, {
        lastScheduledAt: existingMeta?.lastScheduledAt ?? 0,
        count: oldYaqeenIds.length,
        exactAlarmStatus: await checkExactAlarmPermission(),
        fallbackUsed: false,
        cityId: city.id,
        cityName: city.name,
        methodId,
        dateKey: todayParts.dateKey,
        lastError: `إذن الإشعارات المحلية غير ممنوح (${permCheck?.display ?? 'prompt'})`,
      } satisfies NativeScheduleMeta);
      return 0;
    }

    if (isAndroidNative()) {
      await ensureYaqeenAndroidChannels();
    }

    const exactAlarmStatus = await checkExactAlarmPermission();
    const allowWhileIdlePreferred = isAndroidNative() ? exactAlarmStatus !== 'denied' : true;

    const leadMin = Number.isFinite(settings.prayerLeadMinutes)
      ? Math.max(0, Math.min(30, Math.floor(settings.prayerLeadMinutes)))
      : 0;
    const tenMinEnabled = settings.tenMinReminderEnabled !== false;

    const rawCandidates: Array<{
      fireAtMs: number;
      notif: LocalNotificationSchema;
    }> = [];
    const usedIds = new Set<number>();
    const allocateId = (nid: string): number => {
      let id = numericNotificationIdFromNid(nid);
      while (usedIds.has(id)) {
        id = id >= PRAYER_ALARM_ID_MAX ? PRAYER_ALARM_ID_MIN + 1 : id + 1;
      }
      usedIds.add(id);
      return id;
    };

    // 3) Build next 3 days (today + tomorrow + day after) sorted chronologically and capped at 48 alerts
    for (const dayOffset of [0, 1, 2]) {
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

        const prayerName = PRAYER_LABELS[key];
        const voiceId: NotificationSettings['adhanVoiceId'] =
          key === 'fajr' && settings.adhanUseSpecialFajr ? 'fajr-alafasy' : settings.adhanVoiceId;

        // Pre-Adhan 10-minute alert ("اقتربت الصلاة — متبقي ١٠ دقائق")
        if (tenMinEnabled && leadMin !== 10) {
          const preUtcMs = exactUtcMs - 10 * 60_000;
          if (preUtcMs > nowMs + 15_000) {
            const nid = `local-pre10-${localParts.dateKey}-${key}`;
            rawCandidates.push({
              fireAtMs: preUtcMs,
              notif: {
                id: allocateId(nid),
                title: `اقتربت صلاة ${prayerName}`,
                body: `متبقٍ ١٠ دقائق على أذان ${prayerName} في ${city.name}. استعد للصلاة والوضوء.`,
                channelId: ANDROID_CHANNELS.REMINDERS,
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
            rawCandidates.push({
              fireAtMs: leadUtcMs,
              notif: {
                id: allocateId(nid),
                title: `اقتربت صلاة ${prayerName}`,
                body: `متبقٍ ${leadMin} دقيقة على أذان ${prayerName} في ${city.name}.`,
                channelId: ANDROID_CHANNELS.REMINDERS,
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

        // Exact Adhan alert ("الصلاة الآن"):
        // Sync native AlarmManager Adhan playback first; when native auto-Adhan is active,
        // keep this visual alert on the silent channel so no OS chime overlaps the Adhan audio.
        const exactChannelId =
          settings.adhanAutoPlay && isAndroidNative() && hasNativeAdhanBridge()
            ? ANDROID_CHANNELS.SILENT_SPEECH
            : ANDROID_CHANNELS.REMINDERS;
        if (exactUtcMs > nowMs + 15_000) {
          const nid = `local-adhan-${localParts.dateKey}-${key}`;
          rawCandidates.push({
            fireAtMs: exactUtcMs,
            notif: {
              id: allocateId(nid),
              title: `الصلاة الآن · ${prayerName}`,
              body: `حان الآن موعد أذان ${prayerName} في ${city.name} — اضغط لفتح مشغل الأذان والدعاء.`,
              channelId: exactChannelId,
              smallIcon: 'ic_stat_yaqeen',
              iconColor: '#184534',
              schedule: { at: new Date(exactUtcMs), allowWhileIdle: allowWhileIdlePreferred },
              extra: {
                nid,
                tag: `yaqeen-adhan-${localParts.dateKey}-${key}`,
                kind: 'adhan',
                type: 'speech',
                silentSpeech: exactChannelId === ANDROID_CHANNELS.SILENT_SPEECH,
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

    // Keep nearest upcoming prayer/pre-prayer alerts (reserve headroom for Salawat & Istighfar)
    rawCandidates.sort((a, b) => a.fireAtMs - b.fireAtMs);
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

    if (isAndroidNative()) {
      for (const dayOffset of [0, 1, 2]) {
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
          if (timeMs > nowMs + 15_000) {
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
      }
      dailyReminderCandidates.sort((a, b) => a.fireAtMs - b.fireAtMs);
    }

    const reservedDaily = Math.min(10, dailyReminderCandidates.length);
    const reservedDhikr =
      (salawatEnabled ? MAX_SCHEDULED_SALAWAT_ALERTS : 0) +
      (istighfarEnabled ? MAX_SCHEDULED_ISTIGHFAR_ALERTS : 0) +
      reservedDaily;
    const maxPrayerSlice = Math.max(15, MAX_SCHEDULED_PRAYER_ALERTS - reservedDhikr);
    const selected: LocalNotificationSchema[] = rawCandidates
      .slice(0, maxPrayerSlice)
      .map((item) => item.notif);

    // 3b) Also schedule upcoming recurring Salawat & Istighfar reminders on Android
    //     so they genuinely fire & speak in Arabic even when the WebView is backgrounded!
    const dhikrUsedIds = new Set<number>();
    const allocateDhikrId = (nid: string): number => {
      let hash = 2166136261;
      for (let i = 0; i < nid.length; i += 1) {
        hash ^= nid.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      const range = DHIKR_ALARM_ID_MAX - DHIKR_ALARM_ID_MIN;
      let id = DHIKR_ALARM_ID_MIN + 1 + ((hash >>> 0) % range);
      while (dhikrUsedIds.has(id)) {
        id = id >= DHIKR_ALARM_ID_MAX ? DHIKR_ALARM_ID_MIN + 1 : id + 1;
      }
      dhikrUsedIds.add(id);
      return id;
    };

    if (salawatEnabled && isAndroidNative()) {
      const intervalMin = Math.max(10, Math.floor(settings.salawatIntervalMinutes));
      const startHour = Number.isFinite(settings.salawatStartHour) ? settings.salawatStartHour : 7;
      const endHour = Number.isFinite(settings.salawatEndHour) ? settings.salawatEndHour : 23;
      let added = 0;
      for (let step = 1; step <= 72 && added < MAX_SCHEDULED_SALAWAT_ALERTS; step += 1) {
        const fireMs = nowMs + step * intervalMin * 60_000;
        const localAt = getCityLocalParts(new Date(fireMs), tz, city.timezoneOffset);
        if (localAt.hour < startHour || localAt.hour > endHour) continue;
        const phrase = SALAWAT_PHRASES[(step - 1) % SALAWAT_PHRASES.length];
        const nid = `local-salawat-${localAt.dateKey}-${localAt.hour}-${localAt.minute}`;
        selected.push({
          id: allocateDhikrId(nid),
          title: 'صلِّ على محمد ﷺ',
          body: phrase,
          channelId: ANDROID_CHANNELS.REMINDERS,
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
      }
    }

    if (istighfarEnabled && isAndroidNative()) {
      const intervalMin = Math.max(10, Math.floor(settings.istighfarIntervalMinutes));
      let added = 0;
      for (let step = 1; step <= 72 && added < MAX_SCHEDULED_ISTIGHFAR_ALERTS; step += 1) {
        const fireMs = nowMs + step * intervalMin * 60_000;
        const localAt = getCityLocalParts(new Date(fireMs), tz, city.timezoneOffset);
        if (localAt.hour < 7 || localAt.hour > 23) continue;
        const phrase = ISTIGHFAR_PHRASES[(step - 1) % ISTIGHFAR_PHRASES.length];
        const nid = `local-istighfar-${localAt.dateKey}-${localAt.hour}-${localAt.minute}`;
        selected.push({
          id: allocateDhikrId(nid),
          title: 'ذكر واستغفار وتسبيح',
          body: phrase,
          channelId: ANDROID_CHANNELS.REMINDERS,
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
            label: 'ذكر واستغفار وتسبيح',
            text: phrase,
            url: '/?kind=istighfar',
          },
        });
        added += 1;
      }
    }

    if (dailyReminderCandidates.length > 0 && isAndroidNative()) {
      for (const rem of dailyReminderCandidates.slice(0, 10)) {
        selected.push({
          id: allocateDhikrId(rem.nid),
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
      }
    }

    const cappedSelected = selected.slice(0, MAX_SCHEDULED_PRAYER_ALERTS);
    if (cappedSelected.length === 0) {
      return 0;
    }

    // 4) Schedule NEW batch first via OS AlarmManager (with safe fallbacks for restricted ROMs / icons)
    let fallbackUsed = exactAlarmStatus === 'denied';
    let fallbackError: string | null = null;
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
        // Final fallback without custom smallIcon in case a ROM rejects the drawable name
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

    writeLocalJson(LS_SCHEDULE_META_KEY, {
      lastScheduledAt: nowMs,
      count: cappedSelected.length,
      exactAlarmStatus,
      fallbackUsed,
      cityId: city.id,
      cityName: city.name,
      methodId,
      dateKey: todayParts.dateKey,
      ...(fallbackError ? { lastError: fallbackError } : {}),
    } satisfies NativeScheduleMeta);

    return cappedSelected.length;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[YaqeenNotifications] scheduleAndroidPrayerNotifications failed:', err);
    writeLocalJson(LS_SCHEDULE_META_KEY, {
      lastScheduledAt: existingMeta?.lastScheduledAt ?? 0,
      count: existingMeta?.count ?? 0,
      exactAlarmStatus: await checkExactAlarmPermission(),
      fallbackUsed: true,
      cityId: city.id,
      cityName: city.name,
      methodId,
      dateKey: todayParts.dateKey,
      lastError: msg.slice(0, 180),
    } satisfies NativeScheduleMeta);
    return 0;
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
      remindersChannelReady = channels.some((c) => c.id === ANDROID_CHANNELS.REMINDERS);
      adhanChannelReady = channels.some((c) => c.id === ANDROID_CHANNELS.SILENT_SPEECH);
    } catch {
      remindersChannelReady = false;
      adhanChannelReady = false;
    }
  }

  let pendingList: Array<{ id: number; title?: string; at?: string }> = [];
  let nextPrayerAlarm: { id: number; title?: string; at?: string } | null = null;
  let pendingTotalCount = 0;
  let pendingPrayerCount = 0;
  let pendingReadFailed: string | null = null;
  if (native && isPluginAvailable('LocalNotifications')) {
    try {
      const pending = await LocalNotifications.getPending();
      const items = pending?.notifications ?? [];
      pendingTotalCount = items.length;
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
  if (android) {
    try {
      const win = window as unknown as {
        YaqeenNative?: { getLastAdhanStatus?: () => string };
      };
      if (typeof win.YaqeenNative?.getLastAdhanStatus === 'function') {
        const parsed = JSON.parse(win.YaqeenNative.getLastAdhanStatus() || '{}') as {
          lastAdhanResult?: string;
        };
        if (parsed.lastAdhanResult) nativeAdhanResult = parsed.lastAdhanResult;
      }
    } catch {
      // ignore native status parse errors
    }
  }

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
    pendingCount: pendingReadFailed ? (meta?.count ?? 0) : pendingTotalCount,
    pendingPrayerCount,
    pendingPreview: pendingList,
    nextPrayerAlarm,
    lastScheduledAt: meta?.lastScheduledAt ?? null,
    lastScheduledCount: meta?.count ?? 0,
    lastScheduleError: meta?.lastError ?? null,
    lastTriggeredAt: events?.lastTriggeredAt ?? null,
    lastTriggeredLabel: events?.lastTriggeredLabel ?? null,
    lastDeliveredAt: events?.lastDeliveredAt ?? null,
    lastDeliveredLabel: events?.lastDeliveredLabel ?? null,
    lastAdhanResult: nativeAdhanResult ?? events?.lastAdhanResult ?? null,
    rebootRestorationStatus: android ? 'configured' : 'unknown',
    fallbackUsed: Boolean(meta?.fallbackUsed),
    pushTokenPresent: Boolean(token),
    pushTokenPreview: token ? `${token.slice(0, 10)}…${token.slice(-6)}` : null,
    pushStatus,
  };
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
