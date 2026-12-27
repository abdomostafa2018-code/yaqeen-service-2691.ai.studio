import type { NotificationSettings } from '../types';

export type AdhanPhase = 'adhan' | 'iqamah' | 'dua';

export interface AdhanCueTemplate {
  id: string;
  text: string;
  shortLabel: string;
  /** Reference start time in seconds (scaled dynamically to actual audio.duration) */
  startTime: number;
  /** Reference end time in seconds (scaled dynamically to actual audio.duration) */
  endTime: number;
}

export interface AdhanCue extends AdhanCueTemplate {
  /** 1-based cue index for display */
  index: number;
}

export interface MuezzinSyncProfile {
  /** Reference duration used to define default relative cue proportions */
  referenceDurationSec: number;
  /** Optional default silence lead-in in seconds before the first phrase starts */
  defaultLeadInSec: number;
  /** Optional trailing silence/fade in seconds after the final phrase */
  defaultTailSec: number;
  /** Default calibration offset in milliseconds for this muezzin (positive = text appears earlier) */
  defaultOffsetMs: number;
}

export const ADHAN_SYNC_STORAGE_KEY = 'yaqeen_adhan_sync_offsets_v2';

/**
 * Full Sunni Adhan cue table (12 distinct lines so no repeated phrase looks "stuck").
 * Reference timeline: 180s — dynamically scaled to the actual `audio.duration`
 * loaded from the MP3 (`loadedmetadata`), never hardcoded as the final duration.
 */
export const ADHAN_CUES_REGULAR_REF_SEC = 180;
export const ADHAN_CUES_REGULAR: AdhanCueTemplate[] = [
  {
    id: 'takbir-1',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير (١ / ٢)',
    startTime: 0,
    endTime: 18,
  },
  {
    id: 'takbir-2',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير (٢ / ٢)',
    startTime: 18,
    endTime: 36,
  },
  {
    id: 'shahadah-1a',
    text: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'الشهادة الأولى (١ / ٢)',
    startTime: 36,
    endTime: 53,
  },
  {
    id: 'shahadah-1b',
    text: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'الشهادة الأولى (٢ / ٢)',
    startTime: 53,
    endTime: 70,
  },
  {
    id: 'shahadah-2a',
    text: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
    shortLabel: 'الشهادة الثانية (١ / ٢)',
    startTime: 70,
    endTime: 87,
  },
  {
    id: 'shahadah-2b',
    text: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
    shortLabel: 'الشهادة الثانية (٢ / ٢)',
    startTime: 87,
    endTime: 105,
  },
  {
    id: 'hayya-salah-1',
    text: 'حَيَّ عَلَى الصَّلَاةِ',
    shortLabel: 'حيّ على الصلاة (١ / ٢)',
    startTime: 105,
    endTime: 120,
  },
  {
    id: 'hayya-salah-2',
    text: 'حَيَّ عَلَى الصَّلَاةِ',
    shortLabel: 'حيّ على الصلاة (٢ / ٢)',
    startTime: 120,
    endTime: 134,
  },
  {
    id: 'hayya-falah-1',
    text: 'حَيَّ عَلَى الْفَلَاحِ',
    shortLabel: 'حيّ على الفلاح (١ / ٢)',
    startTime: 134,
    endTime: 148,
  },
  {
    id: 'hayya-falah-2',
    text: 'حَيَّ عَلَى الْفَلَاحِ',
    shortLabel: 'حيّ على الفلاح (٢ / ٢)',
    startTime: 148,
    endTime: 161,
  },
  {
    id: 'takbir-final',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير الختامي',
    startTime: 161,
    endTime: 171,
  },
  {
    id: 'tawhid-final',
    text: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'كلمة التوحيد',
    startTime: 171,
    endTime: 180,
  },
];

/**
 * Fajr Adhan cue table (includes both «الصلاة خير من النوم» repetitions).
 * Reference timeline: 210s — dynamically scaled to the actual `audio.duration`.
 */
export const ADHAN_CUES_FAJR_REF_SEC = 210;
export const ADHAN_CUES_FAJR: AdhanCueTemplate[] = [
  {
    id: 'fajr-takbir-1',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير (١ / ٢)',
    startTime: 0,
    endTime: 19,
  },
  {
    id: 'fajr-takbir-2',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير (٢ / ٢)',
    startTime: 19,
    endTime: 38,
  },
  {
    id: 'fajr-shahadah-1a',
    text: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'الشهادة الأولى (١ / ٢)',
    startTime: 38,
    endTime: 56,
  },
  {
    id: 'fajr-shahadah-1b',
    text: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'الشهادة الأولى (٢ / ٢)',
    startTime: 56,
    endTime: 74,
  },
  {
    id: 'fajr-shahadah-2a',
    text: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
    shortLabel: 'الشهادة الثانية (١ / ٢)',
    startTime: 74,
    endTime: 92,
  },
  {
    id: 'fajr-shahadah-2b',
    text: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
    shortLabel: 'الشهادة الثانية (٢ / ٢)',
    startTime: 92,
    endTime: 110,
  },
  {
    id: 'fajr-hayya-salah-1',
    text: 'حَيَّ عَلَى الصَّلَاةِ',
    shortLabel: 'حيّ على الصلاة (١ / ٢)',
    startTime: 110,
    endTime: 125,
  },
  {
    id: 'fajr-hayya-salah-2',
    text: 'حَيَّ عَلَى الصَّلَاةِ',
    shortLabel: 'حيّ على الصلاة (٢ / ٢)',
    startTime: 125,
    endTime: 140,
  },
  {
    id: 'fajr-hayya-falah-1',
    text: 'حَيَّ عَلَى الْفَلَاحِ',
    shortLabel: 'حيّ على الفلاح (١ / ٢)',
    startTime: 140,
    endTime: 154,
  },
  {
    id: 'fajr-hayya-falah-2',
    text: 'حَيَّ عَلَى الْفَلَاحِ',
    shortLabel: 'حيّ على الفلاح (٢ / ٢)',
    startTime: 154,
    endTime: 168,
  },
  {
    id: 'fajr-tathweeb-1',
    text: 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
    shortLabel: 'التثويب (١ / ٢)',
    startTime: 168,
    endTime: 180,
  },
  {
    id: 'fajr-tathweeb-2',
    text: 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
    shortLabel: 'التثويب (٢ / ٢)',
    startTime: 180,
    endTime: 192,
  },
  {
    id: 'fajr-takbir-final',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير الختامي',
    startTime: 192,
    endTime: 201,
  },
  {
    id: 'fajr-tawhid-final',
    text: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'كلمة التوحيد',
    startTime: 201,
    endTime: 210,
  },
];

/**
 * Iqamah cue table (reference: 26s, scaled to actual `audio.duration`).
 */
export const IQAMAH_CUES_REF_SEC = 26;
export const IQAMAH_CUES: AdhanCueTemplate[] = [
  {
    id: 'iq-takbir-1',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير',
    startTime: 0,
    endTime: 3.8,
  },
  {
    id: 'iq-shahadah-1',
    text: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'الشهادة الأولى',
    startTime: 3.8,
    endTime: 7.4,
  },
  {
    id: 'iq-shahadah-2',
    text: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
    shortLabel: 'الشهادة الثانية',
    startTime: 7.4,
    endTime: 11.2,
  },
  {
    id: 'iq-hayya',
    text: 'حَيَّ عَلَى الصَّلَاةِ ، حَيَّ عَلَى الْفَلَاحِ',
    shortLabel: 'الحيّعلتان',
    startTime: 11.2,
    endTime: 15.8,
  },
  {
    id: 'iq-qad-qamat',
    text: 'قَدْ قَامَتِ الصَّلَاةُ ، قَدْ قَامَتِ الصَّلَاةُ',
    shortLabel: 'قد قامت الصلاة',
    startTime: 15.8,
    endTime: 21.0,
  },
  {
    id: 'iq-takbir-2',
    text: 'اللَّهُ أَكْبَرُ ، اللَّهُ أَكْبَرُ',
    shortLabel: 'التكبير الختامي',
    startTime: 21.0,
    endTime: 23.6,
  },
  {
    id: 'iq-tawhid',
    text: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    shortLabel: 'كلمة التوحيد',
    startTime: 23.6,
    endTime: 26.0,
  },
];

/**
 * Post-Adhan Dua cue table (reference: 22s, scaled to actual `audio.duration`).
 */
export const POST_ADHAN_DUA_CUES_REF_SEC = 22;
export const POST_ADHAN_DUA_CUES: AdhanCueTemplate[] = [
  {
    id: 'dua-1',
    text: 'اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ',
    shortLabel: 'السطر ١',
    startTime: 0,
    endTime: 4.6,
  },
  {
    id: 'dua-2',
    text: 'وَالصَّلَاةِ الْقَائِمَةِ',
    shortLabel: 'السطر ٢',
    startTime: 4.6,
    endTime: 7.4,
  },
  {
    id: 'dua-3',
    text: 'آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ',
    shortLabel: 'السطر ٣',
    startTime: 7.4,
    endTime: 12.4,
  },
  {
    id: 'dua-4',
    text: 'وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    shortLabel: 'السطر ٤',
    startTime: 12.4,
    endTime: 18.2,
  },
  {
    id: 'dua-5',
    text: 'إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ',
    shortLabel: 'السطر ٥',
    startTime: 18.2,
    endTime: 22.0,
  },
];

/**
 * Per-muezzin calibration defaults.
 * `defaultLeadInSec` is 0 so phrase 1 starts immediately on actual audio playback.
 * `defaultOffsetMs` uses a negative pre-offset (-800ms to -1200ms) so captions
 * compensate buffering/rendering/perception lag and never lag behind the muezzin.
 * All cue times are dynamically scaled to the real `audio.duration` after `loadedmetadata`.
 */
export const MUEZZIN_SYNC_PROFILES: Record<NotificationSettings['adhanVoiceId'], MuezzinSyncProfile> = {
  makkah: {
    referenceDurationSec: ADHAN_CUES_REGULAR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 1.5,
    defaultOffsetMs: -1000,
  },
  madinah: {
    referenceDurationSec: ADHAN_CUES_REGULAR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 1.5,
    defaultOffsetMs: -900,
  },
  egypt: {
    referenceDurationSec: ADHAN_CUES_REGULAR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 2.0,
    defaultOffsetMs: -1200,
  },
  'fajr-alafasy': {
    referenceDurationSec: ADHAN_CUES_FAJR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 2.0,
    defaultOffsetMs: -1100,
  },
  qatami: {
    referenceDurationSec: ADHAN_CUES_REGULAR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 1.5,
    defaultOffsetMs: -1000,
  },
  hamathani: {
    referenceDurationSec: ADHAN_CUES_REGULAR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 1.5,
    defaultOffsetMs: -950,
  },
  imadi: {
    referenceDurationSec: ADHAN_CUES_REGULAR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 1.5,
    defaultOffsetMs: -1000,
  },
  slimane: {
    referenceDurationSec: ADHAN_CUES_REGULAR_REF_SEC,
    defaultLeadInSec: 0,
    defaultTailSec: 1.5,
    defaultOffsetMs: -1000,
  },
};

export function getDefaultAdhanSyncOffset(
  voiceId: NotificationSettings['adhanVoiceId']
): number {
  return MUEZZIN_SYNC_PROFILES[voiceId]?.defaultOffsetMs ?? -1000;
}

export function getCueTemplateSet(
  phase: AdhanPhase,
  isFajr: boolean
): { cues: AdhanCueTemplate[]; refDurationSec: number } {
  if (phase === 'dua') {
    return { cues: POST_ADHAN_DUA_CUES, refDurationSec: POST_ADHAN_DUA_CUES_REF_SEC };
  }
  if (phase === 'iqamah') {
    return { cues: IQAMAH_CUES, refDurationSec: IQAMAH_CUES_REF_SEC };
  }
  if (isFajr) {
    return { cues: ADHAN_CUES_FAJR, refDurationSec: ADHAN_CUES_FAJR_REF_SEC };
  }
  return { cues: ADHAN_CUES_REGULAR, refDurationSec: ADHAN_CUES_REGULAR_REF_SEC };
}

/**
 * Scales the cue table dynamically to the actual loaded `audio.duration` (seconds).
 * Never assumes a fixed hardcoded track length.
 */
export function buildScaledAdhanCues(
  phase: AdhanPhase,
  voiceId: NotificationSettings['adhanVoiceId'],
  isFajr: boolean,
  actualDurationSec: number
): AdhanCue[] {
  const { cues, refDurationSec } = getCueTemplateSet(phase, isFajr);
  const safeDuration =
    Number.isFinite(actualDurationSec) && actualDurationSec > 0
      ? actualDurationSec
      : refDurationSec;

  const profile = MUEZZIN_SYNC_PROFILES[voiceId];
  const rawLead = phase === 'adhan' && profile ? profile.defaultLeadInSec : 0;
  const rawTail = phase === 'adhan' && profile ? profile.defaultTailSec : 0;

  // Clamp padding safely so short audio clips never collapse cue windows
  const leadIn = Math.min(rawLead, safeDuration * 0.03);
  const tailPad = Math.min(rawTail, safeDuration * 0.04);
  const activeSpan = Math.max(1, safeDuration - leadIn - tailPad);
  const scale = activeSpan / Math.max(1, refDurationSec);

  return cues.map((cue, idx) => {
    const startTime =
      idx === 0 ? 0 : Number((leadIn + cue.startTime * scale).toFixed(3));
    const endTime =
      idx === cues.length - 1
        ? Number(safeDuration.toFixed(3))
        : Number((leadIn + cue.endTime * scale).toFixed(3));
    return {
      ...cue,
      index: idx + 1,
      startTime,
      endTime: Math.max(startTime + 0.05, endTime),
    };
  });
}

/**
 * Finds the exact cue matching `audio.currentTime` with negative pre-offset support.
 * Formula: `effectiveTime = currentTimeSec - preOffsetMs / 1000`.
 * With a negative default `preOffsetMs` (e.g. `-1000ms`), cues display 1.0s earlier to
 * compensate buffering/rendering lag so the muezzin does not run ahead of the captions.
 */
export function findCueIndexAtTime(
  cues: AdhanCue[],
  currentTimeSec: number,
  preOffsetMs: number
): number {
  if (cues.length === 0) return -1;
  const adjusted = Math.max(0, currentTimeSec - preOffsetMs / 1000);
  for (let i = 0; i < cues.length; i++) {
    const cue = cues[i];
    if (adjusted >= cue.startTime && adjusted < cue.endTime) {
      return i;
    }
  }
  const last = cues[cues.length - 1];
  if (adjusted >= last.startTime) {
    return cues.length - 1;
  }
  return 0;
}

export function loadAdhanSyncOffsets(): Record<string, number> {
  try {
    const raw = localStorage.getItem(ADHAN_SYNC_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isFinite(v)) {
        out[k] = clampSyncOffsetMs(v);
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function saveAdhanSyncOffset(
  voiceId: NotificationSettings['adhanVoiceId'],
  offsetMs: number
): Record<string, number> {
  const current = loadAdhanSyncOffsets();
  const nextOffset = clampSyncOffsetMs(offsetMs);
  const next = { ...current, [voiceId]: nextOffset };
  try {
    localStorage.setItem(ADHAN_SYNC_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota / privacy mode errors
  }
  return next;
}

export function getSavedAdhanSyncOffset(
  voiceId: NotificationSettings['adhanVoiceId']
): number {
  const saved = loadAdhanSyncOffsets();
  if (typeof saved[voiceId] === 'number' && Number.isFinite(saved[voiceId])) {
    return clampSyncOffsetMs(saved[voiceId]);
  }
  return getDefaultAdhanSyncOffset(voiceId);
}

export function clampSyncOffsetMs(offsetMs: number): number {
  // Allow generous ±20s calibration window for differing muezzin tempos or intros
  return Math.max(-20000, Math.min(20000, Math.round(offsetMs)));
}

export function formatPlaybackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
