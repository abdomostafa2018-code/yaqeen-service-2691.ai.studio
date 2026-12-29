import { useCallback, useEffect, useState } from 'react';
import type { CalculationMethodId, CityInfo, NotificationSettings } from '../types';
import { ISTIGHFAR_PHRASES, QURANIC_NAFAHAT, SALAWAT_PHRASES } from '../data/adhanVoices';
import {
  DHIKR_PHRASE,
  EXACT_ALARM_RESUME_KEY,
  type NativeStoredScheduleSnapshot,
  type ScheduleCounts,
  type YaqeenAlertType,
  getMissingRawSounds,
  getNativeNotificationDiagnostics,
  getNativeStoredScheduleSnapshot,
  isAndroidNative,
  isCapacitorNative,
  isIosNative,
  openAndroidExactAlarmSettings,
  requestNativeNotificationPermissions,
  scheduleAndroidPrayerNotifications,
  scheduleOneMinuteTestNotification,
  scheduleSingleTypeTest10s,
  sendNativeDiagnosticNotification,
} from '../lib/androidBridge';
import { type ServerPushDiagnosticStatus, fetchServerPushStatus } from '../utils/webPush';

export type DhikrNotificationKind = 'salawat' | 'istighfar' | 'dhikr' | 'nafaha';

export interface DhikrNotificationSample {
  kind: DhikrNotificationKind;
  title: string;
  body: string;
}

export interface LocalNotificationNotice {
  type: 'success' | 'error' | 'info';
  text: string;
}

/**
 * Single source of truth for picking a real Adhkar/Salawat/Istighfar/Nafaha test notification.
 * Strictly separated from any "اقتربت الصلاة" (pre-prayer) fallback.
 */
export function pickRandomDhikrNotification(
  kind: DhikrNotificationKind | 'random' = 'random'
): DhikrNotificationSample {
  const resolvedKind: DhikrNotificationKind =
    kind === 'random'
      ? Math.random() < 0.34
        ? 'salawat'
        : Math.random() < 0.5
        ? 'istighfar'
        : 'dhikr'
      : kind;

  if (resolvedKind === 'salawat') {
    const phrase = SALAWAT_PHRASES[Math.floor(Math.random() * SALAWAT_PHRASES.length)];
    return {
      kind: 'salawat',
      title: 'صلِّ على محمد ﷺ',
      body: phrase,
    };
  }

  if (resolvedKind === 'istighfar') {
    const phrase = ISTIGHFAR_PHRASES[Math.floor(Math.random() * ISTIGHFAR_PHRASES.length)];
    return {
      kind: 'istighfar',
      title: 'أستغفر الله العظيم',
      body: phrase,
    };
  }

  if (resolvedKind === 'dhikr') {
    return {
      kind: 'dhikr',
      title: 'اذكر الله',
      body: DHIKR_PHRASE,
    };
  }

  const verse = QURANIC_NAFAHAT[Math.floor(Math.random() * QURANIC_NAFAHAT.length)];
  return {
    kind: 'nafaha',
    title: `نفحات قرآنية · ${verse.source}`,
    body: `﴿ ${verse.text} ﴾ — ${verse.reflection}`,
  };
}

export interface UseAppNotificationsParams {
  isOpen: boolean;
  settings: NotificationSettings;
  selectedCity: CityInfo;
  methodId: CalculationMethodId;
  onRescheduleNativePrayers?: () => Promise<number>;
}

/**
 * Unified local notifications controller for Yaqeen / يقين.
 * On Capacitor Native (Android/iOS), operates 100% locally via OS AlarmManager/LocalNotifications
 * with zero Firestore/IAM dependency and comprehensive try/catch protection against crashes.
 */
export function useAppNotifications({
  isOpen,
  settings,
  selectedCity,
  methodId,
  onRescheduleNativePrayers,
}: UseAppNotificationsParams) {
  const isNative = isCapacitorNative();
  const isAndroid = isAndroidNative();
  const isIos = isIosNative();

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<LocalNotificationNotice | null>(null);
  const [serverDiag, setServerDiag] = useState<ServerPushDiagnosticStatus | null>(null);
  const [diagInfo, setDiagInfo] = useState<{
    permission: string;
    exactAlarm: string;
    batteryStatus: string;
    pendingCount: number;
    pendingCountsByType: ScheduleCounts;
    missingRawSounds: string[];
    nextPrayerLabel: string | null;
    lastTriggeredAt: number | null;
    lastDeliveredAt: number | null;
    lastError: string | null;
    lastAdhanResult: string | null;
    rebootStatus: string;
  } | null>(null);
  const [storedSchedule, setStoredSchedule] = useState<NativeStoredScheduleSnapshot | null>(null);

  const clearNotice = useCallback(() => setNotice(null), []);

  const refreshDiagnostics = useCallback(async () => {
    try {
      const storedSnap = await getNativeStoredScheduleSnapshot();
      setStoredSchedule(storedSnap);
    } catch {
      // keep previous snapshot
    }
    if (!isNative) return null;
    try {
      const snap = await getNativeNotificationDiagnostics();
      const nextPrayerLabel = snap.nextPrayerAlarm
        ? `${snap.nextPrayerAlarm.title || 'صلاة'}${
            snap.nextPrayerAlarm.at
              ? ` · ${new Date(snap.nextPrayerAlarm.at).toLocaleTimeString('ar-EG', {
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true,
                })}`
              : ''
          }`
        : null;
      const next = {
        permission: snap.localPermission,
        exactAlarm: snap.exactAlarmStatus,
        batteryStatus: snap.batteryOptimizationStatus,
        pendingCount: snap.pendingCount,
        pendingCountsByType: snap.pendingCountsByType,
        missingRawSounds: snap.missingRawSounds,
        nextPrayerLabel,
        lastTriggeredAt: snap.lastTriggeredAt,
        lastDeliveredAt: snap.lastDeliveredAt,
        lastError: snap.lastScheduleError,
        lastAdhanResult: snap.lastAdhanResult,
        rebootStatus: snap.rebootRestorationStatus,
      };
      setDiagInfo(next);
      return next;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const next = {
        permission: 'unknown',
        exactAlarm: 'unknown',
        batteryStatus: 'unknown',
        pendingCount: 0,
        pendingCountsByType: {
          adhan: 0,
          prayer_reminder: 0,
          salawat: 0,
          istighfar: 0,
          dhikr: 0,
          daily: 0,
        },
        missingRawSounds: getMissingRawSounds(),
        nextPrayerLabel: null,
        lastTriggeredAt: null,
        lastDeliveredAt: null,
        lastError: msg.slice(0, 180),
        lastAdhanResult: null,
        rebootStatus: 'unknown',
      };
      setDiagInfo(next);
      return next;
    }
  }, [isNative]);

  useEffect(() => {
    if (!isOpen) return;
    void refreshDiagnostics();
  }, [isOpen, refreshDiagnostics]);

  // Only query server push status on Web/PWA — never touch Firestore/API from native local alerts
  useEffect(() => {
    if (!isOpen || isNative) {
      return;
    }
    let cancelled = false;
    void fetchServerPushStatus()
      .then((status) => {
        if (!cancelled) {
          setServerDiag(status);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [isOpen, isNative]);

  const sendAdhanTest = useCallback(async () => {
    setBusy(true);
    try {
      const res = await sendNativeDiagnosticNotification(
        'adhan',
        settings.adhanVoiceId,
        selectedCity.name
      );
      setNotice(
        res.ok
          ? { type: 'success', text: 'سيصل «اختبار إشعار الأذان الآن» خلال ثانيتين.' }
          : { type: 'error', text: res.error || 'تعذّر إرسال اختبار الأذان.' }
      );
      void refreshDiagnostics();
      return res.ok;
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'تعذّر إرسال اختبار الأذان الآن.',
      });
      void refreshDiagnostics();
      return false;
    } finally {
      setBusy(false);
    }
  }, [refreshDiagnostics, selectedCity.name, settings.adhanVoiceId]);

  const sendPrePrayerTest = useCallback(async () => {
    setBusy(true);
    try {
      const leadMinutes = settings.prayerLeadMinutes > 0 ? settings.prayerLeadMinutes : 10;
      const res = await sendNativeDiagnosticNotification(
        'pre-prayer',
        settings.adhanVoiceId,
        selectedCity.name,
        'الظهر',
        leadMinutes
      );
      setNotice(
        res.ok
          ? { type: 'success', text: 'سيصل «اختبار تنبيه قبل الصلاة» خلال ثانيتين.' }
          : { type: 'error', text: res.error || 'تعذّر إرسال تنبيه قبل الصلاة.' }
      );
      void refreshDiagnostics();
      return res.ok;
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'تعذّر إرسال تنبيه قبل الصلاة الآن.',
      });
      void refreshDiagnostics();
      return false;
    } finally {
      setBusy(false);
    }
  }, [refreshDiagnostics, selectedCity.name, settings.adhanVoiceId, settings.prayerLeadMinutes]);

  const sendDhikrTest = useCallback(
    async (kind: DhikrNotificationKind | 'dhikr' = 'dhikr') => {
      setBusy(true);
      try {
        const sample = pickRandomDhikrNotification(kind);
        const res = await sendNativeDiagnosticNotification(
          sample.kind,
          settings.adhanVoiceId,
          selectedCity.name,
          'الظهر',
          settings.prayerLeadMinutes > 0 ? settings.prayerLeadMinutes : 10,
          sample.title,
          sample.body
        );
        setNotice(
          res.ok
            ? { type: 'success', text: `تم إرسال اختبار إشعار «${sample.title}».` }
            : { type: 'error', text: res.error || 'تعذّر إرسال إشعار الذكر.' }
        );
        void refreshDiagnostics();
        return res.ok;
      } catch (err) {
        setNotice({
          type: 'error',
          text: err instanceof Error ? err.message : 'تعذّر إرسال إشعار الذكر الآن.',
        });
        void refreshDiagnostics();
        return false;
      } finally {
        setBusy(false);
      }
    },
    [refreshDiagnostics, selectedCity.name, settings.adhanVoiceId, settings.prayerLeadMinutes]
  );

  const rescheduleLocalPrayers = useCallback(async () => {
    setBusy(true);
    try {
      const perms = await requestNativeNotificationPermissions();
      if (perms.local !== 'granted') {
        setNotice({
          type: 'error',
          text: 'يرجى السماح بإذن الإشعارات (POST_NOTIFICATIONS) لتطبيق يقين أولاً.',
        });
        void refreshDiagnostics();
        return 0;
      }
      const count = onRescheduleNativePrayers
        ? await onRescheduleNativePrayers()
        : await scheduleAndroidPrayerNotifications(settings, selectedCity, methodId, {
            requestPermissionIfNeeded: true,
          });
      setNotice({
        type: count > 0 ? 'success' : 'info',
        text:
          count > 0
            ? `تمت إعادة جدولة ${count} تنبيه للأذان والأذكار على مستوى النظام بنجاح.`
            : 'لم تُجدول تنبيهات — تأكد من تفعيل زر التنبيهات ومنح إذن الإشعارات.',
      });
      void refreshDiagnostics();
      return count;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({
        type: 'error',
        text: msg || 'تعذّرت إعادة جدولة المواقيت الآن.',
      });
      void refreshDiagnostics();
      return 0;
    } finally {
      setBusy(false);
    }
  }, [methodId, onRescheduleNativePrayers, refreshDiagnostics, selectedCity, settings]);

  const sendTypeTest10s = useCallback(
    async (kind: YaqeenAlertType) => {
      setBusy(true);
      try {
        const res = await scheduleSingleTypeTest10s(kind, settings, selectedCity.name);
        if (res.ok) {
          const soundNote = res.missingRawSound
            ? ` (تنبيه: ملف الصوت raw/${kind} غير مضاف داخل حزمة أندرويد بعد، فسيصل صامتاً حتى إضافة الملف.)`
            : '';
          setNotice({
            type: res.missingRawSound ? 'info' : 'success',
            text: `تم جدولة اختبار «${kind}» على القناة ${res.channelId} ليصل بعد ١٠ ثوانٍ. أغلق التطبيق الآن من التطبيقات الحديثة للتجربة.${soundNote}`,
          });
        } else {
          setNotice({
            type: 'error',
            text: res.error || `تعذّر جدولة اختبار ${kind}.`,
          });
        }
        void refreshDiagnostics();
        return res;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setNotice({ type: 'error', text: msg });
        return { ok: false, channelId: kind, missingRawSound: true, error: msg };
      } finally {
        setBusy(false);
      }
    },
    [refreshDiagnostics, selectedCity.name, settings]
  );

  const sendOneMinuteTest = useCallback(async () => {
    setBusy(true);
    try {
      const res = await scheduleOneMinuteTestNotification(selectedCity.name);
      if (res.ok) {
        const fireTime = res.triggerAtMs
          ? new Date(res.triggerAtMs).toLocaleTimeString('ar-EG', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: true,
            })
          : 'بعد 60 ثانية';
        const exactNote = res.canExact
          ? ''
          : ' (ملاحظة: إذن المنبهات الدقيقة SCHEDULE_EXACT_ALARM غير ممنوح — قد يتأخر الإشعار قليلاً حتى تفعيله من الإعدادات.)';
        setNotice({
          type: res.canExact ? 'success' : 'info',
          text: `تم جدولة إشعار واحد عبر ${res.method || 'AlarmManager'} على القناة ${res.channelId} الساعة ${fireTime}. أغلق التطبيق الآن تماماً للتجربة.${exactNote}`,
        });
      } else {
        setNotice({
          type: 'error',
          text: res.error || 'تعذّر جدولة اختبار الإشعار بعد دقيقة.',
        });
      }
      void refreshDiagnostics();
      return res;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ type: 'error', text: msg });
      return { ok: false, channelId: 'dhikr_v2', error: msg };
    } finally {
      setBusy(false);
    }
  }, [refreshDiagnostics, selectedCity.name]);

  const openExactAlarmSettings = useCallback(async () => {
    try {
      try {
        localStorage.setItem(EXACT_ALARM_RESUME_KEY, '1');
      } catch {
        // ignore storage errors
      }
      const res = await openAndroidExactAlarmSettings();
      setNotice({
        type: 'info',
        text: res.guidance,
      });
      return res;
    } catch {
      const fallback =
        'افتح إعدادات الهاتف ← التطبيقات ← يقين / Yaqeen ← المنبّهات والتذكيرات ← فعّل «السماح بضبط المنبهات الدقيقة».';
      setNotice({ type: 'info', text: fallback });
      return { opened: false, guidance: fallback };
    }
  }, []);

  return {
    isNative,
    isAndroid,
    isIos,
    busy,
    notice,
    setNotice,
    clearNotice,
    serverDiag,
    diagInfo,
    storedSchedule,
    refreshDiagnostics,
    sendAdhanTest,
    sendPrePrayerTest,
    sendDhikrTest,
    sendTypeTest10s,
    sendOneMinuteTest,
    rescheduleLocalPrayers,
    openExactAlarmSettings,
  };
}
