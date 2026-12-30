import crypto from 'crypto';
import type * as webpush from 'web-push';

const PUSH_SUBS_HASH_KEY = 'yaqeen:push_subs';
const ONESIGNAL_SCHEDULES_HASH_KEY = 'yaqeen:onesignal_schedules';
const PUSH_FIRED_PREFIX = 'yaqeen:push_fired:';
const PUSH_PERIODIC_PREFIX = 'yaqeen:push_periodic:';
const ONESIGNAL_FIRED_PREFIX = 'yaqeen:onesignal_fired:';
const DEFAULT_DEDUPE_TTL_SEC = 36 * 3600; // 36 hours (safe across Africa/Cairo midnight & DST)
const REQUEST_TIMEOUT_MS = 8000;

function stripOptionalQuotes(raw: string): string {
  const trimmed = raw.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function isUpstashStoreEnabled(): boolean {
  const raw = process.env.PUSH_SUBS_STORE ? stripOptionalQuotes(process.env.PUSH_SUBS_STORE) : '';
  return raw.toLowerCase() === 'upstash';
}

export interface UpstashConfig {
  configured: boolean;
  url: string;
  token: string;
  error?: string;
}

export function getUpstashConfig(): UpstashConfig {
  const rawUrl = process.env.UPSTASH_REDIS_REST_URL
    ? stripOptionalQuotes(process.env.UPSTASH_REDIS_REST_URL)
    : '';
  const rawToken = process.env.UPSTASH_REDIS_REST_TOKEN
    ? stripOptionalQuotes(process.env.UPSTASH_REDIS_REST_TOKEN)
    : '';

  if (!rawUrl || !rawToken) {
    return {
      configured: false,
      url: '',
      token: '',
      error: 'UPSTASH_REDIS_REST_URL أو UPSTASH_REDIS_REST_TOKEN غير مضبوط.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return {
      configured: false,
      url: '',
      token: '',
      error: 'صيغة UPSTASH_REDIS_REST_URL غير صالحة.',
    };
  }

  const allowLocalTest = process.env.UPSTASH_ALLOW_LOCALHOST_TEST === '1';
  const isLocalhost =
    parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost' || parsed.hostname === '::1';
  if (parsed.protocol !== 'https:' && !(allowLocalTest && parsed.protocol === 'http:' && isLocalhost)) {
    return {
      configured: false,
      url: '',
      token: '',
      error: 'يجب أن يستخدم UPSTASH_REDIS_REST_URL بروتوكول HTTPS.',
    };
  }

  return {
    configured: true,
    url: parsed.origin + parsed.pathname.replace(/\/+$/, ''),
    token: rawToken,
  };
}

export function getUpstashConfigSummary(): { configured: boolean; error?: string } {
  const cfg = getUpstashConfig();
  return cfg.configured ? { configured: true } : { configured: false, error: cfg.error };
}

type UpstashResult<T = unknown> =
  | { ok: true; result: T }
  | { ok: false; error: string };

async function runUpstashCommand<T = unknown>(
  args: Array<string | number>,
  timeoutMs = REQUEST_TIMEOUT_MS
): Promise<UpstashResult<T>> {
  const cfg = getUpstashConfig();
  if (!cfg.configured) {
    return { ok: false, error: cfg.error || 'Upstash not configured' };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(cfg.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(args),
      signal: controller.signal,
    });
    const text = await res.text();
    let parsed: { result?: T; error?: string } | null = null;
    try {
      parsed = JSON.parse(text) as { result?: T; error?: string };
    } catch {
      parsed = null;
    }
    if (!res.ok) {
      const errMsg = parsed?.error ? String(parsed.error).slice(0, 160) : `HTTP ${res.status}`;
      return { ok: false, error: errMsg };
    }
    if (parsed && typeof parsed.error === 'string' && parsed.error) {
      return { ok: false, error: parsed.error.slice(0, 160) };
    }
    return { ok: true, result: (parsed?.result ?? null) as T };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, error: msg.slice(0, 160) };
  } finally {
    clearTimeout(timer);
  }
}

export async function checkUpstashConnection(): Promise<{
  ok: boolean;
  latencyMs: number;
  error?: string;
}> {
  const started = Date.now();
  const res = await runUpstashCommand<string>(['PING']);
  const latencyMs = Date.now() - started;
  if (!res.ok) {
    return { ok: false, latencyMs, error: res.error };
  }
  const pongOk = String(res.result ?? '').toUpperCase() === 'PONG';
  return pongOk
    ? { ok: true, latencyMs }
    : { ok: false, latencyMs, error: 'استجابة PING غير متوقعة من Upstash.' };
}

export interface UpstashPushSubRecord {
  key: string;
  subscription: webpush.PushSubscription;
  prefs: Record<string, unknown>;
  lastSalawatMs: number;
  lastIstighfarMs: number;
  lastNafahaMs: number;
  firedKeys: string[];
  updatedAt?: number;
}

export async function loadPushSubsFromUpstash(maxItems: number): Promise<{
  ok: boolean;
  items: UpstashPushSubRecord[];
  error?: string;
}> {
  const res = await runUpstashCommand<string[] | null>(['HGETALL', PUSH_SUBS_HASH_KEY]);
  if (!res.ok) {
    console.warn(`[upstash] HGETALL push_subs failed: ${res.error}`);
    return { ok: false, items: [], error: res.error };
  }
  const rawList = Array.isArray(res.result) ? res.result : [];
  const items: UpstashPushSubRecord[] = [];
  for (let i = 0; i + 1 < rawList.length; i += 2) {
    const key = rawList[i];
    const value = rawList[i + 1];
    if (typeof key !== 'string' || typeof value !== 'string') continue;
    try {
      const parsed = JSON.parse(value) as Partial<UpstashPushSubRecord>;
      if (!parsed || typeof parsed !== 'object' || !parsed.subscription) continue;
      items.push({
        key,
        subscription: parsed.subscription,
        prefs: parsed.prefs && typeof parsed.prefs === 'object' ? parsed.prefs : {},
        lastSalawatMs: Number(parsed.lastSalawatMs) || 0,
        lastIstighfarMs: Number(parsed.lastIstighfarMs) || 0,
        lastNafahaMs: Number(parsed.lastNafahaMs) || 0,
        firedKeys: Array.isArray(parsed.firedKeys)
          ? parsed.firedKeys.filter((k): k is string => typeof k === 'string')
          : [],
        updatedAt: Number(parsed.updatedAt) || undefined,
      });
    } catch {
      // skip corrupt record
    }
  }
  if (items.length > maxItems) {
    items.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
    items.length = maxItems;
  }
  return { ok: true, items };
}

export async function upsertPushSubToUpstash(record: UpstashPushSubRecord): Promise<boolean> {
  const payload: UpstashPushSubRecord = {
    ...record,
    updatedAt: Date.now(),
  };
  const res = await runUpstashCommand<number>([
    'HSET',
    PUSH_SUBS_HASH_KEY,
    record.key,
    JSON.stringify(payload),
  ]);
  if (!res.ok) {
    console.warn(`[upstash] HSET push_subs failed: ${res.error}`);
    return false;
  }
  return true;
}

export async function deletePushSubFromUpstash(key: string): Promise<boolean> {
  const res = await runUpstashCommand<number>(['HDEL', PUSH_SUBS_HASH_KEY, key]);
  if (!res.ok) {
    console.warn(`[upstash] HDEL push_subs failed: ${res.error}`);
    return false;
  }
  return true;
}

export async function getPushSubStatusInUpstash(key: string): Promise<{
  ok: boolean;
  exists: boolean;
  updatedAt?: string;
  error?: string;
}> {
  const res = await runUpstashCommand<string | null>(['HGET', PUSH_SUBS_HASH_KEY, key]);
  if (!res.ok) {
    return { ok: false, exists: false, error: res.error };
  }
  if (typeof res.result !== 'string' || !res.result) {
    return { ok: true, exists: false };
  }
  try {
    const parsed = JSON.parse(res.result) as { updatedAt?: number };
    const updatedAt =
      typeof parsed.updatedAt === 'number' && parsed.updatedAt > 0
        ? new Date(parsed.updatedAt).toISOString()
        : undefined;
    return { ok: true, exists: true, updatedAt };
  } catch {
    return { ok: true, exists: true };
  }
}

export type UpstashClaimStatus = 'claimed' | 'already_fired' | 'error';

/**
 * Atomic cross-instance deduplication using Redis `SET key 1 EX ttl NX`.
 * Guarantees only one caller across concurrent ticks or restarts wins the claim.
 */
async function claimAtomicKey(fullKey: string, ttlSec = DEFAULT_DEDUPE_TTL_SEC): Promise<UpstashClaimStatus> {
  const safeTtl = Math.max(60, Math.floor(ttlSec));
  const res = await runUpstashCommand<string | null>(['SET', fullKey, '1', 'EX', safeTtl, 'NX']);
  if (!res.ok) {
    console.warn(`[upstash] SET NX EX failed for key prefix: ${res.error}`);
    return 'error';
  }
  return res.result === 'OK' ? 'claimed' : 'already_fired';
}

export async function claimPushFiredKeyInUpstash(
  subKey: string,
  dedupeKey: string,
  ttlSec = DEFAULT_DEDUPE_TTL_SEC
): Promise<UpstashClaimStatus> {
  const fullKey = `${PUSH_FIRED_PREFIX}${subKey}:${dedupeKey}`;
  return claimAtomicKey(fullKey, ttlSec);
}

export async function releasePushFiredKeyInUpstash(
  subKey: string,
  dedupeKey: string
): Promise<boolean> {
  const fullKey = `${PUSH_FIRED_PREFIX}${subKey}:${dedupeKey}`;
  const res = await runUpstashCommand<number>(['DEL', fullKey]);
  return res.ok;
}

/**
 * Atomic periodic reminder slot claim using `SET ... EX ttl NX` on a bucketed slot key.
 * Prevents duplicate salawat/istighfar/nafahat alerts when multiple ticks overlap.
 */
export async function claimPushPeriodicSlotInUpstash(
  subKey: string,
  field: 'lastSalawatMs' | 'lastIstighfarMs' | 'lastNafahaMs',
  intervalMs: number,
  nowUtcMs: number
): Promise<UpstashClaimStatus> {
  const safeIntervalMs = Math.max(60_000, Math.floor(intervalMs));
  const slotBucket = Math.floor(nowUtcMs / safeIntervalMs);
  const ttlSec = Math.ceil(safeIntervalMs / 1000) + 3600;
  const fullKey = `${PUSH_PERIODIC_PREFIX}${subKey}:${field}:${slotBucket}`;
  return claimAtomicKey(fullKey, ttlSec);
}

export interface UpstashOneSignalScheduleRecord {
  key: string;
  schedule: Record<string, unknown>;
}

export async function loadOneSignalSchedulesFromUpstash(maxItems: number): Promise<{
  ok: boolean;
  items: UpstashOneSignalScheduleRecord[];
  error?: string;
}> {
  const res = await runUpstashCommand<string[] | null>(['HGETALL', ONESIGNAL_SCHEDULES_HASH_KEY]);
  if (!res.ok) {
    console.warn(`[upstash] HGETALL onesignal_schedules failed: ${res.error}`);
    return { ok: false, items: [], error: res.error };
  }
  const rawList = Array.isArray(res.result) ? res.result : [];
  const items: UpstashOneSignalScheduleRecord[] = [];
  for (let i = 0; i + 1 < rawList.length; i += 2) {
    const key = rawList[i];
    const value = rawList[i + 1];
    if (typeof key !== 'string' || typeof value !== 'string') continue;
    try {
      const parsed = JSON.parse(value) as Record<string, unknown>;
      if (!parsed || typeof parsed !== 'object') continue;
      items.push({ key, schedule: parsed });
    } catch {
      // skip corrupt record
    }
  }
  if (items.length > maxItems) {
    items.sort((a, b) => (Number(b.schedule.updatedAt) || 0) - (Number(a.schedule.updatedAt) || 0));
    items.length = maxItems;
  }
  return { ok: true, items };
}

export async function upsertOneSignalScheduleInUpstash(
  key: string,
  schedule: Record<string, unknown>
): Promise<boolean> {
  const res = await runUpstashCommand<number>([
    'HSET',
    ONESIGNAL_SCHEDULES_HASH_KEY,
    key,
    JSON.stringify(schedule),
  ]);
  if (!res.ok) {
    console.warn(`[upstash] HSET onesignal_schedules failed: ${res.error}`);
    return false;
  }
  return true;
}

export async function deleteOneSignalScheduleFromUpstash(key: string): Promise<boolean> {
  const res = await runUpstashCommand<number>(['HDEL', ONESIGNAL_SCHEDULES_HASH_KEY, key]);
  if (!res.ok) {
    console.warn(`[upstash] HDEL onesignal_schedules failed: ${res.error}`);
    return false;
  }
  return true;
}

export async function claimOneSignalFiredKeyInUpstash(
  dedupeKey: string,
  ttlSec = DEFAULT_DEDUPE_TTL_SEC
): Promise<UpstashClaimStatus> {
  return claimAtomicKey(`${ONESIGNAL_FIRED_PREFIX}${dedupeKey}`, ttlSec);
}

export async function releaseOneSignalFiredKeyInUpstash(dedupeKey: string): Promise<boolean> {
  const res = await runUpstashCommand<number>(['DEL', `${ONESIGNAL_FIRED_PREFIX}${dedupeKey}`]);
  return res.ok;
}

export interface UpstashSelfTestReport {
  ok: boolean;
  ping: { ok: boolean; latencyMs: number; error?: string };
  saveReadDelete: {
    saved: boolean;
    readMatches: boolean;
    deleted: boolean;
    verifiedGone: boolean;
  };
  atomicDedupe: {
    firstClaim: UpstashClaimStatus;
    secondClaim: UpstashClaimStatus;
    passed: boolean;
  };
  error?: string;
}

/**
 * Isolated read/write/atomic-dedupe/cleanup self-test using ephemeral keys
 * under `yaqeen:selftest:*`. Never reads, alters, or deletes real subscriptions.
 */
export async function runUpstashSelfTest(): Promise<UpstashSelfTestReport> {
  const nonce = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}`;
  const testSubKey = `yaqeen:selftest:sub:${nonce}`;
  const testDedupeKey = `yaqeen:selftest:dedupe:${nonce}`;

  const ping = await checkUpstashConnection();
  const report: UpstashSelfTestReport = {
    ok: false,
    ping,
    saveReadDelete: {
      saved: false,
      readMatches: false,
      deleted: false,
      verifiedGone: false,
    },
    atomicDedupe: {
      firstClaim: 'error',
      secondClaim: 'error',
      passed: false,
    },
  };

  if (!ping.ok) {
    report.error = ping.error || 'PING failed';
    return report;
  }

  try {
    const samplePayload = JSON.stringify({
      endpoint: `https://example.invalid/selftest/${nonce}`,
      nonce,
      createdAt: Date.now(),
    });

    const saveRes = await runUpstashCommand<string | null>([
      'SET',
      testSubKey,
      samplePayload,
      'EX',
      60,
    ]);
    report.saveReadDelete.saved = saveRes.ok && saveRes.result === 'OK';
    if (!report.saveReadDelete.saved) {
      report.error = !saveRes.ok ? saveRes.error : 'save-failed';
      return report;
    }

    const readRes = await runUpstashCommand<string | null>(['GET', testSubKey]);
    report.saveReadDelete.readMatches = readRes.ok && readRes.result === samplePayload;
    if (!report.saveReadDelete.readMatches) {
      report.error = !readRes.ok ? readRes.error : 'read-mismatch';
    }

    report.atomicDedupe.firstClaim = await claimAtomicKey(testDedupeKey, 60);
    report.atomicDedupe.secondClaim = await claimAtomicKey(testDedupeKey, 60);
    report.atomicDedupe.passed =
      report.atomicDedupe.firstClaim === 'claimed' &&
      report.atomicDedupe.secondClaim === 'already_fired';
  } finally {
    const delSub = await runUpstashCommand<number>(['DEL', testSubKey]);
    await runUpstashCommand<number>(['DEL', testDedupeKey]);
    report.saveReadDelete.deleted = delSub.ok && Number(delSub.result) >= 1;
    const afterGet = await runUpstashCommand<string | null>(['GET', testSubKey]);
    report.saveReadDelete.verifiedGone = afterGet.ok && afterGet.result === null;
  }

  report.ok =
    report.ping.ok &&
    report.saveReadDelete.saved &&
    report.saveReadDelete.readMatches &&
    report.saveReadDelete.deleted &&
    report.saveReadDelete.verifiedGone &&
    report.atomicDedupe.passed;

  return report;
}
