import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { Readable } from 'stream';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import * as webpush from 'web-push';
import { CITIES, calculatePrayerTimes, getCityLocalParts, isValidIanaTimezone, PRAYER_LABELS } from './src/utils/prayerTimes.ts';
import { ISTIGHFAR_PHRASES, QURANIC_NAFAHAT, SALAWAT_PHRASES } from './src/data/adhanVoices.ts';
import type { CalculationMethodId } from './src/types.ts';
import {
  checkFirestoreConnection,
  claimOneSignalFiredKeyInFirestore,
  claimPushFiredKeyInFirestore,
  claimPushPeriodicSlotInFirestore,
  deleteOneSignalScheduleFromFirestore,
  deletePushSubFromFirestore,
  getPushSubStatusInFirestore,
  isFirestoreStoreEnabled,
  loadOneSignalSchedulesFromFirestore,
  loadPushSubsFromFirestore,
  releaseOneSignalFiredKeyInFirestore,
  saveContactMessageToFirestore,
  upsertOneSignalScheduleInFirestore,
  upsertPushSubToFirestore,
} from './server/firestoreStore.ts';
import {
  checkUpstashConnection,
  claimOneSignalFiredKeyInUpstash,
  claimPushFiredKeyInUpstash,
  claimPushPeriodicSlotInUpstash,
  deleteOneSignalScheduleFromUpstash,
  deletePushSubFromUpstash,
  getPushSubStatusInUpstash,
  getUpstashConfigSummary,
  isUpstashStoreEnabled,
  loadOneSignalSchedulesFromUpstash,
  loadPushSubsFromUpstash,
  releaseOneSignalFiredKeyInUpstash,
  releasePushFiredKeyInUpstash,
  runUpstashSelfTest,
  upsertOneSignalScheduleInUpstash,
  upsertPushSubToUpstash,
} from './server/upstashStore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Initialize Web Push VAPID keys from environment without crashing if missing/invalid
let vapidReady = false;
let vapidPublicKey = '';

function initVapid(): void {
  const envVapidPublic = process.env.VAPID_PUBLIC_KEY?.trim() || '';
  const envVapidPrivate = process.env.VAPID_PRIVATE_KEY?.trim() || '';
  const vapidSubject = process.env.VAPID_SUBJECT?.trim() || 'mailto:admin@yaqeen.app';

  if (!envVapidPublic || !envVapidPrivate) {
    vapidReady = false;
    vapidPublicKey = '';
    console.warn('[push] VAPID_PUBLIC_KEY or VAPID_PRIVATE_KEY is missing; Web Push disabled.');
    return;
  }

  try {
    webpush.setVapidDetails(vapidSubject, envVapidPublic, envVapidPrivate);
    vapidPublicKey = envVapidPublic;
    vapidReady = true;
  } catch (err: unknown) {
    vapidReady = false;
    vapidPublicKey = '';
    const msg = err instanceof Error ? err.message : String(err);
    console.warn('[push] Invalid VAPID configuration; Web Push disabled:', msg);
  }
}

initVapid();

const ALLOWED_PUSH_HOST_SUFFIXES = [
  'fcm.googleapis.com',
  'android.googleapis.com',
  'updates.push.services.mozilla.com',
  'web.push.apple.com',
  '.notify.windows.com',
  '.push.samsungosp.com',
];

const VALID_METHODS = new Set<CalculationMethodId>([
  'egypt',
  'umm_al_qura',
  'mwl',
  'dubai',
  'kuwait',
  'karachi',
  'morocco',
  'isna',
]);

const VALID_VOICES = new Set([
  'makkah',
  'madinah',
  'egypt',
  'fajr-alafasy',
  'qatami',
  'hamathani',
  'imadi',
  'slimane',
]);

const ALLOWED_AUDIO_HOST_EXACT = new Set([
  'everyayah.com',
  'cdn.aladhan.com',
  'cdn.mp3quran.net',
  'archive.org',
]);

function isAllowedAudioHost(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (ALLOWED_AUDIO_HOST_EXACT.has(host)) return parsed;
    if (/^server\d{1,2}\.mp3quran\.net$/.test(host)) return parsed;
    if (/^[a-z0-9-]+\.(us|ca)\.archive\.org$/.test(host) || /^[a-z0-9-]+\.archive\.org$/.test(host)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function isValidPushEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== 'string' || endpoint.length > 2048) return false;
  try {
    const parsed = new URL(endpoint);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_PUSH_HOST_SUFFIXES.some((suffix) =>
      suffix.startsWith('.') ? host.endsWith(suffix) : host === suffix || host.endsWith(`.${suffix}`)
    );
  } catch {
    return false;
  }
}

function hashEndpoint(endpoint: string): string {
  return crypto.createHash('sha256').update(endpoint).digest('hex');
}

const DATA_DIR = process.env.DATA_DIR?.trim()
  ? path.resolve(process.env.DATA_DIR.trim())
  : path.resolve(__dirname, 'data');
const PUSH_SUBS_FILE = path.resolve(DATA_DIR, 'push-subs.json');
const CONTACT_MESSAGES_FILE = path.resolve(DATA_DIR, 'contact-messages.json');

function ensureDataDir(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch {
    // ignore read-only fs errors gracefully
  }
}

function writeFileAtomicSync(targetPath: string, content: string): boolean {
  if (!targetPath.startsWith(DATA_DIR + path.sep)) return false;
  ensureDataDir();
  const tmpPath = `${targetPath}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  let fd: number | null = null;
  try {
    fd = fs.openSync(tmpPath, 'w');
    const buf = Buffer.from(content, 'utf-8');
    fs.writeSync(fd, buf, 0, buf.length);
    fs.fsyncSync(fd);
    fs.closeSync(fd);
    fd = null;
    fs.renameSync(tmpPath, targetPath);
    return true;
  } catch (err: unknown) {
    if (fd !== null) {
      try {
        fs.closeSync(fd);
      } catch {
        // ignore
      }
    }
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {
      // ignore
    }
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[storage] atomic write failed for ${path.basename(targetPath)}: ${msg}`);
    return false;
  }
}

interface PushPrefs {
  masterEnabled: boolean;
  soundEnabled: boolean;
  lat: number;
  lng: number;
  timezoneOffset: number;
  timezone?: string;
  methodId: CalculationMethodId;
  prayersEnabled: {
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
  };
  prayerLeadMinutes: number;
  tenMinReminderEnabled: boolean;
  adhanVoiceId: string;
  adhanUseSpecialFajr: boolean;
  salawatEnabled: boolean;
  salawatIntervalMinutes: number;
  salawatStartHour: number;
  salawatEndHour: number;
  istighfarEnabled: boolean;
  istighfarIntervalMinutes: number;
  nafahatEnabled: boolean;
  nafahatIntervalHours: number;
  morningAdhkarEnabled: boolean;
  morningAdhkarTime: string;
  eveningAdhkarEnabled: boolean;
  eveningAdhkarTime: string;
  wirdEnabled: boolean;
  wirdTime: string;
  qiyamEnabled: boolean;
  qiyamTime: string;
  sadaqahEnabled: boolean;
  sadaqahTime: string;
  fridayEnabled: boolean;
}

interface StoredPushSub {
  subscription: webpush.PushSubscription;
  prefs: PushPrefs;
  lastSalawatMs: number;
  lastIstighfarMs: number;
  lastNafahaMs: number;
  firedKeys: Set<string>;
}

const MAX_PUSH_SUBSCRIBERS = 500;
const MAX_FIRED_KEYS_PER_SUB = 120;
const pushSubscribers = new Map<string, StoredPushSub>();

function pruneFiredKeys(firedKeys: Set<string>, currentDateKey: string): boolean {
  const todayPrefix = `${currentDateKey}-`;
  let changed = false;
  for (const key of Array.from(firedKeys)) {
    if (!key.startsWith(todayPrefix)) {
      firedKeys.delete(key);
      changed = true;
    }
  }
  while (firedKeys.size > MAX_FIRED_KEYS_PER_SUB) {
    const oldest = firedKeys.values().next().value;
    if (oldest === undefined) break;
    firedKeys.delete(oldest);
    changed = true;
  }
  return changed;
}

function loadPushSubscribersFromDisk(): void {
  try {
    if (!PUSH_SUBS_FILE.startsWith(DATA_DIR + path.sep) || !fs.existsSync(PUSH_SUBS_FILE)) return;
    const raw = fs.readFileSync(PUSH_SUBS_FILE, 'utf-8');
    const arr = JSON.parse(raw) as Array<{
      key: string;
      subscription: webpush.PushSubscription;
      prefs: unknown;
      lastSalawatMs?: number;
      lastIstighfarMs?: number;
      lastNafahaMs?: number;
      firedKeys?: string[];
    }>;
    if (!Array.isArray(arr)) return;
    const now = Date.now();
    for (const item of arr.slice(-MAX_PUSH_SUBSCRIBERS)) {
      const sub = validatePushSubscription(item?.subscription);
      if (!sub || typeof item.key !== 'string') continue;
      const loadedFired = Array.isArray(item.firedKeys)
        ? item.firedKeys.filter((k): k is string => typeof k === 'string').slice(-MAX_FIRED_KEYS_PER_SUB)
        : [];
      pushSubscribers.set(item.key, {
        subscription: sub,
        prefs: sanitizePrefs(item.prefs),
        lastSalawatMs: Number(item.lastSalawatMs) || now,
        lastIstighfarMs: Number(item.lastIstighfarMs) || now,
        lastNafahaMs: Number(item.lastNafahaMs) || now,
        firedKeys: new Set<string>(loadedFired),
      });
    }
  } catch {
    // ignore corrupt/missing file
  }
}

function savePushSubscribersNow(): boolean {
  const serialized = Array.from(pushSubscribers.entries()).map(([key, v]) => ({
    key,
    subscription: v.subscription,
    prefs: v.prefs,
    lastSalawatMs: v.lastSalawatMs,
    lastIstighfarMs: v.lastIstighfarMs,
    lastNafahaMs: v.lastNafahaMs,
    firedKeys: Array.from(v.firedKeys).slice(-MAX_FIRED_KEYS_PER_SUB),
  }));
  return writeFileAtomicSync(PUSH_SUBS_FILE, JSON.stringify(serialized));
}

const FIRESTORE_SYNC_INTERVAL_MS = 15 * 60_000;
const FIRESTORE_SYNC_FAILURE_BACKOFF_MS = 5 * 60_000;
let lastFirestoreSyncMs = 0;
let lastFirestoreSyncFailureMs = 0;

const recentlyUpsertedMs = new Map<string, number>();

function applyLoadedFirestoreSubs(items: Array<{
  key: string;
  subscription: webpush.PushSubscription;
  prefs: Record<string, unknown>;
  lastSalawatMs: number;
  lastIstighfarMs: number;
  lastNafahaMs: number;
  firedKeys: string[];
}>): void {
  const now = Date.now();
  const nextKeys = new Set<string>();
  for (const item of items) {
    const sub = validatePushSubscription(item.subscription);
    if (!sub || !/^[a-f0-9]{64}$/.test(item.key)) continue;
    nextKeys.add(item.key);
    pushSubscribers.set(item.key, {
      subscription: sub,
      prefs: sanitizePrefs(item.prefs),
      lastSalawatMs: Number(item.lastSalawatMs) || now,
      lastIstighfarMs: Number(item.lastIstighfarMs) || now,
      lastNafahaMs: Number(item.lastNafahaMs) || now,
      firedKeys: new Set<string>(item.firedKeys.slice(-MAX_FIRED_KEYS_PER_SUB)),
    });
  }
  for (const existingKey of Array.from(pushSubscribers.keys())) {
    if (!nextKeys.has(existingKey)) {
      const upsertedAt = recentlyUpsertedMs.get(existingKey) ?? 0;
      // Guard newly registered Android/iPhone subscribers from concurrent stale sync deletes
      if (now - upsertedAt < 120_000) continue;
      pushSubscribers.delete(existingKey);
    }
  }
  lastFirestoreSyncMs = now;
  lastFirestoreSyncFailureMs = 0;
}

type PushStoreMode = 'file' | 'firestore' | 'upstash';
function getPushStoreMode(): PushStoreMode {
  if (isUpstashStoreEnabled()) return 'upstash';
  if (isFirestoreStoreEnabled()) return 'firestore';
  return 'file';
}

let lastUpstashSyncMs = 0;
let lastUpstashSyncFailureMs = 0;

function applyLoadedRemoteSubs(items: Array<{
  key: string;
  subscription: webpush.PushSubscription;
  prefs: Record<string, unknown>;
  lastSalawatMs: number;
  lastIstighfarMs: number;
  lastNafahaMs: number;
  firedKeys: string[];
}>): void {
  const now = Date.now();
  const nextKeys = new Set<string>();
  for (const item of items) {
    const sub = validatePushSubscription(item.subscription);
    if (!sub) continue;
    nextKeys.add(item.key);
    const prev = pushSubscribers.get(item.key);
    const mergedFired = new Set<string>([
      ...(prev ? Array.from(prev.firedKeys) : []),
      ...item.firedKeys,
    ]);
    pushSubscribers.set(item.key, {
      subscription: sub,
      prefs: sanitizePrefs(item.prefs),
      lastSalawatMs: Math.max(prev?.lastSalawatMs ?? 0, Number(item.lastSalawatMs) || now),
      lastIstighfarMs: Math.max(prev?.lastIstighfarMs ?? 0, Number(item.lastIstighfarMs) || now),
      lastNafahaMs: Math.max(prev?.lastNafahaMs ?? 0, Number(item.lastNafahaMs) || now),
      firedKeys: mergedFired,
    });
  }
  for (const existingKey of Array.from(pushSubscribers.keys())) {
    if (!nextKeys.has(existingKey)) {
      const upsertedAt = recentlyUpsertedMs.get(existingKey) ?? 0;
      if (now - upsertedAt < 120_000) continue;
      pushSubscribers.delete(existingKey);
    }
  }
}

async function loadPushSubscribers(): Promise<void> {
  const mode = getPushStoreMode();
  if (mode === 'upstash') {
    const result = await loadPushSubsFromUpstash(MAX_PUSH_SUBSCRIBERS);
    if (!result.ok) {
      lastUpstashSyncFailureMs = Date.now();
      console.warn('[upstash] falling back to local file cache on startup due to load error.');
      loadPushSubscribersFromDisk();
      return;
    }
    applyLoadedRemoteSubs(result.items);
    lastUpstashSyncMs = Date.now();
    lastUpstashSyncFailureMs = 0;
    console.log(`[upstash] loaded ${pushSubscribers.size} push subscription(s) into memory cache.`);
    return;
  }
  if (mode !== 'firestore') {
    loadPushSubscribersFromDisk();
    return;
  }
  const result = await loadPushSubsFromFirestore(MAX_PUSH_SUBSCRIBERS);
  if (!result.ok) {
    lastFirestoreSyncFailureMs = Date.now();
    console.warn('[firestore] falling back to local file cache on startup due to load error.');
    loadPushSubscribersFromDisk();
    return;
  }
  applyLoadedFirestoreSubs(result.items);
  console.log(`[firestore] loaded ${pushSubscribers.size} push subscription(s) into memory cache.`);
}

async function syncPushSubscribersFromFirestoreIfStale(): Promise<void> {
  const mode = getPushStoreMode();
  if (mode === 'upstash') {
    const now = Date.now();
    if (lastUpstashSyncMs > 0 && now - lastUpstashSyncMs < FIRESTORE_SYNC_INTERVAL_MS) {
      return;
    }
    if (lastUpstashSyncFailureMs > 0 && now - lastUpstashSyncFailureMs < FIRESTORE_SYNC_FAILURE_BACKOFF_MS) {
      return;
    }
    const result = await loadPushSubsFromUpstash(MAX_PUSH_SUBSCRIBERS);
    if (!result.ok) {
      lastUpstashSyncFailureMs = now;
      return;
    }
    applyLoadedRemoteSubs(result.items);
    lastUpstashSyncMs = now;
    lastUpstashSyncFailureMs = 0;
    return;
  }
  if (mode !== 'firestore') return;
  const now = Date.now();
  if (lastFirestoreSyncMs > 0 && now - lastFirestoreSyncMs < FIRESTORE_SYNC_INTERVAL_MS) {
    return;
  }
  if (lastFirestoreSyncFailureMs > 0 && now - lastFirestoreSyncFailureMs < FIRESTORE_SYNC_FAILURE_BACKOFF_MS) {
    return;
  }
  const result = await loadPushSubsFromFirestore(MAX_PUSH_SUBSCRIBERS);
  if (!result.ok) {
    lastFirestoreSyncFailureMs = now;
    return;
  }
  applyLoadedFirestoreSubs(result.items);
}

interface PersistPushSubResult {
  ok: boolean;
  persistedRemote: boolean;
  fallbackSaved: boolean;
  storeMode: PushStoreMode;
  error?: string;
}

async function persistPushSubDetailed(key: string, entry: StoredPushSub): Promise<PersistPushSubResult> {
  const mode = getPushStoreMode();
  if (mode === 'upstash') {
    const ok = await upsertPushSubToUpstash({
      key,
      subscription: entry.subscription,
      prefs: entry.prefs as unknown as Record<string, unknown>,
      lastSalawatMs: entry.lastSalawatMs,
      lastIstighfarMs: entry.lastIstighfarMs,
      lastNafahaMs: entry.lastNafahaMs,
      firedKeys: Array.from(entry.firedKeys).slice(-MAX_FIRED_KEYS_PER_SUB),
    });
    if (ok) {
      return { ok: true, persistedRemote: true, fallbackSaved: false, storeMode: mode };
    }
    console.warn('[upstash] upsert failed; saving local cache fallback only (remote persistence failed).');
    const fallbackSaved = savePushSubscribersNow();
    return {
      ok: false,
      persistedRemote: false,
      fallbackSaved,
      storeMode: mode,
      error: 'تعذّر حفظ اشتراك الإشعارات في التخزين الدائم (Upstash).',
    };
  }
  if (mode === 'firestore') {
    const ok = await upsertPushSubToFirestore({
      key,
      subscription: entry.subscription,
      prefs: entry.prefs as unknown as Record<string, unknown>,
      lastSalawatMs: entry.lastSalawatMs,
      lastIstighfarMs: entry.lastIstighfarMs,
      lastNafahaMs: entry.lastNafahaMs,
      firedKeys: Array.from(entry.firedKeys).slice(-MAX_FIRED_KEYS_PER_SUB),
    });
    if (ok) {
      return { ok: true, persistedRemote: true, fallbackSaved: false, storeMode: mode };
    }
    console.warn('[firestore] upsert failed; saving local cache fallback only (remote persistence failed).');
    const fallbackSaved = savePushSubscribersNow();
    return {
      ok: false,
      persistedRemote: false,
      fallbackSaved,
      storeMode: mode,
      error: 'تعذّر حفظ اشتراك الإشعارات في التخزين الدائم (Firestore).',
    };
  }
  const savedLocal = savePushSubscribersNow();
  return {
    ok: savedLocal,
    persistedRemote: false,
    fallbackSaved: false,
    storeMode: mode,
    ...(savedLocal ? {} : { error: 'تعذّر حفظ اشتراك الإشعارات على الخادم.' }),
  };
}

async function removePushSub(key: string): Promise<void> {
  const mode = getPushStoreMode();
  if (mode === 'upstash') {
    const ok = await deletePushSubFromUpstash(key);
    if (!ok) {
      console.warn('[upstash] delete failed; updating local file cache.');
      savePushSubscribersNow();
    }
    return;
  }
  if (mode === 'firestore') {
    const ok = await deletePushSubFromFirestore(key);
    if (!ok) {
      console.warn('[firestore] delete failed; updating local file cache.');
      savePushSubscribersNow();
    }
    return;
  }
  savePushSubscribersNow();
}

function sanitizePrefs(raw: unknown): PushPrefs {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const clampNum = (v: unknown, min: number, max: number, fallback: number) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  };
  const prayersRaw =
    obj.prayersEnabled && typeof obj.prayersEnabled === 'object'
      ? (obj.prayersEnabled as Record<string, unknown>)
      : {};
  const methodCandidate = String(obj.methodId ?? 'egypt') as CalculationMethodId;
  const voiceCandidate = String(obj.adhanVoiceId ?? 'makkah');
  const sanitizeTime = (v: unknown, fallback: string) => {
    const s = typeof v === 'string' ? v.trim() : '';
    return /^([01]\d|2[0-3]):([0-5]\d)$/.test(s) ? s : fallback;
  };
  return {
    masterEnabled: obj.masterEnabled !== false,
    soundEnabled: obj.soundEnabled !== false,
    lat: clampNum(obj.lat, -90, 90, 30.0444),
    lng: clampNum(obj.lng, -180, 180, 31.2357),
    timezoneOffset: clampNum(obj.timezoneOffset, -12, 14, 2),
    timezone: isValidIanaTimezone(obj.timezone) ? obj.timezone.trim() : undefined,
    methodId: VALID_METHODS.has(methodCandidate) ? methodCandidate : 'egypt',
    prayersEnabled: {
      fajr: prayersRaw.fajr !== false,
      dhuhr: prayersRaw.dhuhr !== false,
      asr: prayersRaw.asr !== false,
      maghrib: prayersRaw.maghrib !== false,
      isha: prayersRaw.isha !== false,
    },
    prayerLeadMinutes: clampNum(obj.prayerLeadMinutes, 0, 30, 0),
    tenMinReminderEnabled: obj.tenMinReminderEnabled !== false,
    adhanVoiceId: VALID_VOICES.has(voiceCandidate) ? voiceCandidate : 'makkah',
    adhanUseSpecialFajr: obj.adhanUseSpecialFajr !== false,
    salawatEnabled: obj.salawatEnabled !== false,
    salawatIntervalMinutes: clampNum(obj.salawatIntervalMinutes, 15, 240, 30),
    salawatStartHour: clampNum(obj.salawatStartHour, 0, 23, 7),
    salawatEndHour: clampNum(obj.salawatEndHour, 0, 23, 23),
    istighfarEnabled: obj.istighfarEnabled !== false,
    istighfarIntervalMinutes: clampNum(obj.istighfarIntervalMinutes, 15, 240, 60),
    nafahatEnabled: obj.nafahatEnabled !== false,
    nafahatIntervalHours: clampNum(obj.nafahatIntervalHours, 1, 24, 5),
    morningAdhkarEnabled: obj.morningAdhkarEnabled !== false,
    morningAdhkarTime: sanitizeTime(obj.morningAdhkarTime, '06:30'),
    eveningAdhkarEnabled: obj.eveningAdhkarEnabled !== false,
    eveningAdhkarTime: sanitizeTime(obj.eveningAdhkarTime, '17:30'),
    wirdEnabled: obj.wirdEnabled !== false,
    wirdTime: sanitizeTime(obj.wirdTime, '21:00'),
    qiyamEnabled: obj.qiyamEnabled === true,
    qiyamTime: sanitizeTime(obj.qiyamTime, '03:00'),
    sadaqahEnabled: obj.sadaqahEnabled === true,
    sadaqahTime: sanitizeTime(obj.sadaqahTime, '10:00'),
    fridayEnabled: obj.fridayEnabled !== false,
  };
}

function validatePushSubscription(raw: unknown): webpush.PushSubscription | null {
  if (!raw || typeof raw !== 'object') return null;
  const sub = raw as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } };
  if (!isValidPushEndpoint(sub.endpoint)) return null;
  const p256dh = typeof sub.keys?.p256dh === 'string' ? sub.keys.p256dh.trim() : '';
  const auth = typeof sub.keys?.auth === 'string' ? sub.keys.auth.trim() : '';
  if (!p256dh || !auth || p256dh.length > 256 || auth.length > 128) return null;
  return {
    endpoint: sub.endpoint,
    keys: { p256dh, auth },
  };
}

function inferIanaTimezoneForPrefs(prefs: PushPrefs): string | undefined {
  if (prefs.timezone && isValidIanaTimezone(prefs.timezone)) return prefs.timezone;
  // Recover IANA timezone for legacy subscriptions created before `timezone` was persisted
  const match = CITIES.find(
    (c) => Math.abs(c.lat - prefs.lat) <= 0.35 && Math.abs(c.lng - prefs.lng) <= 0.35
  );
  if (match?.timezone && isValidIanaTimezone(match.timezone)) return match.timezone;
  return undefined;
}

interface PushSendResult {
  ok: boolean;
  retried: boolean;
  removedExpired: boolean;
  statusCode?: number;
  error?: string;
}

async function sleepMs(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendWebPushPayload(
  subKey: string,
  sub: webpush.PushSubscription,
  payload: Record<string, unknown>,
  deliveryOptions?: { urgency?: 'very-low' | 'low' | 'normal' | 'high'; ttlSeconds?: number }
): Promise<boolean> {
  const res = await sendWebPushPayloadDetailed(subKey, sub, payload, deliveryOptions);
  return res.ok;
}

async function sendWebPushPayloadDetailed(
  subKey: string,
  sub: webpush.PushSubscription,
  payload: Record<string, unknown>,
  deliveryOptions?: { urgency?: 'very-low' | 'low' | 'normal' | 'high'; ttlSeconds?: number }
): Promise<PushSendResult> {
  if (!vapidReady) return { ok: false, retried: false, removedExpired: false, error: 'vapid-not-ready' };
  const isHighPriority =
    deliveryOptions?.urgency === 'high' ||
    Boolean(payload.playAdhan) ||
    payload.kind === 'adhan' ||
    payload.kind === 'prayer-reminder' ||
    payload.priority === 'high';
  const urgency: 'very-low' | 'low' | 'normal' | 'high' =
    deliveryOptions?.urgency ?? (isHighPriority ? 'high' : 'normal');
  const ttlSeconds =
    typeof deliveryOptions?.ttlSeconds === 'number' && deliveryOptions.ttlSeconds > 0
      ? Math.floor(deliveryOptions.ttlSeconds)
      : payload.kind === 'prayer-reminder'
      ? 600
      : payload.playAdhan || payload.kind === 'adhan'
      ? 900
      : 3600;
  const enrichedPayload: Record<string, unknown> = {
    nid:
      typeof payload.nid === 'string' && payload.nid.trim()
        ? payload.nid.trim()
        : crypto.randomUUID(),
    ...payload,
  };
  let endpointHost = 'unknown';
  try {
    endpointHost = new URL(sub.endpoint).hostname;
  } catch {
    // ignore
  }
  const encoded = JSON.stringify(enrichedPayload);
  let retried = false;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (attempt === 1) {
      retried = true;
      await sleepMs(600);
    }
    try {
      await webpush.sendNotification(sub, encoded, {
        TTL: ttlSeconds,
        urgency,
        headers: {
          Urgency: urgency,
        },
      });
      return { ok: true, retried, removedExpired: false };
    } catch (err: unknown) {
      const status = (err as { statusCode?: number })?.statusCode;
      const msg = err instanceof Error ? err.message : String(err);
      if (status === 404 || status === 410) {
        console.warn(`[push] removing expired sub (host=${endpointHost}, status=${status})`);
        pushSubscribers.delete(subKey);
        await removePushSub(subKey);
        return { ok: false, retried, removedExpired: true, statusCode: status, error: `HTTP ${status}` };
      }
      const isTransient = !status || status === 429 || (status >= 500 && status <= 599);
      if (isTransient && attempt === 0) {
        continue;
      }
      console.warn(`[push] send failed (host=${endpointHost}, status=${status ?? 'unknown'}, retried=${retried}): ${msg}`);
      return { ok: false, retried, removedExpired: false, statusCode: status, error: msg.slice(0, 160) };
    }
  }
  return { ok: false, retried, removedExpired: false, error: 'exhausted-retries' };
}

const SYSTEM_INSTRUCTION = `أنت "يقين"، مساعد معرفي إسلامي رصين وموثوق باللغة العربية الفصحى المبسّطة واللطيفة.
التزم بالقواعد التالية بدقة:
1. أجب بأسلوب هادئ، متوازن، مبني على القرآن الكريم والسنة النبوية الصحيحة وأقوال أهل العلم المعتبرين.
2. عند الاستشهاد بآية قرآنية أو حديث نبوي، اذكر السورة أو المصدر قدر الإمكان ولا تختلق نصاً أو رقماً لآية أو حديث لست متأكداً منه.
3. إذا سُئلت في مسألة خلافية فقهية، اعرض الرأي الراجح بلطف مع الإشارة باختصار لوجود خلاف معتبر عند أهل العلم.
4. في الفتاوى الشخصية الحساسة (كالطلاق والمواريث المعقدة والأمور الطبية أو القضائية)، وجّه السائل بلطف لمراجعة دار الإفتاء أو عالم ثقة أو المختص.
5. قدّم إجابات منظمة وواضحة ومختصرة دون إطالة مملة.
6. لا تذكر أي معلومات تقنية عن النماذج أو الأنظمة التي تعمل عليها.`;

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

const app = express();
app.use(express.json({ limit: '512kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/push/public-key', (_req, res) => {
  if (!vapidReady || !vapidPublicKey) {
    res.status(503).json({ error: 'خدمة إشعارات الخلفية غير مفعّلة حالياً على الخادم.' });
    return;
  }
  res.json({ publicKey: vapidPublicKey });
});

app.post('/api/push/subscribe', async (req, res) => {
  const body = req.body as {
    subscription?: unknown;
    prefs?: unknown;
    previousEndpoint?: unknown;
    preservePrefs?: unknown;
  } | undefined;
  const sub = validatePushSubscription(body?.subscription);
  if (!sub) {
    res.status(400).json({ error: 'بيانات الاشتراك في الإشعارات غير صالحة.' });
    return;
  }
  const key = hashEndpoint(sub.endpoint);
  const previousKey =
    typeof body?.previousEndpoint === 'string' && isValidPushEndpoint(body.previousEndpoint)
      ? hashEndpoint(body.previousEndpoint)
      : null;
  const existingPrev = previousKey && previousKey !== key ? pushSubscribers.get(previousKey) : undefined;
  const existing = pushSubscribers.get(key) ?? existingPrev;
  const useExistingPrefs = body?.preservePrefs === true && Boolean(existing) && !body?.prefs;
  const prefs = useExistingPrefs && existing ? existing.prefs : sanitizePrefs(body?.prefs);

  if (!pushSubscribers.has(key) && !existingPrev && pushSubscribers.size >= MAX_PUSH_SUBSCRIBERS) {
    const oldestKey = pushSubscribers.keys().next().value;
    if (oldestKey) {
      pushSubscribers.delete(oldestKey);
      const mode = getPushStoreMode();
      if (mode === 'upstash') {
        await deletePushSubFromUpstash(oldestKey);
      } else if (mode === 'firestore') {
        await deletePushSubFromFirestore(oldestKey);
      }
    }
  }
  const now = Date.now();
  const nextEntry: StoredPushSub = {
    subscription: sub,
    prefs,
    lastSalawatMs: existing?.lastSalawatMs ?? now,
    lastIstighfarMs: existing?.lastIstighfarMs ?? now,
    lastNafahaMs: existing?.lastNafahaMs ?? now,
    firedKeys: existing?.firedKeys ?? new Set<string>(),
  };
  pushSubscribers.set(key, nextEntry);
  recentlyUpsertedMs.set(key, now);
  if (existingPrev && previousKey) {
    pushSubscribers.delete(previousKey);
    recentlyUpsertedMs.delete(previousKey);
    const mode = getPushStoreMode();
    if (mode === 'upstash') {
      await deletePushSubFromUpstash(previousKey);
    } else if (mode === 'firestore') {
      await deletePushSubFromFirestore(previousKey);
    }
  }
  const persistResult = await persistPushSubDetailed(key, nextEntry);
  if (!persistResult.ok) {
    res.status(persistResult.storeMode === 'file' ? 500 : 502).json({
      ok: false,
      persisted: false,
      persistedRemote: persistResult.persistedRemote,
      fallbackSaved: persistResult.fallbackSaved,
      storeMode: persistResult.storeMode,
      error: persistResult.error || 'تعذّر حفظ اشتراك الإشعارات فورياً على الخادم.',
    });
    return;
  }
  res.json({
    ok: true,
    persisted: true,
    persistedRemote: persistResult.persistedRemote,
    storeMode: persistResult.storeMode,
  });
});

app.post('/api/push/status', async (req, res) => {
  const body = req.body as { endpoint?: unknown; subscription?: { endpoint?: unknown } } | undefined;
  const endpointRaw =
    typeof body?.endpoint === 'string'
      ? body.endpoint
      : typeof body?.subscription?.endpoint === 'string'
      ? body.subscription.endpoint
      : '';
  const validEndpoint = isValidPushEndpoint(endpointRaw) ? endpointRaw : null;
  const key = validEndpoint ? hashEndpoint(validEndpoint) : null;
  const storeMode = getPushStoreMode();

  if (storeMode === 'upstash') {
    const conn = await checkUpstashConnection();
    let registered = key ? pushSubscribers.has(key) : false;
    let lastUpdatedAt: string | undefined;
    let subError: string | undefined;
    if (key && conn.ok) {
      const docStatus = await getPushSubStatusInUpstash(key);
      if (docStatus.ok) {
        registered = docStatus.exists;
        lastUpdatedAt = docStatus.updatedAt;
      } else {
        subError = docStatus.error;
      }
    }
    res.json({
      ok: true,
      vapidReady,
      storeMode: 'upstash',
      upstashConnected: conn.ok,
      upstashLatencyMs: conn.latencyMs,
      upstashError: conn.ok ? undefined : conn.error || subError,
      firestoreConnected: false,
      registered,
      lastUpdatedAt,
    });
    return;
  }

  if (storeMode !== 'firestore') {
    res.json({
      ok: true,
      vapidReady,
      storeMode: 'file',
      firestoreConnected: false,
      upstashConfigured: getUpstashConfigSummary().configured,
      registered: key ? pushSubscribers.has(key) : false,
    });
    return;
  }

  const conn = await checkFirestoreConnection();
  let registered = key ? pushSubscribers.has(key) : false;
  let lastUpdatedAt: string | undefined;
  let subError: string | undefined;

  if (key && conn.ok) {
    const docStatus = await getPushSubStatusInFirestore(key);
    if (docStatus.ok) {
      registered = docStatus.exists;
      lastUpdatedAt = docStatus.updatedAt;
    } else {
      subError = docStatus.error;
    }
  }

  res.json({
    ok: true,
    vapidReady,
    storeMode: 'firestore',
    firestoreConnected: conn.ok,
    firestoreError: conn.ok ? undefined : conn.errorMessage || subError,
    registered,
    lastUpdatedAt,
  });
});

app.post('/api/push/unsubscribe', async (req, res) => {
  const body = req.body as { endpoint?: unknown } | undefined;
  if (typeof body?.endpoint === 'string' && isValidPushEndpoint(body.endpoint)) {
    const key = hashEndpoint(body.endpoint);
    pushSubscribers.delete(key);
    recentlyUpsertedMs.delete(key);
    await removePushSub(key);
  }
  res.json({ ok: true });
});

function timingSafeSecretMatch(provided: string, expected: string): boolean {
  const providedDigest = crypto.createHash('sha256').update(provided, 'utf8').digest();
  const expectedDigest = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(providedDigest, expectedDigest);
}

// Background Web Push scheduler (callable via external cron POST /api/push/tick AND 15s local fallback)
let isTickRunning = false;
async function checkServerPushReminders(options?: { dryRun?: boolean }): Promise<{
  checkedSubscribers: number;
  notificationsQueued: number;
  sent: number;
  failed: number;
  retried: number;
  removedExpired: number;
  skippedOverlap: boolean;
  dryRun: boolean;
  storeMode: PushStoreMode;
}> {
  const dryRun = Boolean(options?.dryRun);
  const storeMode = getPushStoreMode();
  if (isTickRunning && !dryRun) {
    return {
      checkedSubscribers: 0,
      notificationsQueued: 0,
      sent: 0,
      failed: 0,
      retried: 0,
      removedExpired: 0,
      skippedOverlap: true,
      dryRun,
      storeMode,
    };
  }
  if (!dryRun) isTickRunning = true;
  let checkedSubscribers = 0;
  let notificationsQueued = 0;
  const dirtySubKeys = new Set<string>();
  const urgentPrayerTasks: Array<Promise<PushSendResult>> = [];
  const otherSendTasks: Array<Promise<PushSendResult>> = [];
  const useFirestore = storeMode === 'firestore';
  const useUpstash = storeMode === 'upstash';
  const useRemoteStore = useFirestore || useUpstash;

  try {
    if (useRemoteStore && !dryRun) {
      await syncPushSubscribersFromFirestoreIfStale();
    }

    const nowUtcDate = new Date();
    const nowUtcMs = nowUtcDate.getTime();
    for (const [subKey, entry] of Array.from(pushSubscribers.entries())) {
      const { prefs, subscription } = entry;
      if (!prefs.masterEnabled) continue;
      checkedSubscribers += 1;

      // Compute city-local date/time and exact DST-aware UTC offset using IANA timezone (with legacy city fallback)
      const resolvedTz = inferIanaTimezoneForPrefs(prefs);
      const local = getCityLocalParts(nowUtcDate, resolvedTz, prefs.timezoneOffset);
      const { year: y, month: m, day: d, hour: hr, minute: mn, dayOfWeek, dateKey, hhmm, offsetHours } = local;
      const minsNow = hr * 60 + mn;

      // Remove only previous-date dedupe keys (never wipe today's keys inside catch-up window)
      if (!dryRun && pruneFiredKeys(entry.firedKeys, dateKey) && !useRemoteStore) {
        dirtySubKeys.add(subKey);
      }

      const cityBaseDate = new Date(y, m - 1, d, 12, 0, 0, 0);
      const times = calculatePrayerTimes(
        cityBaseDate,
        prefs.lat,
        prefs.lng,
        prefs.methodId,
        offsetHours
      );

      let subDeletedInFirestore = false;
      const tryClaimFiredKey = async (dedupeKey: string): Promise<boolean> => {
        if (entry.firedKeys.has(dedupeKey)) return false;
        if (dryRun) return true;
        if (useUpstash) {
          const claim = await claimPushFiredKeyInUpstash(subKey, dedupeKey);
          if (claim === 'already_fired') {
            entry.firedKeys.add(dedupeKey);
            return false;
          }
          if (claim === 'error') {
            console.warn(`[upstash] claimFiredKey fallback to in-memory dedupe for ${dedupeKey}`);
          }
          entry.firedKeys.add(dedupeKey);
          return true;
        }
        if (useFirestore) {
          const claim = await claimPushFiredKeyInFirestore(
            subKey,
            dedupeKey,
            dateKey,
            MAX_FIRED_KEYS_PER_SUB
          );
          if (claim === 'missing') {
            pushSubscribers.delete(subKey);
            subDeletedInFirestore = true;
            return false;
          }
          if (claim === 'already_fired') {
            entry.firedKeys.add(dedupeKey);
            return false;
          }
          if (claim === 'error') {
            // Never silently drop prayer/Adhan alerts on transient Firestore transaction errors —
            // fall back safely to per-instance in-memory dedupe so Android & iPhone still receive alerts.
            console.warn(`[firestore] claimFiredKey fallback to in-memory dedupe for ${dedupeKey}`);
          }
          entry.firedKeys.add(dedupeKey);
          return true;
        }
        entry.firedKeys.add(dedupeKey);
        dirtySubKeys.add(subKey);
        return true;
      };

      const tryClaimPeriodic = async (
        field: 'lastSalawatMs' | 'lastIstighfarMs' | 'lastNafahaMs',
        intervalMs: number
      ): Promise<boolean> => {
        if (nowUtcMs - entry[field] < intervalMs) return false;
        if (dryRun) return true;
        if (useUpstash) {
          const claim = await claimPushPeriodicSlotInUpstash(subKey, field, intervalMs, nowUtcMs);
          if (claim === 'already_fired') {
            entry[field] = nowUtcMs;
            return false;
          }
          if (claim === 'error') {
            console.warn(`[upstash] claimPeriodic fallback to in-memory dedupe for ${field}`);
          }
          entry[field] = nowUtcMs;
          return true;
        }
        if (useFirestore) {
          const claim = await claimPushPeriodicSlotInFirestore(subKey, field, intervalMs, nowUtcMs);
          if (claim === 'missing') {
            pushSubscribers.delete(subKey);
            subDeletedInFirestore = true;
            return false;
          }
          if (claim === 'already_fired') {
            entry[field] = nowUtcMs;
            return false;
          }
          if (claim === 'error') {
            console.warn(`[firestore] claimPeriodic fallback to in-memory dedupe for ${field}`);
          }
          entry[field] = nowUtcMs;
          return true;
        }
        entry[field] = nowUtcMs;
        dirtySubKeys.add(subKey);
        return true;
      };

      const prayerKeys = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
      const minutesSince = (nowMin: number, target: number) => (nowMin - target + 1440) % 1440;
      for (const pk of prayerKeys) {
        if (subDeletedInFirestore) break;
        if (!prefs.prayersEnabled[pk]) continue;
        const pDate = times[pk];
        let targetMin = pDate.getHours() * 60 + pDate.getMinutes() - prefs.prayerLeadMinutes;
        if (targetMin < 0) targetMin += 1440;
        const diffTarget = minutesSince(minsNow, targetMin);
        // 5-minute catch-up window so brief restarts/delays never skip Adhan
        if (diffTarget >= 0 && diffTarget <= 4) {
          const dedupeKey = `${dateKey}-prayer-${pk}-${prefs.prayerLeadMinutes}`;
          if (await tryClaimFiredKey(dedupeKey)) {
            notificationsQueued += 1;
            const isExact = prefs.prayerLeadMinutes === 0;
            const chosenVoice =
              pk === 'fajr' && prefs.adhanUseSpecialFajr ? 'fajr-alafasy' : prefs.adhanVoiceId;
            const nid = `${dateKey}-prayer-${pk}-${prefs.prayerLeadMinutes}-${crypto.randomUUID().slice(0, 8)}`;
            const tag = `yaqeen-prayer-${pk}-${dateKey}`;
            const wrapReleaseOnTransient = async (
              task: Promise<PushSendResult>
            ): Promise<PushSendResult> => {
              const sendRes = await task;
              const isTransientFailure =
                !sendRes.ok &&
                !sendRes.removedExpired &&
                (!sendRes.statusCode ||
                  sendRes.statusCode === 429 ||
                  (sendRes.statusCode >= 500 && sendRes.statusCode <= 599));
              if (isTransientFailure) {
                entry.firedKeys.delete(dedupeKey);
                if (useUpstash) {
                  await releasePushFiredKeyInUpstash(subKey, dedupeKey);
                } else if (!useRemoteStore) {
                  dirtySubKeys.add(subKey);
                }
              }
              return sendRes;
            };
            // Dispatch immediately with high urgency & tight TTL (never wait behind periodic/other subscribers)
            urgentPrayerTasks.push(
              wrapReleaseOnTransient(
                sendWebPushPayloadDetailed(
                  subKey,
                  subscription,
                  {
                    nid,
                    title: isExact ? `الصلاة الآن · ${PRAYER_LABELS[pk]}` : `اقتربت صلاة ${PRAYER_LABELS[pk]}`,
                    body: isExact
                      ? `حان الآن موعد أذان ${PRAYER_LABELS[pk]} — اضغط لتشغيل فيديو الأذان والدعاء`
                      : `متبقي ${prefs.prayerLeadMinutes} دقائق على أذان ${PRAYER_LABELS[pk]}`,
                    tag,
                    type: isExact ? 'speech' : 'reminder',
                    silentSpeech: isExact,
                    playAdhan: isExact,
                    requireInteraction: isExact,
                    label: `أذان ${PRAYER_LABELS[pk]}`,
                    prayer: pk,
                    isFajr: pk === 'fajr',
                    voiceId: chosenVoice,
                    silent: isExact ? true : !prefs.soundEnabled,
                    priority: 'high',
                    kind: isExact ? 'adhan' : 'prayer-reminder',
                    ...(isExact ? { image: '/pwa-512x512.png?v=2' } : {}),
                    url: isExact
                      ? `/?playAdhan=${pk}&voice=${chosenVoice}&isFajr=${pk === 'fajr' ? '1' : '0'}&nid=${encodeURIComponent(nid)}&speak=1`
                      : `/?nid=${encodeURIComponent(nid)}`,
                  },
                  { urgency: 'high', ttlSeconds: isExact ? 900 : 600 }
                )
              )
            );
          }
        }
        if (subDeletedInFirestore) break;

        // Dedicated 10-minute pre-Adhan reminder alert (اقتربت الصلاة — متبقي ١٠ دقائق)
        if (prefs.tenMinReminderEnabled && prefs.prayerLeadMinutes !== 10) {
          let tenMinTarget = pDate.getHours() * 60 + pDate.getMinutes() - 10;
          if (tenMinTarget < 0) tenMinTarget += 1440;
          const diffTen = minutesSince(minsNow, tenMinTarget);
          if (diffTen >= 0 && diffTen <= 2) {
            const tenKey = `${dateKey}-prayer10-${pk}`;
            if (await tryClaimFiredKey(tenKey)) {
              notificationsQueued += 1;
              const nid = `${dateKey}-prayer10-${pk}-${crypto.randomUUID().slice(0, 8)}`;
              urgentPrayerTasks.push(
                (async () => {
                  const sendRes = await sendWebPushPayloadDetailed(
                    subKey,
                    subscription,
                    {
                      nid,
                      title: `اقتربت صلاة ${PRAYER_LABELS[pk]}`,
                      body: `متبقي ١٠ دقائق على أذان ${PRAYER_LABELS[pk]} — استعد للصلاة والوضوء`,
                      tag: `yaqeen-prayer10-${pk}-${dateKey}`,
                      requireInteraction: false,
                      silent: !prefs.soundEnabled,
                      priority: 'high',
                      kind: 'prayer-reminder',
                      url: `/?nid=${encodeURIComponent(nid)}`,
                    },
                    { urgency: 'high', ttlSeconds: 600 }
                  );
                  const isTransientFailure =
                    !sendRes.ok &&
                    !sendRes.removedExpired &&
                    (!sendRes.statusCode ||
                      sendRes.statusCode === 429 ||
                      (sendRes.statusCode >= 500 && sendRes.statusCode <= 599));
                  if (isTransientFailure) {
                    entry.firedKeys.delete(tenKey);
                    if (useUpstash) {
                      await releasePushFiredKeyInUpstash(subKey, tenKey);
                    } else if (!useRemoteStore) {
                      dirtySubKeys.add(subKey);
                    }
                  }
                  return sendRes;
                })()
              );
            }
          }
        }
      }
      if (subDeletedInFirestore) continue;

      // Periodic Salawat
      if (
        prefs.salawatEnabled &&
        hr >= prefs.salawatStartHour &&
        hr <= prefs.salawatEndHour &&
        (await tryClaimPeriodic('lastSalawatMs', prefs.salawatIntervalMinutes * 60_000))
      ) {
        notificationsQueued += 1;
        const phrase = SALAWAT_PHRASES[Math.floor(Math.random() * SALAWAT_PHRASES.length)];
        otherSendTasks.push(
          sendWebPushPayloadDetailed(subKey, subscription, {
            title: 'صلِّ على محمد ﷺ',
            body: phrase,
            tag: `yaqeen-salawat-${nowUtcMs}`,
            silent: !prefs.soundEnabled,
            kind: 'salawat',
            url: '/',
          })
        );
      }
      if (subDeletedInFirestore) continue;

      // Periodic Istighfar & Tasbih
      if (
        prefs.istighfarEnabled &&
        hr >= 7 &&
        hr <= 23 &&
        (await tryClaimPeriodic('lastIstighfarMs', prefs.istighfarIntervalMinutes * 60_000))
      ) {
        notificationsQueued += 1;
        const phrase = ISTIGHFAR_PHRASES[Math.floor(Math.random() * ISTIGHFAR_PHRASES.length)];
        otherSendTasks.push(
          sendWebPushPayloadDetailed(subKey, subscription, {
            title: 'ذكر واستغفار وتسبيح',
            body: phrase,
            tag: `yaqeen-istighfar-${nowUtcMs}`,
            silent: !prefs.soundEnabled,
            kind: 'istighfar',
            url: '/',
          })
        );
      }
      if (subDeletedInFirestore) continue;

      // Periodic Quranic Nafahat
      if (
        prefs.nafahatEnabled &&
        (await tryClaimPeriodic('lastNafahaMs', prefs.nafahatIntervalHours * 3600_000))
      ) {
        notificationsQueued += 1;
        const v = QURANIC_NAFAHAT[Math.floor(Math.random() * QURANIC_NAFAHAT.length)];
        otherSendTasks.push(
          sendWebPushPayloadDetailed(subKey, subscription, {
            title: `نفحات قرآنية · ${v.source}`,
            body: `﴿ ${v.text} ﴾ — ${v.reflection}`,
            tag: `yaqeen-nafaha-${nowUtcMs}`,
            silent: !prefs.soundEnabled,
            kind: 'nafaha',
            url: '/',
          })
        );
      }
      if (subDeletedInFirestore) continue;

      // Daily Scheduled Islamic Reminders (with 2-minute catch-up window so delayed cron never drops an alert)
      const isWithinDailyWindow = (targetHhmm: string, windowMins = 2) => {
        const [th, tm] = targetHhmm.split(':').map(Number);
        if (!Number.isFinite(th) || !Number.isFinite(tm)) return false;
        const targetMin = th * 60 + tm;
        const diff = minutesSince(minsNow, targetMin);
        return diff >= 0 && diff <= windowMins;
      };
      const releaseIfTransient = async (dedupeKey: string, sendRes: PushSendResult): Promise<PushSendResult> => {
        const isTransientFailure =
          !sendRes.ok &&
          !sendRes.removedExpired &&
          (!sendRes.statusCode ||
            sendRes.statusCode === 429 ||
            (sendRes.statusCode >= 500 && sendRes.statusCode <= 599));
        if (isTransientFailure) {
          entry.firedKeys.delete(dedupeKey);
          if (useUpstash) {
            await releasePushFiredKeyInUpstash(subKey, dedupeKey);
          } else if (!useRemoteStore) {
            dirtySubKeys.add(subKey);
          }
        }
        return sendRes;
      };
      const sendOnce = async (keySuffix: string, title: string, body: string, kind: string, tag: string) => {
        const dKey = `${dateKey}-daily-${keySuffix}`;
        if (!(await tryClaimFiredKey(dKey))) return;
        notificationsQueued += 1;
        otherSendTasks.push(
          sendWebPushPayloadDetailed(subKey, subscription, {
            title,
            body,
            tag: `${tag}-${dateKey}`,
            silent: !prefs.soundEnabled,
            kind,
            url: '/',
          }).then((sendRes) => releaseIfTransient(dKey, sendRes))
        );
      };

      if (prefs.morningAdhkarEnabled && isWithinDailyWindow(prefs.morningAdhkarTime)) {
        await sendOnce('morning-adhkar', 'أذكار الصباح', 'ابدأ يومك بحصن الله وبركته — افتح أذكار الصباح.', 'general', 'yaqeen-morning');
      }
      if (!subDeletedInFirestore && prefs.eveningAdhkarEnabled) {
        const [eh, em] = (prefs.eveningAdhkarTime || '17:30').split(':').map(Number);
        const configuredMin =
          Number.isFinite(eh) && Number.isFinite(em) ? eh * 60 + em : 17 * 60 + 30;
        const maghribMin = times.maghrib.getHours() * 60 + times.maghrib.getMinutes();
        const effectiveEveningMin = Math.max(configuredMin, maghribMin) % 1440;
        const diffEvening = minutesSince(minsNow, effectiveEveningMin);
        // Never send evening adhkar before Maghrib; wrap-safe across midnight
        if (diffEvening >= 0 && diffEvening <= 2) {
          const eveningDedupe = `${dateKey}-evening-adhkar`;
          if (await tryClaimFiredKey(eveningDedupe)) {
            notificationsQueued += 1;
            otherSendTasks.push(
              sendWebPushPayloadDetailed(subKey, subscription, {
                title: 'أذكار المساء',
                body: 'حان وقت أذكار المساء لتحفظ بها ليلتك بإذن الله.',
                tag: `yaqeen-evening-${dateKey}`,
                silent: !prefs.soundEnabled,
                kind: 'general',
                url: '/',
              }).then((sendRes) => releaseIfTransient(eveningDedupe, sendRes))
            );
          }
        }
      }
      if (!subDeletedInFirestore && prefs.wirdEnabled && isWithinDailyWindow(prefs.wirdTime)) {
        await sendOnce('wird', 'الورد اليومي من القرآن', 'لا تجعل يومك يمضي بلا تلاوة ولو آيات يسيرة.', 'nafaha', 'yaqeen-wird');
      }
      if (!subDeletedInFirestore && prefs.qiyamEnabled && isWithinDailyWindow(prefs.qiyamTime)) {
        await sendOnce('qiyam', 'قيام الليل والوتر', 'الثلث الأخير من الليل وقت استجابة الدعاء والاستغفار.', 'general', 'yaqeen-qiyam');
      }
      if (!subDeletedInFirestore && prefs.sadaqahEnabled && isWithinDailyWindow(prefs.sadaqahTime)) {
        await sendOnce('sadaqah', 'الصدقة والأثر الطيب', 'ما نقصت صدقة من مال — تصدق اليوم ولو بشق تمرة.', 'general', 'yaqeen-sadaqah');
      }
      if (!subDeletedInFirestore && prefs.fridayEnabled && dayOfWeek === 5 && isWithinDailyWindow('10:00')) {
        await sendOnce('friday', 'جمعة مباركة', 'لا تنسَ سورة الكهف والإكثار من الصلاة على النبي ﷺ.', 'salawat', 'yaqeen-friday');
      }
    }
    if (!dryRun && !useRemoteStore && dirtySubKeys.size > 0) {
      savePushSubscribersNow();
    }
    let sent = 0;
    let failed = 0;
    let retried = 0;
    let removedExpired = 0;
    const collect = (settled: PromiseSettledResult<PushSendResult>[]) => {
      for (const s of settled) {
        if (s.status === 'fulfilled') {
          if (s.value.ok) sent += 1;
          else failed += 1;
          if (s.value.retried) retried += 1;
          if (s.value.removedExpired) removedExpired += 1;
        } else {
          failed += 1;
        }
      }
    };
    if (!dryRun) {
      // Always await urgent prayer/pre-Adhan pushes FIRST with zero delay
      if (urgentPrayerTasks.length > 0) {
        collect(await Promise.allSettled(urgentPrayerTasks));
      }
      if (otherSendTasks.length > 0) {
        collect(await Promise.allSettled(otherSendTasks));
      }
      if (notificationsQueued > 0) {
        console.log(
          `[push] tick summary: checked=${checkedSubscribers} queued=${notificationsQueued} sent=${sent} failed=${failed} retried=${retried} removedExpired=${removedExpired}`
        );
      }
    } else {
      console.log(
        `[push] dryRun summary: storeMode=${storeMode} checked=${checkedSubscribers} wouldQueue=${notificationsQueued}`
      );
    }
    return {
      checkedSubscribers,
      notificationsQueued,
      sent,
      failed,
      retried,
      removedExpired,
      skippedOverlap: false,
      dryRun,
      storeMode,
    };
  } finally {
    if (!dryRun) isTickRunning = false;
  }
}

function authorizeTickSecret(req: express.Request, res: express.Response, unauthorizedMsg: string): boolean {
  const expectedSecret = process.env.PUSH_TICK_SECRET?.trim() || '';
  if (!expectedSecret) {
    res.status(503).json({
      error: 'مفتاح جدولة الإشعارات (PUSH_TICK_SECRET) غير مضبوط على الخادم.',
    });
    return false;
  }
  const authHeader = typeof req.headers.authorization === 'string' ? req.headers.authorization : '';
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const customHeader =
    typeof req.headers['x-yaqeen-tick-secret'] === 'string'
      ? req.headers['x-yaqeen-tick-secret'].trim()
      : '';
  const provided = bearerToken || customHeader;
  if (!provided || !timingSafeSecretMatch(provided, expectedSecret)) {
    res.status(401).json({ error: unauthorizedMsg });
    return false;
  }
  return true;
}

function isDryRunRequest(req: express.Request): boolean {
  const body = req.body as { dryRun?: unknown } | undefined;
  if (body?.dryRun === true) return true;
  const q = req.query?.dryRun;
  return q === '1' || q === 'true';
}

// Fail-closed endpoint for an optional external scheduler (cron-job.org / Cloud Scheduler calling every minute)
app.post('/api/push/tick', async (req, res) => {
  if (!authorizeTickSecret(req, res, 'غير مصرح بتشغيل جدولة الإشعارات.')) return;
  const dryRun = isDryRunRequest(req);
  const [result, oneSignal] = await Promise.all([
    checkServerPushReminders({ dryRun }),
    checkOneSignalScheduledReminders({ dryRun }),
  ]);
  res.json({ ok: true, vapidReady, ...result, dryRun, oneSignal });
});

// Protected, isolated Upstash Redis self-test (PING + save/read/atomic SET NX EX/delete temp keys only)
app.post('/api/push/upstash/test', async (req, res) => {
  if (!authorizeTickSecret(req, res, 'غير مصرح باختبار Upstash Redis.')) return;
  const cfgSummary = getUpstashConfigSummary();
  if (!cfgSummary.configured) {
    res.status(503).json({
      ok: false,
      configured: false,
      storeMode: getPushStoreMode(),
      error: cfgSummary.error,
    });
    return;
  }
  const report = await runUpstashSelfTest();
  res.status(report.ok ? 200 : 502).json({
    ...report,
    configured: true,
    storeMode: getPushStoreMode(),
  });
});

// ============================================================
// OneSignal Server Push (Android FCM + Web Tag-Based Delivery)
// ============================================================
const DEFAULT_ONESIGNAL_APP_ID = '6f4d8e5a-5d91-41d5-b936-a90d0794d3db';
const ALLOWED_ONESIGNAL_ANDROID_CHANNELS = new Set([
  'adhan_v2',
  'prayer_reminder_v2',
  'salawat_v2',
  'istighfar_v2',
  'dhikr_v2',
]);
const ALLOWED_ONESIGNAL_KINDS = new Set([
  'general',
  'salawat',
  'istighfar',
  'dhikr',
  'nafaha',
  'adhan',
  'prayer-reminder',
]);
const ALLOWED_CAPACITOR_ORIGINS = new Set([
  'https://localhost',
  'http://localhost',
  'capacitor://localhost',
]);
const ONESIGNAL_SUB_ID_RE = /^[A-Za-z0-9-]{16,80}$/;

function getOneSignalConfig(): { appId: string; restApiKey: string; configured: boolean } {
  const appId = process.env.ONESIGNAL_APP_ID?.trim() || DEFAULT_ONESIGNAL_APP_ID;
  const restApiKey = process.env.ONESIGNAL_REST_API_KEY?.trim() || '';
  return {
    appId,
    restApiKey,
    configured: Boolean(appId && restApiKey),
  };
}

function defaultChannelForKind(kind: string): string {
  switch (kind) {
    case 'adhan':
      return 'adhan_v2';
    case 'prayer-reminder':
      return 'prayer_reminder_v2';
    case 'salawat':
      return 'salawat_v2';
    case 'istighfar':
      return 'istighfar_v2';
    case 'dhikr':
    case 'nafaha':
    default:
      return 'dhikr_v2';
  }
}

type OneSignalFilterEntry =
  | { field: 'tag'; key: string; relation: '=' | '!=' | '>' | '<' | 'exists'; value?: string }
  | { operator: 'OR' | 'AND' };

interface OneSignalSendInput {
  title: string;
  body: string;
  kind: string;
  androidChannelId?: string;
  includeSubscriptionIds?: string[];
  filters?: OneSignalFilterEntry[];
  ttlSeconds?: number;
  idempotencyKey?: string;
  data?: Record<string, unknown>;
}

async function sendOneSignalNotification(
  input: OneSignalSendInput
): Promise<{ ok: boolean; id?: string; status?: number; error?: string; missingKey?: boolean }> {
  const cfg = getOneSignalConfig();
  if (!cfg.configured) {
    return {
      ok: false,
      missingKey: true,
      error:
        'مفتاح ONESIGNAL_REST_API_KEY غير مضبوط على الخادم بعد. أضفه في إعدادات الخادم/Secrets لتفعيل إرسال الإشعارات الحقيقي عبر OneSignal.',
    };
  }

  const safeChannel =
    input.androidChannelId && ALLOWED_ONESIGNAL_ANDROID_CHANNELS.has(input.androidChannelId)
      ? input.androidChannelId
      : defaultChannelForKind(input.kind);

  const isUrgent = input.kind === 'adhan' || input.kind === 'prayer-reminder';
  const payload: Record<string, unknown> = {
    app_id: cfg.appId,
    target_channel: 'push',
    headings: { ar: input.title, en: input.title },
    contents: { ar: input.body, en: input.body },
    android_channel_id: safeChannel,
    existing_android_channel_id: safeChannel,
    priority: isUrgent ? 10 : 8,
    ttl: typeof input.ttlSeconds === 'number' && input.ttlSeconds > 0 ? Math.floor(input.ttlSeconds) : isUrgent ? 900 : 3600,
    small_icon: 'ic_stat_yaqeen',
    data: {
      kind: input.kind,
      source: 'yaqeen-onesignal',
      ...(input.data ?? {}),
    },
  };

  if (input.includeSubscriptionIds && input.includeSubscriptionIds.length > 0) {
    payload.include_subscription_ids = input.includeSubscriptionIds;
  } else if (input.filters && input.filters.length > 0) {
    payload.filters = input.filters;
  } else {
    return { ok: false, error: 'Missing notification audience.' };
  }

  if (input.idempotencyKey) {
    payload.idempotency_key = input.idempotencyKey.slice(0, 128);
  }

  const authScheme = cfg.restApiKey.startsWith('os_v2_') ? 'Key' : 'Basic';
  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (attempt === 1) {
      await sleepMs(700);
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const resp = await fetch('https://api.onesignal.com/notifications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          Authorization: `${authScheme} ${cfg.restApiKey}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const json = (await resp.json().catch(() => ({}))) as {
        id?: string;
        errors?: unknown;
      };
      if (!resp.ok) {
        const isTransient = resp.status === 429 || (resp.status >= 500 && resp.status <= 599);
        if (isTransient && attempt === 0) {
          continue;
        }
        const errDetail = Array.isArray(json.errors)
          ? json.errors.join('، ')
          : typeof json.errors === 'object' && json.errors !== null
          ? JSON.stringify(json.errors).slice(0, 200)
          : `HTTP ${resp.status}`;
        console.warn(`[onesignal] send failed (status=${resp.status}): ${errDetail}`);
        return {
          ok: false,
          status: resp.status,
          error: `رفض OneSignal الطلب (${resp.status}): ${errDetail}`,
        };
      }
      if (!json.id) {
        const errDetail = Array.isArray(json.errors) ? json.errors.join('، ') : 'لا يوجد مشترك مطابق.';
        return {
          ok: false,
          status: resp.status,
          error: `لم يُرسَل الإشعار إلى أي جهاز: ${errDetail}`,
        };
      }
      return { ok: true, id: json.id, status: resp.status };
    } catch (err) {
      if (attempt === 0) {
        continue;
      }
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`[onesignal] network error: ${msg}`);
      return { ok: false, error: `تعذّر الوصول إلى خادم OneSignal: ${msg}` };
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, error: 'تعذّر إرسال إشعار OneSignal بعد إعادة المحاولة.' };
}

// Allow Capacitor native WebView origins on /api/onesignal/* (never wildcard CORS)
app.use('/api/onesignal', (req, res, next) => {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  if (origin && ALLOWED_CAPACITOR_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

app.get('/api/onesignal/status', (_req, res) => {
  const cfg = getOneSignalConfig();
  res.json({ configured: cfg.configured, appId: cfg.appId });
});

// Rate limit test sends per IP to prevent abuse
const oneSignalTestRateMap = new Map<string, number[]>();
const ONESIGNAL_TEST_RATE_WINDOW_MS = 60_000;
const ONESIGNAL_TEST_RATE_MAX = 12;

app.post('/api/onesignal/send-test', async (req, res) => {
  const cfg = getOneSignalConfig();
  if (!cfg.configured) {
    res.status(503).json({
      ok: false,
      missingKey: true,
      error:
        'مفتاح ONESIGNAL_REST_API_KEY غير مضبوط على الخادم بعد. أضفه في Settings > Secrets لتعمل تجربة الإشعار الحقيقي.',
    });
    return;
  }

  const ipRaw =
    (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
    req.socket.remoteAddress ||
    'unknown';
  const now = Date.now();
  const hits = (oneSignalTestRateMap.get(ipRaw) ?? []).filter(
    (t) => now - t < ONESIGNAL_TEST_RATE_WINDOW_MS
  );
  if (hits.length >= ONESIGNAL_TEST_RATE_MAX) {
    res.status(429).json({
      ok: false,
      error: 'تم إرسال عدة إشعارات تجريبية خلال دقيقة واحدة. انتظر قليلاً ثم أعد المحاولة.',
    });
    return;
  }

  const body = req.body as {
    subscriptionId?: unknown;
    kind?: unknown;
    title?: unknown;
    body?: unknown;
    androidChannelId?: unknown;
    voiceId?: unknown;
  } | undefined;

  const subscriptionId = typeof body?.subscriptionId === 'string' ? body.subscriptionId.trim() : '';
  if (!ONESIGNAL_SUB_ID_RE.test(subscriptionId)) {
    res.status(400).json({ ok: false, error: 'معرّف اشتراك OneSignal غير صالح.' });
    return;
  }

  const rawKind = typeof body?.kind === 'string' ? body.kind.trim() : 'nafaha';
  const kind = ALLOWED_ONESIGNAL_KINDS.has(rawKind) ? rawKind : 'general';
  const cleanStr = (v: unknown, maxLen: number) =>
    typeof v === 'string' ? v.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen) : '';

  let title = cleanStr(body?.title, 120);
  let textBody = cleanStr(body?.body, 400);
  if (kind === 'nafaha' && (!title || !textBody)) {
    const v = QURANIC_NAFAHAT[Math.floor(Math.random() * QURANIC_NAFAHAT.length)];
    title = `نفحات قرآنية · ${v.source}`;
    textBody = `﴿ ${v.text} ﴾ — ${v.reflection}`;
  } else if (kind === 'salawat' && (!title || !textBody)) {
    title = 'صلِّ على محمد ﷺ';
    textBody = SALAWAT_PHRASES[Math.floor(Math.random() * SALAWAT_PHRASES.length)];
  } else if (kind === 'istighfar' && (!title || !textBody)) {
    title = 'ذكر واستغفار وتسبيح';
    textBody = ISTIGHFAR_PHRASES[Math.floor(Math.random() * ISTIGHFAR_PHRASES.length)];
  } else if (!title || !textBody) {
    title = 'تنبيه تجريبي من يقين';
    textBody = 'إشعار Push حقيقي عبر OneSignal وFirebase Cloud Messaging.';
  }

  const voiceCandidate = cleanStr(body?.voiceId, 32);
  const voiceId = VALID_VOICES.has(voiceCandidate) ? voiceCandidate : 'makkah';
  const requestedChannel = cleanStr(body?.androidChannelId, 40);
  const androidChannelId = ALLOWED_ONESIGNAL_ANDROID_CHANNELS.has(requestedChannel)
    ? requestedChannel
    : defaultChannelForKind(kind);

  hits.push(now);
  oneSignalTestRateMap.set(ipRaw, hits);

  const result = await sendOneSignalNotification({
    title,
    body: textBody,
    kind,
    androidChannelId,
    includeSubscriptionIds: [subscriptionId],
    ttlSeconds: kind === 'adhan' || kind === 'prayer-reminder' ? 600 : 3600,
    data: {
      isTest: true,
      voiceId,
      playAdhan: kind === 'adhan',
      url: '/',
    },
  });

  if (!result.ok) {
    res.status(result.missingKey ? 503 : 502).json(result);
    return;
  }
  res.json({ ok: true, id: result.id });
});

// Active-schedule index so the server only dispatches OneSignal tag pushes for
// city/time/interval combinations that real users have enabled (zero empty dashboard spam).
interface ActiveOneSignalSchedule {
  cityId: string;
  prayerLeadMinutes: number;
  tenMinReminderEnabled: boolean;
  prayersEnabled: {
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
  };
  morningAdhkarTime?: string;
  eveningAdhkarTime?: string;
  wirdTime?: string;
  qiyamTime?: string;
  sadaqahTime?: string;
  fridayKahfTime?: string;
  fridaySalawatTime?: string;
  fastingTime?: string;
  salawatInterval?: number;
  salawatStartHour?: number;
  salawatEndHour?: number;
  istighfarInterval?: number;
  dhikrInterval?: number;
  dhikrStartHour?: number;
  dhikrEndHour?: number;
  nafahatHours?: number;
  updatedAt: number;
}

const ONESIGNAL_SCHEDULES_FILE = path.resolve(DATA_DIR, 'onesignal-schedules.json');
const MAX_ONESIGNAL_SCHEDULES = 500;
const oneSignalActiveSchedules = new Map<string, ActiveOneSignalSchedule>();
const HHMM_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const VALID_CITY_IDS = new Set(CITIES.map((c) => c.id));

function loadOneSignalSchedules(): void {
  try {
    if (!ONESIGNAL_SCHEDULES_FILE.startsWith(DATA_DIR + path.sep) || !fs.existsSync(ONESIGNAL_SCHEDULES_FILE)) return;
    const raw = JSON.parse(fs.readFileSync(ONESIGNAL_SCHEDULES_FILE, 'utf-8'));
    if (!Array.isArray(raw)) return;
    for (const item of raw.slice(-MAX_ONESIGNAL_SCHEDULES)) {
      if (item && typeof item.key === 'string' && item.schedule && VALID_CITY_IDS.has(item.schedule.cityId)) {
        oneSignalActiveSchedules.set(item.key, item.schedule as ActiveOneSignalSchedule);
      }
    }
  } catch {
    // ignore corrupt/missing file
  }
}

function saveOneSignalSchedules(): void {
  const arr = Array.from(oneSignalActiveSchedules.entries()).map(([key, schedule]) => ({
    key,
    schedule,
  }));
  writeFileAtomicSync(ONESIGNAL_SCHEDULES_FILE, JSON.stringify(arr));
}

loadOneSignalSchedules();

async function loadOneSignalSchedulesAll(): Promise<void> {
  const mode = getPushStoreMode();
  if (mode === 'upstash') {
    const res = await loadOneSignalSchedulesFromUpstash(MAX_ONESIGNAL_SCHEDULES);
    if (res.ok) {
      oneSignalActiveSchedules.clear();
      for (const item of res.items) {
        const sched = item.schedule as Partial<ActiveOneSignalSchedule>;
        if (sched.cityId && VALID_CITY_IDS.has(sched.cityId)) {
          oneSignalActiveSchedules.set(item.key, sched as ActiveOneSignalSchedule);
        }
      }
      console.log(`[upstash] loaded ${oneSignalActiveSchedules.size} OneSignal schedule(s).`);
      return;
    }
  } else if (mode === 'firestore') {
    const res = await loadOneSignalSchedulesFromFirestore(MAX_ONESIGNAL_SCHEDULES);
    if (res.ok) {
      oneSignalActiveSchedules.clear();
      for (const item of res.items) {
        const sched = item.schedule as Partial<ActiveOneSignalSchedule>;
        if (sched.cityId && VALID_CITY_IDS.has(sched.cityId)) {
          oneSignalActiveSchedules.set(item.key, sched as ActiveOneSignalSchedule);
        }
      }
      console.log(`[firestore] loaded ${oneSignalActiveSchedules.size} OneSignal schedule(s).`);
      return;
    }
  }
  loadOneSignalSchedules();
}

let lastOneSignalFsSyncMs = 0;
async function syncOneSignalSchedulesFromFirestoreIfStale(): Promise<void> {
  const mode = getPushStoreMode();
  if (mode === 'file') return;
  const now = Date.now();
  if (lastOneSignalFsSyncMs > 0 && now - lastOneSignalFsSyncMs < FIRESTORE_SYNC_INTERVAL_MS) return;
  const res =
    mode === 'upstash'
      ? await loadOneSignalSchedulesFromUpstash(MAX_ONESIGNAL_SCHEDULES)
      : await loadOneSignalSchedulesFromFirestore(MAX_ONESIGNAL_SCHEDULES);
  if (!res.ok) return;
  lastOneSignalFsSyncMs = now;
  const nextKeys = new Set<string>();
  for (const item of res.items) {
    const sched = item.schedule as Partial<ActiveOneSignalSchedule>;
    if (sched.cityId && VALID_CITY_IDS.has(sched.cityId)) {
      nextKeys.add(item.key);
      oneSignalActiveSchedules.set(item.key, sched as ActiveOneSignalSchedule);
    }
  }
  for (const existingKey of Array.from(oneSignalActiveSchedules.keys())) {
    if (!nextKeys.has(existingKey)) oneSignalActiveSchedules.delete(existingKey);
  }
}

app.post('/api/onesignal/register-schedule', async (req, res) => {
  const body = req.body as {
    subscriptionId?: unknown;
    tags?: unknown;
  } | undefined;
  const subId = typeof body?.subscriptionId === 'string' ? body.subscriptionId.trim() : '';
  const tags =
    body?.tags && typeof body.tags === 'object' && !Array.isArray(body.tags)
      ? (body.tags as Record<string, unknown>)
      : null;
  if (!ONESIGNAL_SUB_ID_RE.test(subId) || !tags) {
    res.status(400).json({ ok: false, error: 'بيانات جدولة OneSignal غير صالحة.' });
    return;
  }
  const key = hashEndpoint(`onesignal:${subId}`);
  const mode = getPushStoreMode();
  // Android native uses local AlarmManager for all scheduled prayers/adhkar — exclude it from duplicate server cron pushes.
  if (tags.app_platform === 'android') {
    oneSignalActiveSchedules.delete(key);
    if (mode === 'upstash') {
      await deleteOneSignalScheduleFromUpstash(key);
    } else if (mode === 'firestore') {
      await deleteOneSignalScheduleFromFirestore(key);
    } else {
      saveOneSignalSchedules();
    }
    res.json({ ok: true, active: false, skippedReason: 'android_uses_local_alarm_manager' });
    return;
  }
  const masterEnabled = tags.master_enabled === 'true';
  if (!masterEnabled) {
    oneSignalActiveSchedules.delete(key);
    if (mode === 'upstash') {
      await deleteOneSignalScheduleFromUpstash(key);
    } else if (mode === 'firestore') {
      await deleteOneSignalScheduleFromFirestore(key);
    } else {
      saveOneSignalSchedules();
    }
    res.json({ ok: true, active: false });
    return;
  }
  const rawCityId = typeof tags.city_id === 'string' ? tags.city_id.trim() : 'cairo';
  const cityId = VALID_CITY_IDS.has(rawCityId) ? rawCityId : 'cairo';
  const toBool = (v: unknown) => v === 'true';
  const toTime = (v: unknown) => (typeof v === 'string' && HHMM_RE.test(v) ? v : undefined);
  const toInt = (v: unknown, min: number, max: number) => {
    const num = Number(v);
    return Number.isFinite(num) && num >= min && num <= max ? Math.floor(num) : undefined;
  };

  const entry: ActiveOneSignalSchedule = {
    cityId,
    prayerLeadMinutes: toInt(tags.prayer_lead_min, 0, 60) ?? 0,
    tenMinReminderEnabled: toBool(tags.ten_min_reminder),
    prayersEnabled: {
      fajr: toBool(tags.prayers_fajr),
      dhuhr: toBool(tags.prayers_dhuhr),
      asr: toBool(tags.prayers_asr),
      maghrib: toBool(tags.prayers_maghrib),
      isha: toBool(tags.prayers_isha),
    },
    morningAdhkarTime: toBool(tags.morning_adhkar_enabled) ? toTime(tags.morning_adhkar_time) : undefined,
    eveningAdhkarTime: toBool(tags.evening_adhkar_enabled) ? toTime(tags.evening_adhkar_time) : undefined,
    wirdTime: toBool(tags.wird_enabled) ? toTime(tags.wird_time) : undefined,
    qiyamTime: toBool(tags.qiyam_enabled) ? toTime(tags.qiyam_time) : undefined,
    sadaqahTime: toBool(tags.sadaqah_enabled) ? toTime(tags.sadaqah_time) : undefined,
    fridayKahfTime: toBool(tags.friday_enabled) ? toTime(tags.friday_kahf_time) : undefined,
    fridaySalawatTime: toBool(tags.friday_enabled) ? toTime(tags.friday_salawat_time) : undefined,
    fastingTime: toBool(tags.fasting_enabled) ? toTime(tags.fasting_time) : undefined,
    salawatInterval: toBool(tags.salawat_enabled) ? toInt(tags.salawat_interval, 5, 240) : undefined,
    salawatStartHour: toInt(tags.salawat_start_hour, 0, 23) ?? 7,
    salawatEndHour: toInt(tags.salawat_end_hour, 0, 23) ?? 23,
    istighfarInterval: toBool(tags.istighfar_enabled) ? toInt(tags.istighfar_interval, 5, 240) : undefined,
    dhikrInterval: toBool(tags.dhikr_enabled) ? toInt(tags.dhikr_interval, 5, 240) : undefined,
    dhikrStartHour: toInt(tags.dhikr_start_hour, 0, 23) ?? 7,
    dhikrEndHour: toInt(tags.dhikr_end_hour, 0, 23) ?? 23,
    nafahatHours: toBool(tags.nafahat_enabled) ? toInt(tags.nafahat_hours, 1, 24) : undefined,
    updatedAt: Date.now(),
  };

  if (oneSignalActiveSchedules.size >= MAX_ONESIGNAL_SCHEDULES && !oneSignalActiveSchedules.has(key)) {
    const oldestKey = oneSignalActiveSchedules.keys().next().value;
    if (oldestKey) {
      oneSignalActiveSchedules.delete(oldestKey);
      if (mode === 'upstash') {
        await deleteOneSignalScheduleFromUpstash(oldestKey);
      } else if (mode === 'firestore') {
        await deleteOneSignalScheduleFromFirestore(oldestKey);
      }
    }
  }
  oneSignalActiveSchedules.set(key, entry);
  if (mode === 'upstash') {
    const saved = await upsertOneSignalScheduleInUpstash(key, entry as unknown as Record<string, unknown>);
    if (!saved) saveOneSignalSchedules();
    res.json({ ok: true, active: true, persisted: saved, storeMode: saved ? 'upstash' : 'file' });
    return;
  }
  if (mode === 'firestore') {
    const saved = await upsertOneSignalScheduleInFirestore(key, entry as unknown as Record<string, unknown>);
    if (!saved) saveOneSignalSchedules();
    res.json({ ok: true, active: true, persisted: saved, storeMode: saved ? 'firestore' : 'file' });
    return;
  }
  saveOneSignalSchedules();
  res.json({ ok: true, active: true, persisted: true, storeMode: 'file' });
});

// Tag-based OneSignal scheduled dispatcher (Web/PWA only — never duplicates Android AlarmManager alerts).
// Uses timestamp-based 36h pruning so Africa/Cairo midnight never wipes today's dedupe keys.
const oneSignalFiredKeys = new Map<string, number>();
let lastOneSignalTickMinute = '';
let isOneSignalTickRunning = false;

function pruneOneSignalFiredKeys(nowUtcMs: number): void {
  const cutoff = nowUtcMs - 36 * 3600_000;
  for (const [key, ts] of Array.from(oneSignalFiredKeys.entries())) {
    if (ts < cutoff) {
      oneSignalFiredKeys.delete(key);
    }
  }
  while (oneSignalFiredKeys.size > 4000) {
    const oldest = oneSignalFiredKeys.keys().next().value;
    if (!oldest) break;
    oneSignalFiredKeys.delete(oldest);
  }
}

async function checkOneSignalScheduledReminders(options?: { dryRun?: boolean }): Promise<{
  skipped: boolean;
  dispatched: number;
  sent: number;
  failed: number;
  reason?: string;
  dryRun?: boolean;
}> {
  const dryRun = Boolean(options?.dryRun);
  const cfg = getOneSignalConfig();
  if (!cfg.configured) {
    return { skipped: true, dispatched: 0, sent: 0, failed: 0, reason: 'ONESIGNAL_REST_API_KEY unset', dryRun };
  }
  const storeMode = getPushStoreMode();
  const useFirestore = storeMode === 'firestore';
  const useUpstash = storeMode === 'upstash';
  if ((useFirestore || useUpstash) && !dryRun) {
    await syncOneSignalSchedulesFromFirestoreIfStale();
  }
  if (oneSignalActiveSchedules.size === 0) {
    return { skipped: true, dispatched: 0, sent: 0, failed: 0, reason: 'no_active_schedules', dryRun };
  }
  if (isOneSignalTickRunning && !dryRun) {
    return { skipped: true, dispatched: 0, sent: 0, failed: 0, reason: 'overlap', dryRun };
  }

  const nowUtcDate = new Date();
  const nowUtcMs = nowUtcDate.getTime();
  const minuteBucket = nowUtcDate.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
  if (!dryRun && minuteBucket === lastOneSignalTickMinute) {
    return { skipped: true, dispatched: 0, sent: 0, failed: 0, reason: 'same_minute', dryRun };
  }
  if (!dryRun) {
    lastOneSignalTickMinute = minuteBucket;
    isOneSignalTickRunning = true;
  }

  let dispatched = 0;
  let sent = 0;
  let failed = 0;
  const tasks: Promise<void>[] = [];
  const queueTagPush = (
    dedupeKey: string,
    input: Omit<OneSignalSendInput, 'idempotencyKey'>
  ) => {
    if (oneSignalFiredKeys.has(dedupeKey)) return;
    if (dryRun) {
      dispatched += 1;
      return;
    }
    oneSignalFiredKeys.set(dedupeKey, nowUtcMs);
    // Always exclude native Android devices from server-scheduled tag pushes to prevent duplicating AlarmManager.
    const webOnlyFilters: OneSignalFilterEntry[] = [
      ...(input.filters ?? []),
      { field: 'tag', key: 'app_platform', relation: '!=', value: 'android' },
    ];
    tasks.push(
      (async () => {
        if (useUpstash) {
          const claim = await claimOneSignalFiredKeyInUpstash(dedupeKey);
          if (claim === 'already_fired') {
            return;
          }
        } else if (useFirestore) {
          const claim = await claimOneSignalFiredKeyInFirestore(dedupeKey);
          if (claim === 'already_fired') {
            return;
          }
        }
        dispatched += 1;
        const res = await sendOneSignalNotification({
          ...input,
          filters: webOnlyFilters,
          idempotencyKey: `yaqeen-${dedupeKey}`,
        });
        if (res.ok) {
          sent += 1;
        } else {
          failed += 1;
          // Release dedupe key on transient network/5xx/429 failures so next tick retries safely
          const isTransient = !res.status || res.status === 429 || (res.status >= 500 && res.status <= 599);
          if (isTransient) {
            oneSignalFiredKeys.delete(dedupeKey);
            if (useUpstash) {
              await releaseOneSignalFiredKeyInUpstash(dedupeKey);
            } else if (useFirestore) {
              await releaseOneSignalFiredKeyInFirestore(dedupeKey);
            }
          }
        }
      })()
    );
  };

  try {
    pruneOneSignalFiredKeys(nowUtcMs);

    const prayerKeys = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
    const minutesSince = (nowMin: number, target: number) => (nowMin - target + 1440) % 1440;
    const isWithinWindow = (minsNow: number, targetHhmm: string, windowMins = 2) => {
      const [th, tm] = targetHhmm.split(':').map(Number);
      if (!Number.isFinite(th) || !Number.isFinite(tm)) return false;
      const diff = minutesSince(minsNow, th * 60 + tm);
      return diff >= 0 && diff <= windowMins;
    };
    const schedulesByCity = new Map<string, ActiveOneSignalSchedule[]>();
    for (const s of oneSignalActiveSchedules.values()) {
      const list = schedulesByCity.get(s.cityId) ?? [];
      list.push(s);
      schedulesByCity.set(s.cityId, list);
    }

    for (const [cityId, citySchedules] of schedulesByCity.entries()) {
      const city = CITIES.find((c) => c.id === cityId);
      if (!city) continue;
      const local = getCityLocalParts(nowUtcDate, city.timezone, city.timezoneOffset);
      const { year: y, month: m, day: d, hour: hr, minute: mn, dayOfWeek, dateKey, hhmm, offsetHours } = local;
      const minsNow = hr * 60 + mn;
      const cityBaseDate = new Date(y, m - 1, d, 12, 0, 0, 0);
      const times = calculatePrayerTimes(cityBaseDate, city.lat, city.lng, city.method, offsetHours);

      // 1) Exact prayer Adhan & pre-prayer reminders (only for active prayer/lead combos)
      for (const pk of prayerKeys) {
        const pDate = times[pk];
        const pMin = pDate.getHours() * 60 + pDate.getMinutes();

        if (
          minutesSince(minsNow, pMin) >= 0 &&
          minutesSince(minsNow, pMin) <= 2 &&
          citySchedules.some((s) => s.prayersEnabled[pk] && s.prayerLeadMinutes === 0)
        ) {
          queueTagPush(`${dateKey}-${city.id}-adhan-${pk}`, {
            title: `الصلاة الآن · ${PRAYER_LABELS[pk]}`,
            body: `حان الآن موعد أذان ${PRAYER_LABELS[pk]} في ${city.name}`,
            kind: 'adhan',
            androidChannelId: 'adhan_v2',
            ttlSeconds: 900,
            filters: [
              { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'city_id', relation: '=', value: city.id },
              { field: 'tag', key: `prayers_${pk}`, relation: '=', value: 'true' },
              { field: 'tag', key: 'prayer_lead_min', relation: '=', value: '0' },
            ],
            data: { prayer: pk, cityId: city.id, playAdhan: true, isFajr: pk === 'fajr' },
          });
        }

        const tenMinTarget = (pMin - 10 + 1440) % 1440;
        if (
          minutesSince(minsNow, tenMinTarget) >= 0 &&
          minutesSince(minsNow, tenMinTarget) <= 2 &&
          citySchedules.some((s) => s.prayersEnabled[pk] && s.tenMinReminderEnabled && s.prayerLeadMinutes !== 10)
        ) {
          queueTagPush(`${dateKey}-${city.id}-tenmin-${pk}`, {
            title: `اقتربت صلاة ${PRAYER_LABELS[pk]}`,
            body: `متبقي ١٠ دقائق على أذان ${PRAYER_LABELS[pk]} في ${city.name}`,
            kind: 'prayer-reminder',
            androidChannelId: 'prayer_reminder_v2',
            ttlSeconds: 600,
            filters: [
              { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'city_id', relation: '=', value: city.id },
              { field: 'tag', key: `prayers_${pk}`, relation: '=', value: 'true' },
              { field: 'tag', key: 'ten_min_reminder', relation: '=', value: 'true' },
            ],
            data: { prayer: pk, cityId: city.id, leadMinutes: 10 },
          });
        }

        const activeLeads = new Set(
          citySchedules.filter((s) => s.prayersEnabled[pk] && s.prayerLeadMinutes > 0).map((s) => s.prayerLeadMinutes)
        );
        for (const lead of activeLeads) {
          const targetMin = (pMin - lead + 1440) % 1440;
          if (minutesSince(minsNow, targetMin) >= 0 && minutesSince(minsNow, targetMin) <= 2) {
            queueTagPush(`${dateKey}-${city.id}-pre-${lead}-${pk}`, {
              title: `اقتربت صلاة ${PRAYER_LABELS[pk]}`,
              body: `متبقي ${lead} دقائق على أذان ${PRAYER_LABELS[pk]} في ${city.name}`,
              kind: 'prayer-reminder',
              androidChannelId: 'prayer_reminder_v2',
              ttlSeconds: 600,
              filters: [
                { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
                { field: 'tag', key: 'city_id', relation: '=', value: city.id },
                { field: 'tag', key: `prayers_${pk}`, relation: '=', value: 'true' },
                { field: 'tag', key: 'prayer_lead_min', relation: '=', value: String(lead) },
              ],
              data: { prayer: pk, cityId: city.id, leadMinutes: lead },
            });
          }
        }
      }

      // 2) Morning Adhkar (2-min catch-up window)
      const activeMorningTimes = new Set(
        citySchedules
          .map((s) => s.morningAdhkarTime)
          .filter((t): t is string => Boolean(t && isWithinWindow(minsNow, t)))
      );
      for (const targetTime of activeMorningTimes) {
        queueTagPush(`${dateKey}-${city.id}-morning-${targetTime}`, {
          title: 'أذكار الصباح',
          body: 'حصّن يومك الآن بقراءة أذكار الصباح والسكينة.',
          kind: 'dhikr',
          androidChannelId: 'dhikr_v2',
          filters: [
            { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'city_id', relation: '=', value: city.id },
            { field: 'tag', key: 'morning_adhkar_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'morning_adhkar_time', relation: '=', value: targetTime },
          ],
        });
      }

      // 3) Evening Adhkar (only at/after Maghrib, 2-min catch-up window)
      const maghribMin = times.maghrib.getHours() * 60 + times.maghrib.getMinutes();
      const activeEveningTimes = new Set(
        citySchedules
          .map((s) => s.eveningAdhkarTime)
          .filter((t): t is string => Boolean(t && minsNow >= maghribMin && isWithinWindow(minsNow, t)))
      );
      for (const targetTime of activeEveningTimes) {
        queueTagPush(`${dateKey}-${city.id}-evening-${targetTime}`, {
          title: 'أذكار المساء',
          body: 'حان وقت أذكار المساء لحفظك وطمأنينة قلبك.',
          kind: 'dhikr',
          androidChannelId: 'dhikr_v2',
          filters: [
            { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'city_id', relation: '=', value: city.id },
            { field: 'tag', key: 'evening_adhkar_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'evening_adhkar_time', relation: '=', value: targetTime },
          ],
        });
      }

      // 4) Daily Wird, Qiyam, Sadaqah, Friday reminders (2-min catch-up window)
      const activeWirdTimes = new Set(
        citySchedules
          .map((s) => s.wirdTime)
          .filter((t): t is string => Boolean(t && isWithinWindow(minsNow, t)))
      );
      for (const targetTime of activeWirdTimes) {
        queueTagPush(`${dateKey}-${city.id}-wird-${targetTime}`, {
          title: 'تذكير الورد القرآني',
          body: 'لا تنسَ وردك اليومي من كتاب الله ولو بصفحة واحدة.',
          kind: 'nafaha',
          androidChannelId: 'dhikr_v2',
          filters: [
            { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'city_id', relation: '=', value: city.id },
            { field: 'tag', key: 'wird_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'wird_time', relation: '=', value: targetTime },
          ],
        });
      }

      const activeQiyamTimes = new Set(
        citySchedules
          .map((s) => s.qiyamTime)
          .filter((t): t is string => Boolean(t && isWithinWindow(minsNow, t)))
      );
      for (const targetTime of activeQiyamTimes) {
        queueTagPush(`${dateKey}-${city.id}-qiyam-${targetTime}`, {
          title: 'قيام الليل والوتر',
          body: 'ركعتان في جوف الليل ودعوة صادقة قبل الفجر.',
          kind: 'general',
          androidChannelId: 'dhikr_v2',
          filters: [
            { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'city_id', relation: '=', value: city.id },
            { field: 'tag', key: 'qiyam_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'qiyam_time', relation: '=', value: targetTime },
          ],
        });
      }

      const activeSadaqahTimes = new Set(
        citySchedules
          .map((s) => s.sadaqahTime)
          .filter((t): t is string => Boolean(t && isWithinWindow(minsNow, t)))
      );
      for (const targetTime of activeSadaqahTimes) {
        queueTagPush(`${dateKey}-${city.id}-sadaqah-${targetTime}`, {
          title: 'تذكير الصدقة اليومية',
          body: 'تصدّق اليوم ولو بالقليل، فالصدقة تطفئ الخطيئة وتبارك في الرزق.',
          kind: 'general',
          androidChannelId: 'dhikr_v2',
          filters: [
            { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'city_id', relation: '=', value: city.id },
            { field: 'tag', key: 'sadaqah_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'sadaqah_time', relation: '=', value: targetTime },
          ],
        });
      }

      if (dayOfWeek === 5) {
        const activeKahfTimes = new Set(
          citySchedules
            .map((s) => s.fridayKahfTime)
            .filter((t): t is string => Boolean(t && isWithinWindow(minsNow, t)))
        );
        for (const targetTime of activeKahfTimes) {
          queueTagPush(`${dateKey}-${city.id}-friday-kahf-${targetTime}`, {
            title: 'يوم الجمعة المبارك',
            body: 'لا تنسَ قراءة سورة الكهف، نور ما بين الجمعتين.',
            kind: 'nafaha',
            androidChannelId: 'dhikr_v2',
            filters: [
              { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'city_id', relation: '=', value: city.id },
              { field: 'tag', key: 'friday_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'friday_kahf_time', relation: '=', value: targetTime },
            ],
          });
        }
        const activeFridaySalawat = new Set(
          citySchedules
            .map((s) => s.fridaySalawatTime)
            .filter((t): t is string => Boolean(t && isWithinWindow(minsNow, t)))
        );
        for (const targetTime of activeFridaySalawat) {
          queueTagPush(`${dateKey}-${city.id}-friday-salawat-${targetTime}`, {
            title: 'الصلاة على النبي ﷺ',
            body: 'أكثروا من الصلاة على النبي ﷺ في يوم الجمعة وليلتها.',
            kind: 'salawat',
            androidChannelId: 'salawat_v2',
            filters: [
              { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'city_id', relation: '=', value: city.id },
              { field: 'tag', key: 'friday_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'friday_salawat_time', relation: '=', value: targetTime },
            ],
          });
        }
      }

      // 5) Periodic Salawat / Istighfar / Dhikr (honoring active intervals & hours)
      const activeSalawatIntervals = new Set(
        citySchedules
          .filter(
            (s) =>
              s.salawatInterval &&
              hr >= (s.salawatStartHour ?? 7) &&
              hr <= (s.salawatEndHour ?? 23) &&
              minsNow % s.salawatInterval === 0
          )
          .map((s) => s.salawatInterval as number)
      );
      for (const interval of activeSalawatIntervals) {
        const salPhrase = SALAWAT_PHRASES[Math.floor(minsNow / interval) % SALAWAT_PHRASES.length];
        queueTagPush(`${dateKey}-${city.id}-salawat-${interval}-${hhmm}`, {
          title: 'صلِّ على محمد ﷺ',
          body: salPhrase,
          kind: 'salawat',
          androidChannelId: 'salawat_v2',
          filters: [
            { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'city_id', relation: '=', value: city.id },
            { field: 'tag', key: 'salawat_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'salawat_interval', relation: '=', value: String(interval) },
          ],
        });
      }

      if (hr >= 7 && hr <= 23) {
        const activeIstIntervals = new Set(
          citySchedules
            .filter((s) => s.istighfarInterval && minsNow % s.istighfarInterval === 0)
            .map((s) => s.istighfarInterval as number)
        );
        for (const interval of activeIstIntervals) {
          const istPhrase = ISTIGHFAR_PHRASES[Math.floor(minsNow / interval) % ISTIGHFAR_PHRASES.length];
          queueTagPush(`${dateKey}-${city.id}-istighfar-${interval}-${hhmm}`, {
            title: 'ذكر واستغفار وتسبيح',
            body: istPhrase,
            kind: 'istighfar',
            androidChannelId: 'istighfar_v2',
            filters: [
              { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'city_id', relation: '=', value: city.id },
              { field: 'tag', key: 'istighfar_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'istighfar_interval', relation: '=', value: String(interval) },
            ],
          });
        }
      }

      const activeDhikrIntervals = new Set(
        citySchedules
          .filter(
            (s) =>
              s.dhikrInterval &&
              hr >= (s.dhikrStartHour ?? 7) &&
              hr <= (s.dhikrEndHour ?? 23) &&
              minsNow % s.dhikrInterval === 0
          )
          .map((s) => s.dhikrInterval as number)
      );
      for (const interval of activeDhikrIntervals) {
        queueTagPush(`${dateKey}-${city.id}-dhikr-${interval}-${hhmm}`, {
          title: 'اذكر الله',
          body: 'سبحان الله وبحمده، سبحان الله العظيم.',
          kind: 'dhikr',
          androidChannelId: 'dhikr_v2',
          filters: [
            { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'city_id', relation: '=', value: city.id },
            { field: 'tag', key: 'dhikr_enabled', relation: '=', value: 'true' },
            { field: 'tag', key: 'dhikr_interval', relation: '=', value: String(interval) },
          ],
        });
      }

      // 6) Periodic Quranic Nafahat (every N hours at minute 0)
      if (mn === 0) {
        const activeNafahatHours = new Set(
          citySchedules
            .filter((s) => s.nafahatHours && hr % s.nafahatHours === 0)
            .map((s) => s.nafahatHours as number)
        );
        for (const hours of activeNafahatHours) {
          const v = QURANIC_NAFAHAT[Math.floor((y * 365 + m * 31 + d + hr) / hours) % QURANIC_NAFAHAT.length];
          queueTagPush(`${dateKey}-${city.id}-nafaha-${hours}-${hr}`, {
            title: `نفحات قرآنية · ${v.source}`,
            body: `﴿ ${v.text} ﴾ — ${v.reflection}`,
            kind: 'nafaha',
            androidChannelId: 'dhikr_v2',
            filters: [
              { field: 'tag', key: 'master_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'city_id', relation: '=', value: city.id },
              { field: 'tag', key: 'nafahat_enabled', relation: '=', value: 'true' },
              { field: 'tag', key: 'nafahat_hours', relation: '=', value: String(hours) },
            ],
            data: { surah: v.surah, ayah: v.ayah },
          });
        }
      }
    }

    if (!dryRun && tasks.length > 0) {
      await Promise.allSettled(tasks);
      console.log(
        `[onesignal] tick summary: dispatched=${dispatched} sent=${sent} failed=${failed}`
      );
    } else if (dryRun) {
      console.log(`[onesignal] dryRun summary: wouldDispatch=${dispatched}`);
    }
    return { skipped: false, dispatched, sent, failed, dryRun };
  } finally {
    if (!dryRun) isOneSignalTickRunning = false;
  }
}

app.post('/api/onesignal/tick', async (req, res) => {
  if (!authorizeTickSecret(req, res, 'غير مصرح بتشغيل جدولة OneSignal.')) return;
  const dryRun = isDryRunRequest(req);
  const result = await checkOneSignalScheduledReminders({ dryRun });
  res.json({ ok: true, ...result, dryRun });
});

// Rate-limited private contact form (stores messages privately on server; never exposes owner email/phone)
const CONTACT_RATE_WINDOW_MS = 10 * 60_000;
const CONTACT_RATE_MAX = 5;
const contactRateMap = new Map<string, number[]>();
const ALLOWED_CONTACT_TOPICS = new Set(['suggestion', 'bug', 'content', 'dua', 'other']);

async function sendTelegramContactNotification(entry: {
  topic: string;
  name: string;
  message: string;
  createdAt: string;
}): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return;

  const text = [
    'رسالة جديدة من موقع يقين / Yaqeen',
    `الموضوع: ${entry.topic}`,
    `الاسم: ${entry.name}`,
    `التاريخ: ${entry.createdAt}`,
    '',
    entry.message,
  ].join('\n');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
      signal: controller.signal,
    });
  } catch {
    // Do not fail contact submissions if Telegram is unreachable
  } finally {
    clearTimeout(timer);
  }
}

app.post('/api/contact', async (req, res) => {
  const ipRaw = (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const prevHits = (contactRateMap.get(ipRaw) ?? []).filter((t) => now - t < CONTACT_RATE_WINDOW_MS);
  if (prevHits.length >= CONTACT_RATE_MAX) {
    res.status(429).json({ error: 'تم إرسال عدة رسائل مؤخراً. يرجى الانتظار قليلاً ثم المحاولة مجدداً.' });
    return;
  }

  const body = req.body as { name?: unknown; topic?: unknown; message?: unknown } | undefined;
  const name = typeof body?.name === 'string' ? body.name.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 80) : '';
  const topicCandidate = typeof body?.topic === 'string' ? body.topic.trim() : 'suggestion';
  const topic = ALLOWED_CONTACT_TOPICS.has(topicCandidate) ? topicCandidate : 'other';
  const message = typeof body?.message === 'string' ? body.message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 2000) : '';

  if (message.length < 5) {
    res.status(400).json({ error: 'يرجى كتابة نص الرسالة (5 أحرف على الأقل).' });
    return;
  }

  try {
    ensureDataDir();
    if (!CONTACT_MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
      res.status(500).json({ error: 'تعذّر حفظ الرسالة الآن.' });
      return;
    }
    let list: Array<{ id: string; name: string; topic: string; message: string; createdAt: string }> = [];
    if (fs.existsSync(CONTACT_MESSAGES_FILE)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(CONTACT_MESSAGES_FILE, 'utf-8'));
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
    }
    if (list.length >= 1000) {
      list = list.slice(-999);
    }
    const entry = {
      id: crypto.randomUUID(),
      name: name || 'زائر',
      topic,
      message,
      createdAt: new Date(now).toISOString(),
    };
    if (isFirestoreStoreEnabled()) {
      const savedFs = await saveContactMessageToFirestore(entry);
      if (!savedFs) {
        res.status(500).json({ error: 'تعذّر حفظ الرسالة حالياً، حاول مرة أخرى لاحقاً.' });
        return;
      }
    } else {
      list.push(entry);
      const saved = writeFileAtomicSync(CONTACT_MESSAGES_FILE, JSON.stringify(list, null, 2));
      if (!saved) {
        res.status(500).json({ error: 'تعذّر حفظ الرسالة حالياً، حاول مرة أخرى لاحقاً.' });
        return;
      }
    }
    prevHits.push(now);
    contactRateMap.set(ipRaw, prevHits);
    await sendTelegramContactNotification(entry);
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: 'تعذّر حفظ الرسالة حالياً، حاول مرة أخرى لاحقاً.' });
  }
});

const PUSH_TEST_RATE_WINDOW_MS = 60_000;
const PUSH_TEST_MAX_PER_IP = 6;
const PUSH_TEST_MAX_PER_SUB = 4;
const pushTestIpHits = new Map<string, number[]>();
const pushTestSubHits = new Map<string, number[]>();

function isPushTestRateLimited(map: Map<string, number[]>, key: string, maxHits: number, now: number): boolean {
  if (map.size > 500) {
    for (const [k, hits] of Array.from(map.entries())) {
      const fresh = hits.filter((t) => now - t < PUSH_TEST_RATE_WINDOW_MS);
      if (fresh.length === 0) map.delete(k);
      else map.set(k, fresh);
    }
  }
  const prev = (map.get(key) ?? []).filter((t) => now - t < PUSH_TEST_RATE_WINDOW_MS);
  if (prev.length >= maxHits) {
    map.set(key, prev);
    return true;
  }
  prev.push(now);
  map.set(key, prev);
  return false;
}

function sanitizePushErrorDetail(raw?: string): string | undefined {
  if (!raw) return undefined;
  return raw
    .replace(/https?:\/\/\S+/gi, '[redacted-url]')
    .replace(/bearer\s+\S+/gi, 'Bearer [redacted]')
    .slice(0, 140);
}

app.post('/api/push/test', async (req, res) => {
  if (!vapidReady || !vapidPublicKey) {
    res.status(503).json({ error: 'خدمة إشعارات الخلفية غير مفعّلة حالياً على الخادم.' });
    return;
  }
  const now = Date.now();
  const forwarded = typeof req.headers['x-forwarded-for'] === 'string'
    ? req.headers['x-forwarded-for'].split(',')[0].trim()
    : '';
  const clientIp = forwarded || req.ip || req.socket.remoteAddress || 'unknown';
  if (isPushTestRateLimited(pushTestIpHits, clientIp, PUSH_TEST_MAX_PER_IP, now)) {
    res.status(429).json({
      ok: false,
      error: 'تم تجاوز حد طلبات اختبار الإشعارات مؤقتاً — انتظر دقيقة ثم حاول مجدداً.',
      statusCode: 429,
    });
    return;
  }
  const body = req.body as {
    subscription?: unknown;
    kind?: unknown;
    voiceId?: unknown;
    soundEnabled?: unknown;
  } | undefined;
  const sub = validatePushSubscription(body?.subscription);
  if (!sub) {
    res.status(400).json({ error: 'بيانات الاشتراك غير صالحة لتجربة الإشعار.' });
    return;
  }
  const key = hashEndpoint(sub.endpoint);
  if (isPushTestRateLimited(pushTestSubHits, key, PUSH_TEST_MAX_PER_SUB, now)) {
    res.status(429).json({
      ok: false,
      error: 'تم إرسال عدة اختبارات لهذا الاشتراك خلال الدقيقة الأخيرة — انتظر قليلاً.',
      statusCode: 429,
    });
    return;
  }
  const kind = typeof body?.kind === 'string' ? body.kind : 'general';
  const voiceCandidate = String(body?.voiceId ?? 'makkah');
  const voiceId = VALID_VOICES.has(voiceCandidate) ? voiceCandidate : 'makkah';
  const silent = body?.soundEnabled === false;

  let payload: Record<string, unknown>;
  if (kind === 'salawat') {
    const phrase = SALAWAT_PHRASES[Math.floor(Math.random() * SALAWAT_PHRASES.length)];
    payload = {
      title: 'صلِّ على محمد ﷺ',
      body: phrase,
      tag: `yaqeen-salawat-${Date.now()}`,
      silent,
      kind: 'salawat',
      url: '/',
    };
  } else if (kind === 'istighfar') {
    const phrase = ISTIGHFAR_PHRASES[Math.floor(Math.random() * ISTIGHFAR_PHRASES.length)];
    payload = {
      title: 'ذكر واستغفار وتسبيح',
      body: phrase,
      tag: `yaqeen-istighfar-${Date.now()}`,
      silent,
      kind: 'istighfar',
      url: '/',
    };
  } else if (kind === 'nafaha') {
    const v = QURANIC_NAFAHAT[Math.floor(Math.random() * QURANIC_NAFAHAT.length)];
    payload = {
      title: `نفحات قرآنية · ${v.source}`,
      body: `﴿ ${v.text} ﴾ — ${v.reflection}`,
      tag: `yaqeen-nafaha-${Date.now()}`,
      silent,
      kind: 'nafaha',
      url: '/',
    };
  } else if (kind === 'adhan') {
    const isFajr = voiceId === 'fajr-alafasy';
    const testNid = `adhan-test-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
    payload = {
      nid: testNid,
      title: isFajr ? 'حان الآن موعد أذان الفجر' : 'حان الآن موعد الأذان',
      body: 'اضغط لفتح فيديو الأذان والدعاء بالمؤذن الذي اخترته',
      tag: `yaqeen-adhan-test-${testNid}`,
      type: 'speech',
      silentSpeech: true,
      playAdhan: true,
      requireInteraction: true,
      label: isFajr ? 'أذان الفجر المبارك' : 'تجربة فيديو الأذان والدعاء',
      isFajr,
      voiceId,
      silent: true,
      priority: 'high',
      kind: 'adhan',
      image: '/pwa-512x512.png?v=2',
      url: `/?playAdhan=${isFajr ? 'fajr' : 'dhuhr'}&voice=${voiceId}&isFajr=${isFajr ? '1' : '0'}&nid=${encodeURIComponent(testNid)}&speak=1`,
    };
  } else {
    payload = {
      title: 'تنبيه من يقين',
      body: 'إشعارات شريط الموبايل والخلفية تعمل الآن بنجاح مع الصوت والاهتزاز.',
      tag: `yaqeen-test-${Date.now()}`,
      silent,
      kind: 'general',
      url: '/',
    };
  }

  const sendResult = await sendWebPushPayloadDetailed(key, sub, payload);
  if (!sendResult.ok) {
    const statusCode = typeof sendResult.statusCode === 'number' ? sendResult.statusCode : null;
    const errorMsg =
      statusCode === 404 || statusCode === 410
        ? 'انتهت صلاحية اشتراك الإشعارات في المتصفح — أعد تفعيل الإشعارات لإنشاء اشتراك جديد.'
        : statusCode === 401 || statusCode === 403
        ? 'فشل توقيع VAPID مع خدمة إشعارات المتصفح — قد تكون المفاتيح غير متطابقة مع الاشتراك.'
        : statusCode === 429
        ? 'خدمة إشعارات المتصفح حدّت الطلبات مؤقتاً — حاول بعد قليل.'
        : 'تعذّر إرسال إشعار الخلفية الآن — أعد تفعيل إذن الإشعارات.';
    res.status(502).json({
      ok: false,
      error: errorMsg,
      statusCode,
      removedExpired: sendResult.removedExpired,
      retried: sendResult.retried,
      detail: sanitizePushErrorDetail(sendResult.error),
    });
    return;
  }
  res.json({ ok: true, retried: sendResult.retried });
});

// Allowlisted HTTPS audio proxy: resolves cross-origin redirects & adds CORS + Range headers
// so Quran recitations, Adhan MP3s, and offline caching always work reliably.
app.get('/api/audio-proxy', async (req, res) => {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
  if (!rawUrl || rawUrl.length > 600) {
    res.status(400).json({ error: 'Invalid audio URL' });
    return;
  }

  let currentUrl = isAllowedAudioHost(rawUrl);
  if (!currentUrl) {
    res.status(403).json({ error: 'Audio host not allowed' });
    return;
  }

  try {
    const upstreamHeaders: Record<string, string> = {
      'User-Agent': 'Mozilla/5.0 (compatible; YaqeenAudio/1.0)',
      Accept: 'audio/mpeg, audio/*;q=0.9, */*;q=0.5',
    };
    const range = req.headers.range;
    if (typeof range === 'string' && /^bytes=\d*-\d*$/.test(range)) {
      upstreamHeaders.Range = range;
    }

    let upstream: Response | null = null;
    for (let hop = 0; hop < 5; hop++) {
      const resp = await fetch(currentUrl.toString(), {
        method: 'GET',
        headers: upstreamHeaders,
        redirect: 'manual',
      });
      if (resp.status >= 300 && resp.status < 400) {
        const loc = resp.headers.get('location');
        void resp.body?.cancel().catch(() => {});
        if (!loc) {
          res.status(502).json({ error: 'Bad redirect from audio host' });
          return;
        }
        const resolved = new URL(loc, currentUrl);
        const safeNext = isAllowedAudioHost(resolved.toString());
        if (!safeNext) {
          res.status(403).json({ error: 'Redirect host not allowed' });
          return;
        }
        currentUrl = safeNext;
        continue;
      }
      upstream = resp;
      break;
    }

    if (!upstream || (!upstream.ok && upstream.status !== 206)) {
      res.status(upstream?.status === 404 ? 404 : 502).json({ error: 'Upstream audio unavailable' });
      return;
    }

    res.status(upstream.status);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Range, Accept-Ranges');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=604800');
    const contentLength = upstream.headers.get('content-length');
    if (contentLength) res.setHeader('Content-Length', contentLength);
    const contentRange = upstream.headers.get('content-range');
    if (contentRange) res.setHeader('Content-Range', contentRange);
    res.flushHeaders?.();

    if (!upstream.body) {
      res.end();
      return;
    }
    const nodeStream = Readable.fromWeb(upstream.body as unknown as import('stream/web').ReadableStream);
    nodeStream.on('error', () => {
      if (!res.headersSent) res.status(502).end();
      else res.destroy();
    });
    req.on('close', () => {
      nodeStream.destroy();
    });
    nodeStream.pipe(res);
  } catch {
    if (!res.headersSent) {
      res.status(502).json({ error: 'Failed to stream audio' });
    }
  }
});

app.post('/api/ask-yaqeen', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error:
        'مفتاح خدمة «اسأل يقين» غير مفعّل حالياً. يرجى ضبط GEMINI_API_KEY من Settings > Secrets ثم إعادة المحاولة.',
    });
    return;
  }

  const body = req.body as { messages?: unknown; question?: unknown } | undefined;
  const turns: ChatTurn[] = [];

  if (Array.isArray(body?.messages)) {
    for (const item of body.messages.slice(-30)) {
      if (
        item &&
        typeof item === 'object' &&
        ('role' in item) &&
        ('text' in item) &&
        (item.role === 'user' || item.role === 'model') &&
        typeof item.text === 'string'
      ) {
        const trimmed = item.text.trim().slice(0, 2000);
        if (trimmed) {
          turns.push({ role: item.role, text: trimmed });
        }
      }
    }
  } else if (typeof body?.question === 'string' && body.question.trim()) {
    turns.push({ role: 'user', text: body.question.trim().slice(0, 2000) });
  }

  if (turns.length === 0 || turns[turns.length - 1].role !== 'user') {
    res.status(400).json({ error: 'يرجى كتابة سؤالك أولاً.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const inputPayload =
      turns.length === 1
        ? turns[0].text
        : turns
            .map((t) => (t.role === 'user' ? `السائل: ${t.text}` : `يقين: ${t.text}`))
            .join('\n\n') + '\n\nأجب عن آخر سؤال للسائل بوضوح وإيجاز.';

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: SYSTEM_INSTRUCTION,
      input: inputPayload,
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      res.status(502).json({
        error: 'لم يصل رد واضح من الخدمة الآن، حاول إعادة صياغة سؤالك.',
      });
      return;
    }

    res.json({ answer });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    const statusMatch = msg.match(/\b(400|401|403|429|500|503)\b/);
    const statusCode = statusMatch ? Number(statusMatch[1]) : 500;

    if (statusCode === 401 || statusCode === 403 || /api[_ ]?key/i.test(msg)) {
      res.status(403).json({
        error:
          'تعذّر التحقق من مفتاح خدمة «اسأل يقين». تأكد من صلاحية GEMINI_API_KEY في Settings > Secrets.',
      });
      return;
    }

    if (statusCode === 429 || /quota|rate/i.test(msg)) {
      res.status(429).json({
        error: 'تم تجاوز الحد المسموح للطلبات مؤقتاً. انتظر دقيقة ثم حاول مجدداً.',
      });
      return;
    }

    console.error('[ask-yaqeen] error:', msg);
    res.status(502).json({
      error: 'حدث خطأ مؤقت أثناء جلب الإجابة. يرجى المحاولة مرة أخرى بعد قليل.',
    });
  }
});

async function startServer() {
  // Explicitly serve /sitemap.xml as XML before Vite middleware or SPA fallback
  app.get('/sitemap.xml', (_req, res) => {
    const candidates = isProd
      ? [path.resolve(__dirname, 'dist', 'sitemap.xml'), path.resolve(__dirname, 'public', 'sitemap.xml')]
      : [path.resolve(__dirname, 'public', 'sitemap.xml'), path.resolve(__dirname, 'dist', 'sitemap.xml')];
    const target = candidates.find((p) => fs.existsSync(p));
    if (!target) {
      res.status(404).type('text/plain; charset=utf-8').send('sitemap.xml not found');
      return;
    }
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    res.sendFile(target);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });
    // Prevent Vite 8's /@vite/client from opening a failing HMR WebSocket when HMR is disabled
    app.get('/@vite/client', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function injectQuery(url) { return url; }
export function createHotContext() {
  const noop = () => {};
  return { data: {}, accept: noop, acceptExports: noop, dispose: noop, prune: noop, invalidate: noop, on: noop, off: noop, send: noop };
}
export class ErrorOverlay extends HTMLElement {}
`.trimStart());
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(
        express.static(distDir, {
          setHeaders(res, filePath) {
            const name = path.basename(filePath).toLowerCase();
            if (
              name.endsWith('.html') ||
              name === 'manifest.webmanifest' ||
              name === 'manifest.json' ||
              name === 'sw.js' ||
              name === 'sw-notifications.js' ||
              name === 'onesignalsdkworker.js' ||
              name === 'registersw.js'
            ) {
              res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            } else if (
              name === 'icon.svg' ||
              name === 'favicon.ico' ||
              name === 'apple-touch-icon.png' ||
              name.startsWith('pwa-')
            ) {
              res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
            } else if (
              filePath.includes(`${path.sep}assets${path.sep}`) &&
              /-[A-Za-z0-9_-]{8,}\./.test(name)
            ) {
              res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            } else if (/\.(png|jpe?g|webp|svg|ico)$/i.test(name)) {
              res.setHeader('Cache-Control', 'public, max-age=3600, must-revalidate');
            }
          },
        })
      );
      app.get(/.*/, (_req, res) => {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  await loadPushSubscribers();
  await loadOneSignalSchedulesAll();
  void checkServerPushReminders();
  void checkOneSignalScheduledReminders();
  setInterval(() => {
    void checkServerPushReminders();
    void checkOneSignalScheduledReminders();
  }, 15_000);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Yaqeen server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
