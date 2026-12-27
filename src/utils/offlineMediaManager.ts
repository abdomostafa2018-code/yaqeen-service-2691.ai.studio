import { toAudioProxyUrl } from './audioSpeech';

export const MEDIA_CACHE_NAME = 'yaqeen-media-offline-v1';
const DB_NAME = 'yaqeen_offline_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'items';

export type OfflineMediaKind = 'nature' | 'occasion' | 'shaarawi';

export interface OfflineMediaRecord {
  id: string;
  kind: OfflineMediaKind;
  title: string;
  subtitle?: string;
  category?: string;
  url: string;
  thumbUrl?: string;
  mimeType: string;
  sizeBytes: number;
  downloadedAt: number;
  license?: string;
  artist?: string;
}

export interface MediaDownloadProgress {
  loadedBytes: number;
  totalBytes: number;
  percent: number;
}

const SELECTED_NATURE_BG_KEY = 'yaqeen_selected_nature_bg_v1';
const FAVORITES_KEY_PREFIX = 'yaqeen_fav_';

export interface SelectedNatureBg {
  id: string;
  title: string;
  thumbUrl: string;
  fullUrl: string;
}

export function getSelectedNatureBg(): SelectedNatureBg | null {
  try {
    const raw = localStorage.getItem(SELECTED_NATURE_BG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SelectedNatureBg;
    return parsed?.id && parsed?.fullUrl ? parsed : null;
  } catch {
    return null;
  }
}

export function setSelectedNatureBg(bg: SelectedNatureBg | null): void {
  try {
    if (!bg) {
      localStorage.removeItem(SELECTED_NATURE_BG_KEY);
    } else {
      localStorage.setItem(SELECTED_NATURE_BG_KEY, JSON.stringify(bg));
    }
    window.dispatchEvent(new CustomEvent('yaqeen-nature-bg-changed', { detail: bg }));
  } catch {
    // ignore quota
  }
}

export function loadFavorites(scope: 'nature' | 'occasion' | 'shaarawi'): string[] {
  try {
    const raw = localStorage.getItem(`${FAVORITES_KEY_PREFIX}${scope}_v1`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteId(scope: 'nature' | 'occasion' | 'shaarawi', id: string): string[] {
  const current = new Set(loadFavorites(scope));
  if (current.has(id)) current.delete(id);
  else current.add(id);
  const next = Array.from(current);
  try {
    localStorage.setItem(`${FAVORITES_KEY_PREFIX}${scope}_v1`, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('التخزين المحلي غير متاح في هذا المتصفح.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('تعذّر فتح قاعدة البيانات المحلية.'));
  });
}

async function putRecord(rec: OfflineMediaRecord): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(rec);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('تعذّر حفظ بيانات الملف.'));
    };
  });
}

async function deleteRecord(id: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('تعذّر حذف بيانات الملف.'));
    };
  });
}

export async function listOfflineMedia(kind?: OfflineMediaKind): Promise<OfflineMediaRecord[]> {
  try {
    const db = await openDb();
    const list: OfflineMediaRecord[] = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        db.close();
        resolve((req.result as OfflineMediaRecord[]) || []);
      };
      req.onerror = () => {
        db.close();
        reject(req.error ?? new Error('فشل قراءة التنزيلات.'));
      };
    });
    return kind ? list.filter((r) => r.kind === kind) : list;
  } catch {
    return [];
  }
}

export async function listOfflineMediaMap(
  kind?: OfflineMediaKind
): Promise<Record<string, OfflineMediaRecord>> {
  const list = await listOfflineMedia(kind);
  const map: Record<string, OfflineMediaRecord> = {};
  for (const r of list) {
    if (r?.id) map[r.id] = r;
  }
  return map;
}

export async function getOfflineMediaBlobUrl(url: string): Promise<string | null> {
  if (typeof window === 'undefined' || !('caches' in window) || !url) return null;
  try {
    const cache = await caches.open(MEDIA_CACHE_NAME);
    const match = await cache.match(url);
    if (!match) return null;
    const blob = await match.blob();
    if (!blob || blob.size === 0) return null;
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

export async function downloadMediaOffline(
  item: {
    id: string;
    kind: OfflineMediaKind;
    title: string;
    subtitle?: string;
    category?: string;
    url: string;
    thumbUrl?: string;
    expectedSizeBytes?: number;
    defaultMimeType?: string;
    license?: string;
    artist?: string;
  },
  onProgress?: (progress: MediaDownloadProgress) => void,
  signal?: AbortSignal
): Promise<OfflineMediaRecord> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    throw new Error('المتصفح الحالي لا يدعم الحفظ للعمل دون إنترنت.');
  }

  const candidates =
    item.kind === 'shaarawi' ? [item.url, toAudioProxyUrl(item.url)] : [item.url];
  if (item.thumbUrl && item.thumbUrl !== item.url && item.kind !== 'shaarawi') {
    candidates.push(item.thumbUrl);
  }

  let response: Response | null = null;
  let lastError = '';
  for (const candidate of candidates) {
    try {
      const res = await fetch(candidate, { mode: 'cors', signal });
      if (res.ok) {
        response = res;
        break;
      }
      lastError = `HTTP ${res.status}`;
    } catch (err) {
      if (signal?.aborted) throw err;
      lastError = err instanceof Error ? err.message : 'network error';
    }
  }

  if (!response) {
    throw new Error(
      `تعذّر التنزيل الآن (${lastError || 'خطأ في الاتصال'}) — تحقّق من الإنترنت وأعد المحاولة.`
    );
  }

  const contentLength = Number(response.headers.get('content-length') || 0);
  const totalBytes =
    Number.isFinite(contentLength) && contentLength > 0
      ? contentLength
      : item.expectedSizeBytes || 0;
  const mimeType =
    response.headers.get('content-type') || item.defaultMimeType || 'application/octet-stream';

  let blob: Blob;
  if (response.body && typeof response.body.getReader === 'function') {
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let loadedBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        loadedBytes += value.byteLength;
        const percent =
          totalBytes > 0 ? Math.min(99, Math.round((loadedBytes / totalBytes) * 100)) : 50;
        onProgress?.({ loadedBytes, totalBytes, percent });
      }
    }
    blob = new Blob(chunks as BlobPart[], { type: mimeType });
  } else {
    blob = await response.blob();
  }

  if (blob.size === 0) {
    throw new Error('تم استلام ملف فارغ — أعد المحاولة.');
  }

  const cache = await caches.open(MEDIA_CACHE_NAME);
  await cache.put(
    item.url,
    new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Content-Length': String(blob.size),
      },
    })
  );

  const rec: OfflineMediaRecord = {
    id: item.id,
    kind: item.kind,
    title: item.title,
    subtitle: item.subtitle,
    category: item.category,
    url: item.url,
    thumbUrl: item.thumbUrl,
    mimeType,
    sizeBytes: blob.size,
    downloadedAt: Date.now(),
    license: item.license,
    artist: item.artist,
  };
  await putRecord(rec);
  onProgress?.({ loadedBytes: blob.size, totalBytes: blob.size, percent: 100 });
  return rec;
}

export async function removeOfflineMedia(record: Pick<OfflineMediaRecord, 'id' | 'url'>): Promise<void> {
  if (typeof window !== 'undefined' && 'caches' in window && record.url) {
    try {
      const cache = await caches.open(MEDIA_CACHE_NAME);
      await cache.delete(record.url);
    } catch {
      // ignore
    }
  }
  await deleteRecord(record.id).catch(() => undefined);
}

export async function clearOfflineMediaByKind(kind?: OfflineMediaKind): Promise<void> {
  const list = await listOfflineMedia(kind);
  for (const r of list) {
    await removeOfflineMedia(r);
  }
}

export function triggerBrowserSaveFile(blobUrl: string, filename: string): void {
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function formatBytesAr(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 ك.ب';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} ج.ب`;
  if (mb >= 1) return `${mb.toFixed(mb >= 10 ? 0 : 1)} م.ب`;
  return `${Math.max(1, Math.round(bytes / 1024))} ك.ب`;
}
