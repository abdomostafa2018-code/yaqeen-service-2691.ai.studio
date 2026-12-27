import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Heart,
  HeartHandshake,
  Info,
  Layers,
  Loader2,
  Pause,
  Play,
  Quote,
  RefreshCw,
  Search,
  Share2,
  Sparkles,
  Trash2,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  formatShaarawiDuration,
  formatShaarawiSize,
  SHAARAWI_ALL_TAFSEER,
  SHAARAWI_ALL_TRACKS,
  SHAARAWI_BIO,
  SHAARAWI_CATEGORIES,
  SHAARAWI_DUAS,
  SHAARAWI_GROUPED_ONLY_SURAHS,
  SHAARAWI_KHAWATIR,
  SHAARAWI_LECTURES,
  SHAARAWI_SERIES_META,
  type ShaarawiAudioTrack,
  type ShaarawiCategoryId,
} from '../data/shaarawiData';
import { SURAH_AUDIO_LIST as SURAHS } from '../data/quranData';
import { toAudioProxyUrl } from '../utils/audioSpeech';
import { audioController } from '../lib/audioController';
import {
  downloadMediaOffline,
  formatBytesAr,
  getOfflineMediaBlobUrl,
  listOfflineMediaMap,
  loadFavorites,
  removeOfflineMedia,
  toggleFavoriteId,
  type MediaDownloadProgress,
  type OfflineMediaRecord,
} from '../utils/offlineMediaManager';

type ShaarawiTab = 'lessons' | 'lectures' | 'khawatir' | 'duas' | 'favorites' | 'offline' | 'bio';

const SOURCE_ID = 'shaarawi';
const LOAD_TIMEOUT_MS = 6500;
const POSITIONS_KEY = 'yaqeen_shaarawi_positions_v1';
const BATCH_SIZE = 40;

function loadPositions(): Record<string, number> {
  try {
    const raw = localStorage.getItem(POSITIONS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function savePosition(trackId: string, sec: number): void {
  try {
    const map = loadPositions();
    if (sec > 3) map[trackId] = Math.floor(sec);
    else delete map[trackId];
    localStorage.setItem(POSITIONS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function ShaarawiView() {
  const [activeTab, setActiveTab] = useState<ShaarawiTab>('lessons');
  const [category, setCategory] = useState<ShaarawiCategoryId | 'all'>('all');
  const [selectedSurah, setSelectedSurah] = useState<number | 'all'>('all');
  const [selectedSeries, setSelectedSeries] = useState<string>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [showSurahGrid, setShowSurahGrid] = useState(false);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const abortRefs = useRef<Record<string, AbortController>>({});
  const lastSavedPosRef = useRef<number>(0);
  const attemptRef = useRef<{
    trackId: string;
    candidates: string[];
    idx: number;
    id: number;
    seekTo?: number;
  } | null>(null);

  const [currentTrack, setCurrentTrack] = useState<ShaarawiAudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites('shaarawi'));
  const [positions, setPositions] = useState<Record<string, number>>(() => loadPositions());
  const [offlineMap, setOfflineMap] = useState<Record<string, OfflineMediaRecord>>({});
  const [dlProgress, setDlProgress] = useState<Record<string, MediaDownloadProgress>>({});
  const [dlErrors, setDlErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
  }, [activeTab, category, selectedSurah, selectedSeries, selectedOccasion, query]);

  const stopSelf = () => {
    attemptRef.current = null;
    audioController.abortElement(audioRef.current, SOURCE_ID);
    setIsPlaying(false);
    setIsLoading(false);
  };

  useEffect(() => {
    void listOfflineMediaMap('shaarawi').then(setOfflineMap);
    audioController.register(SOURCE_ID, {
      element: audioRef.current,
      onStop: () => {
        attemptRef.current = null;
        audioController.clearTimeout(SOURCE_ID);
        setIsPlaying(false);
        setIsLoading(false);
      },
    });
    return () => {
      Object.values(abortRefs.current).forEach((c) => c.abort());
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
      stopSelf();
      audioController.unregister(SOURCE_ID);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  const tryCandidate = (
    attempt: { trackId: string; candidates: string[]; idx: number; id: number; seekTo?: number },
    idx: number
  ) => {
    const audio = audioRef.current;
    if (!audio || attemptRef.current !== attempt || !audioController.isCurrentAttempt(SOURCE_ID, attempt.id)) {
      return;
    }
    audioController.clearTimeout(SOURCE_ID);
    if (idx >= attempt.candidates.length) {
      setIsPlaying(false);
      setIsLoading(false);
      setErrorMsg('تعذّر تشغيل هذا المقطع حالياً — تأكد من الاتصال بالإنترنت أو احفظه للاستماع دون إنترنت.');
      return;
    }
    attempt.idx = idx;
    audioController.abortElement(audio, SOURCE_ID);
    audio.preload = 'auto';
    audio.src = attempt.candidates[idx];
    audioController.setTimeout(
      SOURCE_ID,
      () => {
        if (attemptRef.current !== attempt || attempt.idx !== idx) return;
        tryCandidate(attempt, idx + 1);
      },
      LOAD_TIMEOUT_MS
    );
    audio
      .play()
      .then(() => {
        if (attemptRef.current !== attempt || !audioController.isCurrentAttempt(SOURCE_ID, attempt.id)) return;
        audioController.clearTimeout(SOURCE_ID);
        if (attempt.seekTo && attempt.seekTo > 3) {
          try {
            audio.currentTime = attempt.seekTo;
          } catch {
            // seek applied again in onLoadedMetadata
          }
        }
        setIsPlaying(true);
        setIsLoading(false);
        setErrorMsg(null);
      })
      .catch((err) => {
        if (err?.name === 'AbortError' || attemptRef.current !== attempt) return;
        audioController.clearTimeout(SOURCE_ID);
        tryCandidate(attempt, idx + 1);
      });
  };

  const handlePlayTrack = (track: ShaarawiAudioTrack) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentTrack?.id === track.id) {
      if (isPlaying || isLoading) {
        audioController.clearTimeout(SOURCE_ID);
        audio.pause();
        setIsPlaying(false);
        setIsLoading(false);
        return;
      }
      if (audio.getAttribute('src') && !errorMsg) {
        audioController.stopAll(SOURCE_ID);
        setIsLoading(true);
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setIsLoading(false);
          })
          .catch(() => {
            const attemptId = audioController.prepare(SOURCE_ID, audio);
            const attempt = {
              trackId: track.id,
              candidates: [track.url, toAudioProxyUrl(track.url)],
              idx: 0,
              id: attemptId,
              seekTo: positions[track.id] || 0,
            };
            attemptRef.current = attempt;
            tryCandidate(attempt, 0);
          });
        return;
      }
    }

    const savedPos = positions[track.id] || 0;
    const attemptId = audioController.prepare(SOURCE_ID, audio);
    setCurrentTrack(track);
    setErrorMsg(null);
    setCurrentTime(savedPos);
    setDuration(track.durationSec || 0);
    setIsLoading(true);
    setIsPlaying(false);

    void getOfflineMediaBlobUrl(track.url).then((blobUrl) => {
      if (!audioController.isCurrentAttempt(SOURCE_ID, attemptId)) {
        if (blobUrl) URL.revokeObjectURL(blobUrl);
        return;
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
      const candidates = blobUrl
        ? [blobUrl, track.url, toAudioProxyUrl(track.url)]
        : [track.url, toAudioProxyUrl(track.url)];
      if (blobUrl) blobUrlRef.current = blobUrl;
      const attempt = { trackId: track.id, candidates, idx: 0, id: attemptId, seekTo: savedPos };
      attemptRef.current = attempt;
      tryCandidate(attempt, 0);
    });
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites(toggleFavoriteId('shaarawi', id));
  };

  const handleCopyTrack = async (track: ShaarawiAudioTrack) => {
    const text = `${track.title}\n${track.subtitle}\nالشيخ محمد متولي الشعراوي — ${track.archiveUrl || track.url}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(track.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === track.id ? null : prev)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleShareTrack = async (track: ShaarawiAudioTrack) => {
    const shareText = `${track.title}\n${track.subtitle}\nالشيخ محمد متولي الشعراوي`;
    const shareUrl = track.archiveUrl || track.url;
    if (navigator.share) {
      try {
        await navigator.share({ title: track.title, text: shareText, url: shareUrl });
        return;
      } catch {
        // fallback to copy
      }
    }
    await handleCopyTrack(track);
  };

  const handleDownloadTrack = async (track: ShaarawiAudioTrack) => {
    if (dlProgress[track.id]) {
      abortRefs.current[track.id]?.abort();
      delete abortRefs.current[track.id];
      setDlProgress((prev) => {
        const next = { ...prev };
        delete next[track.id];
        return next;
      });
      return;
    }

    const ctrl = new AbortController();
    abortRefs.current[track.id] = ctrl;
    setDlErrors((prev) => {
      const next = { ...prev };
      delete next[track.id];
      return next;
    });
    setDlProgress((prev) => ({
      ...prev,
      [track.id]: { loadedBytes: 0, totalBytes: track.sizeBytes || 0, percent: 2 },
    }));

    try {
      const rec = await downloadMediaOffline(
        {
          id: track.id,
          kind: 'shaarawi',
          title: track.title,
          subtitle: track.subtitle,
          category: track.seriesKey || track.category,
          url: track.url,
          expectedSizeBytes: track.sizeBytes,
          defaultMimeType: 'audio/mpeg',
          license: track.sourceLabel,
          artist: 'الشيخ محمد متولي الشعراوي',
        },
        (p) => setDlProgress((prev) => ({ ...prev, [track.id]: p })),
        ctrl.signal
      );
      setOfflineMap((prev) => ({ ...prev, [track.id]: rec }));
    } catch (err) {
      if (!ctrl.signal.aborted) {
        setDlErrors((prev) => ({
          ...prev,
          [track.id]: err instanceof Error ? err.message : 'تعذّر التنزيل.',
        }));
      }
    } finally {
      delete abortRefs.current[track.id];
      setDlProgress((prev) => {
        const next = { ...prev };
        delete next[track.id];
        return next;
      });
    }
  };

  const handleRemoveOffline = async (track: ShaarawiAudioTrack) => {
    const rec = offlineMap[track.id];
    if (!rec) return;
    await removeOfflineMedia(rec);
    setOfflineMap((prev) => {
      const next = { ...prev };
      delete next[track.id];
      return next;
    });
  };

  const handleClosePlayer = () => {
    stopSelf();
    setCurrentTrack(null);
    setErrorMsg(null);
    setCurrentTime(0);
    setDuration(0);
  };

  const groupedSurahSet = useMemo(() => new Set(SHAARAWI_GROUPED_ONLY_SURAHS), []);

  const lectureSeriesMeta = useMemo(
    () => SHAARAWI_SERIES_META.filter((s) => s.section === 'lectures'),
    []
  );
  const khawatirSeriesMeta = useMemo(
    () => SHAARAWI_SERIES_META.filter((s) => s.section === 'khawatir'),
    []
  );

  const lectureOccasions = useMemo(() => {
    const s = new Set<string>();
    for (const t of SHAARAWI_LECTURES) if (t.occasion) s.add(t.occasion);
    return [...s];
  }, []);

  const khawatirOccasions = useMemo(() => {
    const s = new Set<string>();
    for (const t of SHAARAWI_KHAWATIR) if (t.occasion) s.add(t.occasion);
    return [...s];
  }, []);

  const matchesQuery = (item: ShaarawiAudioTrack, q: string) => {
    if (!q) return true;
    const surahName = item.surahNumber
      ? SURAHS.find((s) => s.number === item.surahNumber)?.name || ''
      : '';
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      (item.seriesTitle || '').toLowerCase().includes(q) ||
      (item.occasion || '').toLowerCase().includes(q) ||
      surahName.toLowerCase().includes(q)
    );
  };

  const filteredTafseer = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHAARAWI_ALL_TAFSEER.filter((item) => {
      if (selectedSurah !== 'all') {
        if (groupedSurahSet.has(selectedSurah)) {
          return item.id === 'shaarawi-lesson-52'; // 061_a_114.mp3 grouped recording
        }
        return item.surahNumber === selectedSurah;
      }
      if (category !== 'all' && item.category !== category) return false;
      return matchesQuery(item, q);
    });
  }, [category, selectedSurah, query, groupedSurahSet]);

  const filteredLectures = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHAARAWI_LECTURES.filter((item) => {
      if (selectedSeries !== 'all' && item.seriesKey !== selectedSeries) return false;
      if (selectedOccasion !== 'all' && item.occasion !== selectedOccasion) return false;
      return matchesQuery(item, q);
    });
  }, [selectedSeries, selectedOccasion, query]);

  const filteredKhawatir = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHAARAWI_KHAWATIR.filter((item) => {
      if (selectedSeries !== 'all' && item.seriesKey !== selectedSeries) return false;
      if (selectedOccasion !== 'all' && item.occasion !== selectedOccasion) return false;
      return matchesQuery(item, q);
    });
  }, [selectedSeries, selectedOccasion, query]);

  const filteredDuas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHAARAWI_DUAS.filter((item) => matchesQuery(item, q));
  }, [query]);

  const favoriteTracks = useMemo(() => {
    const favSet = new Set(favorites);
    return SHAARAWI_ALL_TRACKS.filter((t) => favSet.has(t.id));
  }, [favorites]);

  const offlineTracks = useMemo(() => {
    return SHAARAWI_ALL_TRACKS.filter((t) => Boolean(offlineMap[t.id]));
  }, [offlineMap]);

  const switchTab = (tab: ShaarawiTab) => {
    setActiveTab(tab);
    setQuery('');
    setSelectedSeries('all');
    setSelectedOccasion('all');
    if (tab !== 'lessons') {
      setSelectedSurah('all');
      setCategory('all');
    }
  };

  const renderTrackCard = (track: ShaarawiAudioTrack, showCopyShare = false) => {
    const active = currentTrack?.id === track.id;
    const playingNow = active && isPlaying;
    const loadingNow = active && isLoading;
    const failedNow = active && Boolean(errorMsg);
    const isFav = favorites.includes(track.id);
    const isOffline = Boolean(offlineMap[track.id]);
    const savedSec = positions[track.id] || 0;
    const prog = dlProgress[track.id];
    const dlErr = dlErrors[track.id];

    return (
      <div
        key={track.id}
        className={`rounded-2xl border p-3.5 transition-colors flex flex-col gap-2 ${
          active
            ? 'bg-[#14533C]/10 dark:bg-[#1E3B30]/70 border-[#14533C]/40 dark:border-[#D4B46E]/55'
            : 'bg-white dark:bg-[#0F1B20] border-[#181A18]/10 dark:border-[#D4B46E]/15 hover:border-[#14533C]/35 dark:hover:border-[#D4B46E]/40'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] leading-snug">
              {track.title}
            </h3>
            <p className="text-xs text-[#5B5F59] dark:text-[#A5B0AA] mt-1 leading-relaxed">
              {track.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] text-[#6B6E68] dark:text-[#8F9A94]">
              {track.durationSec > 0 && <span>المدة: {formatShaarawiDuration(track.durationSec)}</span>}
              {track.sizeBytes > 0 && <span>· {formatShaarawiSize(track.sizeBytes)}</span>}
              {track.occasion && (
                <span className="px-2 py-0.5 rounded-full bg-[#D4B46E]/18 text-[#7C5F1E] dark:text-[#E2C27A] font-medium">
                  {track.occasion}
                </span>
              )}
              {isOffline && (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  محفوظ ({formatBytesAr(offlineMap[track.id].sizeBytes)})
                </span>
              )}
              {savedSec > 3 && !active && (
                <span className="text-[#9A7B3E] dark:text-[#E2C27A] font-semibold">
                  · استئناف من {formatShaarawiDuration(savedSec)}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0 flex-wrap justify-end max-w-[160px]">
            {showCopyShare && (
              <>
                <button
                  type="button"
                  onClick={() => void handleCopyTrack(track)}
                  title="نسخ بيانات الدعاء"
                  aria-label="نسخ بيانات الدعاء"
                  className="w-8 h-8 rounded-xl flex items-center justify-center border border-[#181A18]/10 dark:border-white/10 text-[#6B6E68] dark:text-[#C5CCC7] hover:bg-[#EFECE5] dark:hover:bg-white/10"
                >
                  {copiedId === track.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => void handleShareTrack(track)}
                  title="مشاركة"
                  aria-label="مشاركة"
                  className="w-8 h-8 rounded-xl flex items-center justify-center border border-[#181A18]/10 dark:border-white/10 text-[#6B6E68] dark:text-[#C5CCC7] hover:bg-[#EFECE5] dark:hover:bg-white/10"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            {track.archiveUrl && (
              <a
                href={track.archiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="فتح المصدر على أرشيف الإنترنت"
                aria-label="فتح المصدر على أرشيف الإنترنت"
                className="w-8 h-8 rounded-xl flex items-center justify-center border border-[#181A18]/10 dark:border-white/10 text-[#6B6E68] dark:text-[#C5CCC7] hover:bg-[#EFECE5] dark:hover:bg-white/10"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => handleToggleFavorite(track.id)}
              aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors border ${
                isFav
                  ? 'text-rose-600 bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/40'
                  : 'text-[#6B6E68] border-[#181A18]/10 dark:border-white/10 hover:bg-[#EFECE5] dark:hover:bg-white/10'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
            </button>

            {isOffline ? (
              <button
                type="button"
                onClick={() => void handleRemoveOffline(track)}
                title="حذف من الجهاز"
                aria-label="حذف النسخة المحفوظة"
                className="w-8 h-8 rounded-xl border border-rose-200 dark:border-rose-800/40 text-rose-600 flex items-center justify-center hover:bg-rose-50 dark:hover:bg-rose-950/30"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleDownloadTrack(track)}
                title="تنزيل للاستماع دون إنترنت"
                aria-label={prog ? 'إلغاء التنزيل' : 'تنزيل دون إنترنت'}
                className="w-8 h-8 rounded-xl border border-[#14533C]/25 dark:border-[#D4B46E]/35 text-[#14533C] dark:text-[#E2C27A] flex items-center justify-center hover:bg-[#14533C]/10"
              >
                {prog ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => handlePlayTrack(track)}
              aria-label={playingNow ? `إيقاف ${track.title}` : `تشغيل ${track.title}`}
              className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                active
                  ? 'bg-[#14533C] text-white dark:bg-[#D4B46E] dark:text-[#0B1C24]'
                  : 'bg-[#14533C]/10 text-[#14533C] dark:bg-[#D4B46E]/15 dark:text-[#E2C27A] hover:bg-[#14533C] hover:text-white dark:hover:bg-[#D4B46E] dark:hover:text-[#0B1C24]'
              }`}
            >
              {loadingNow ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : playingNow ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 translate-x-[-1px]" />
              )}
            </button>
          </div>
        </div>

        {prog && (
          <div className="space-y-1">
            <div className="h-1.5 rounded-full bg-[#EFECE5] dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#14533C] dark:bg-[#E2C27A] transition-all"
                style={{ width: `${prog.percent}%` }}
              />
            </div>
            <p className="text-[10px] text-[#6B6E68] tabular-nums">
              جارٍ التنزيل للاستماع دون إنترنت... {prog.percent}%
            </p>
          </div>
        )}

        {dlErr && <p className="text-[11px] text-rose-600 dark:text-rose-300">{dlErr}</p>}

        {failedNow && errorMsg && (
          <div
            role="alert"
            className="flex items-center justify-between gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-700/40 px-3 py-2 text-[11px] text-rose-800 dark:text-rose-200"
          >
            <span className="inline-flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errorMsg}
            </span>
            <button
              type="button"
              onClick={() => handlePlayTrack(track)}
              className="shrink-0 inline-flex items-center gap-1 font-semibold underline"
            >
              <RefreshCw className="w-3 h-3" />
              إعادة
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderPaginatedList = (items: ShaarawiAudioTrack[], emptyMsg: string, showCopyShare = false) => {
    if (items.length === 0) {
      return (
        <div className="rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-8 text-center text-sm text-[#6B6E68] dark:text-[#9CA5A0]">
          {emptyMsg}
        </div>
      );
    }
    const visible = items.slice(0, visibleCount);
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visible.map((t) => renderTrackCard(t, showCopyShare))}
        </div>
        {items.length > visible.length && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((n) => n + BATCH_SIZE)}
              className="px-5 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#14533C]/30 dark:border-[#D4B46E]/35 text-xs sm:text-sm font-semibold text-[#14533C] dark:text-[#E2C27A] hover:bg-[#14533C]/5 transition-colors"
            >
              عرض المزيد ({items.length - visible.length} متبقٍ)
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-28">
      {/* Hidden audio element registered in centralized audioController */}
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => {
          audioController.clearTimeout(SOURCE_ID);
          setIsPlaying(true);
          setIsLoading(false);
          setErrorMsg(null);
        }}
        onPause={() => {
          audioController.clearTimeout(SOURCE_ID);
          setIsPlaying(false);
        }}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => {
          audioController.clearTimeout(SOURCE_ID);
          setIsLoading(false);
        }}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime || 0;
          setCurrentTime(t);
          if (currentTrack && Math.abs(t - lastSavedPosRef.current) >= 5) {
            lastSavedPosRef.current = t;
            savePosition(currentTrack.id, t);
            setPositions((prev) => ({ ...prev, [currentTrack.id]: Math.floor(t) }));
          }
        }}
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDuration(e.currentTarget.duration);
          }
          const seekTo = attemptRef.current?.seekTo;
          if (seekTo && seekTo > 3 && e.currentTarget.duration > seekTo + 5) {
            e.currentTarget.currentTime = seekTo;
          }
        }}
        onEnded={() => {
          if (currentTrack) {
            savePosition(currentTrack.id, 0);
            setPositions((prev) => {
              const next = { ...prev };
              delete next[currentTrack.id];
              return next;
            });
          }
          setIsPlaying(false);
          setIsLoading(false);
        }}
        onError={() => {
          audioController.clearTimeout(SOURCE_ID);
          const attempt = attemptRef.current;
          if (!attempt) return;
          tryCandidate(attempt, attempt.idx + 1);
        }}
      />

      {/* Hero Banner */}
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-[#091820] via-[#0E2E23] to-[#14533C] text-white p-6 sm:p-8 shadow-lg border border-[#E2C27A]/35">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3D999]">
            <Sparkles className="w-4 h-4" />
            <span>{SHAARAWI_BIO.title}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{SHAARAWI_BIO.fullName}</h1>
          <p className="text-sm text-white/85 leading-relaxed">
            {SHAARAWI_BIO.years} · {SHAARAWI_BIO.birthplace}. موسوعة صوتية موثّقة من تسجيلات أرشيف الإنترنت الأصلية تشمل خواطر التفسير، السلاسل والدروس، الخواطر الإيمانية، والأدعية الخاشعة.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1 text-xs text-white/95">
            <span className="px-3 py-1 rounded-full bg-white/12 border border-white/15">
              {SHAARAWI_ALL_TAFSEER.length} تسجيل تفسير
            </span>
            <span className="px-3 py-1 rounded-full bg-white/12 border border-white/15">
              {SHAARAWI_LECTURES.length} درس ومحاضرة
            </span>
            <span className="px-3 py-1 rounded-full bg-white/12 border border-white/15">
              {SHAARAWI_KHAWATIR.length} خاطرة وتأمل
            </span>
            <span className="px-3 py-1 rounded-full bg-[#E2C27A]/25 border border-[#E2C27A]/45 text-[#FCE7B2]">
              {SHAARAWI_DUAS.length} دعاء أصلي
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15">
              الإجمالي: {SHAARAWI_ALL_TRACKS.length} تسجيلاً موثّقاً
            </span>
          </div>
        </div>
      </header>

      {/* Main Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-[#EFECE5] dark:bg-[#0D1A20] p-1.5 rounded-2xl border border-[#181A18]/8 dark:border-[#D4B46E]/15">
        <button
          type="button"
          onClick={() => switchTab('lessons')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'lessons'
              ? 'bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>تفسير القرآن ({SHAARAWI_ALL_TAFSEER.length})</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('lectures')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'lectures'
              ? 'bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>الدروس والمحاضرات ({SHAARAWI_LECTURES.length})</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('khawatir')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'khawatir'
              ? 'bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>الخواطر والتأملات ({SHAARAWI_KHAWATIR.length})</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('duas')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'duas'
              ? 'bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>الأدعية ({SHAARAWI_DUAS.length})</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('favorites')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'favorites'
              ? 'bg-white dark:bg-[#162930] text-rose-600 shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>المفضلة ({favorites.length})</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('offline')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'offline'
              ? 'bg-white dark:bg-[#162930] text-[#9A7B3E] dark:text-[#E2C27A] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>بدون نت ({offlineTracks.length})</span>
        </button>
        <button
          type="button"
          onClick={() => switchTab('bio')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'bio'
              ? 'bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <UserRound className="w-4 h-4" />
          <span>السيرة الذاتية</span>
        </button>
      </div>

      {/* 1. Quran Tafseer Tab (with Surah 1-114 Navigator) */}
      {activeTab === 'lessons' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#FBF8F1] dark:bg-[#0E1E24] border border-[#D4B46E]/30 px-4 py-3 text-xs text-[#4F4736] dark:text-[#D5CEB8] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              تغطية السور من المصادر الموثقة: تتوفر تسجيلات منفردة لـ <strong>٨٧ سورة</strong> (السور ١–٥٠ كاملة، والسور ٥١–٦٠ مقسّمة آيات، وسور جزء عمّ ٧٨–٨٩ و٩٦ و١٠٠–١٠١ و١٠٣–١١٤ مقسّمة آيات). السور الـ ٢٧ الباقية (٦١–٧٧، ٩٠–٩٥، ٩٧–٩٩، ١٠٢) متوفرة ضمن التسجيل المجمّع «من الصف إلى الناس».
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedSurah('all');
                }}
                placeholder="ابحث باسم السورة أو رقم الآية أو موضوع الدرس..."
                className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
              />
            </div>

            <select
              value={selectedSurah}
              onChange={(e) =>
                setSelectedSurah(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              aria-label="الانتقال إلى سورة"
              className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
            >
              <option value="all">جميع السور (١–١١٤)</option>
              {SURAHS.map((s) => (
                <option key={s.number} value={s.number}>
                  {s.number}. سورة {s.name} {groupedSurahSet.has(s.number) ? '(مجمّع)' : ''}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowSurahGrid((v) => !v)}
              className="px-4 py-2.5 rounded-xl border border-[#14533C]/25 dark:border-[#D4B46E]/35 bg-white dark:bg-[#0F1B20] text-xs font-semibold text-[#14533C] dark:text-[#E2C27A] hover:bg-[#14533C]/5 shrink-0"
            >
              {showSurahGrid ? 'إخفاء فهرس السور' : 'فهرس السور ١–١١٤'}
            </button>
          </div>

          {showSurahGrid && (
            <div className="rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-3 grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-1.5 max-h-60 overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  setSelectedSurah('all');
                  setShowSurahGrid(false);
                }}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border ${
                  selectedSurah === 'all'
                    ? 'bg-[#14533C] text-white border-[#14533C]'
                    : 'bg-[#F8F6F1] dark:bg-[#16272E] border-transparent'
                }`}
              >
                الكل
              </button>
              {SURAHS.map((s) => {
                const isGrouped = groupedSurahSet.has(s.number);
                return (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => {
                      setSelectedSurah(s.number);
                      setShowSurahGrid(false);
                    }}
                    title={isGrouped ? `${s.name} (ضمن التسجيل المجمّع)` : s.name}
                    className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border truncate ${
                      selectedSurah === s.number
                        ? 'bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24]'
                        : isGrouped
                          ? 'bg-amber-50/70 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/40'
                          : 'bg-[#F8F6F1] dark:bg-[#16272E] text-[#2C302C] dark:text-[#DCE1DD] border-transparent hover:border-[#14533C]/40'
                    }`}
                  >
                    {s.number}. {s.name}
                  </button>
                );
              })}
            </div>
          )}

          {selectedSurah === 'all' && (
            <div className="flex flex-wrap gap-2">
              {SHAARAWI_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                    category === cat.id
                      ? 'bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]'
                      : 'bg-white dark:bg-[#0F1B20] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}

          {renderPaginatedList(filteredTafseer, 'لا توجد حلقات تفسير مطابقة لاختيارك.')}
        </div>
      )}

      {/* 2. Lectures & Series Tab */}
      {activeTab === 'lectures' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في الدروس والمحاضرات والسلاسل..."
              className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSeries('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                selectedSeries === 'all'
                  ? 'bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]'
                  : 'bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12'
              }`}
            >
              جميع السلاسل ({SHAARAWI_LECTURES.length})
            </button>
            {lectureSeriesMeta.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSelectedSeries(s.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                  selectedSeries === s.key
                    ? 'bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]'
                    : 'bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40'
                }`}
              >
                {s.title} ({s.count})
              </button>
            ))}
          </div>

          {lectureOccasions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-[#6B6E68] dark:text-[#9CA5A0] ml-1">تصفية بالمناسبة:</span>
              <button
                type="button"
                onClick={() => setSelectedOccasion('all')}
                className={`px-2.5 py-1 rounded-lg border ${
                  selectedOccasion === 'all'
                    ? 'bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold'
                    : 'bg-transparent border-[#181A18]/12 dark:border-white/12'
                }`}
              >
                الكل
              </button>
              {lectureOccasions.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setSelectedOccasion(occ)}
                  className={`px-2.5 py-1 rounded-lg border ${
                    selectedOccasion === occ
                      ? 'bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold'
                      : 'bg-transparent border-[#181A18]/12 dark:border-white/12'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          )}

          {renderPaginatedList(filteredLectures, 'لا توجد دروس أو محاضرات مطابقة لبحثك.')}
        </div>
      )}

      {/* 3. Khawatir & Reflections Tab */}
      {activeTab === 'khawatir' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في الخواطر والتأملات والمناسبات..."
              className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSeries('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                selectedSeries === 'all'
                  ? 'bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]'
                  : 'bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12'
              }`}
            >
              جميع الخواطر ({SHAARAWI_KHAWATIR.length})
            </button>
            {khawatirSeriesMeta.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSelectedSeries(s.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                  selectedSeries === s.key
                    ? 'bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]'
                    : 'bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40'
                }`}
              >
                {s.title} ({s.count})
              </button>
            ))}
          </div>

          {khawatirOccasions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-[#6B6E68] dark:text-[#9CA5A0] ml-1">تصفية بالمناسبة:</span>
              <button
                type="button"
                onClick={() => setSelectedOccasion('all')}
                className={`px-2.5 py-1 rounded-lg border ${
                  selectedOccasion === 'all'
                    ? 'bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold'
                    : 'bg-transparent border-[#181A18]/12 dark:border-white/12'
                }`}
              >
                الكل
              </button>
              {khawatirOccasions.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setSelectedOccasion(occ)}
                  className={`px-2.5 py-1 rounded-lg border ${
                    selectedOccasion === occ
                      ? 'bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold'
                      : 'bg-transparent border-[#181A18]/12 dark:border-white/12'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          )}

          {renderPaginatedList(filteredKhawatir, 'لا توجد خواطر أو تأملات مطابقة لبحثك.')}
        </div>
      )}

      {/* 4. Duas Tab (Search + Copy + Share + Listen + Fav + Offline) */}
      {activeTab === 'duas' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في أدعية الشيخ الشعراوي..."
              className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
            />
          </div>

          {renderPaginatedList(filteredDuas, 'لا توجد أدعية مطابقة لبحثك.', true)}
        </div>
      )}

      {/* 5. Favorites Tab */}
      {activeTab === 'favorites' &&
        renderPaginatedList(
          favoriteTracks,
          'لم تضف أي درس أو دعاء إلى المفضلة بعد. اضغط على أيقونة القلب لحفظه هنا.',
          true
        )}

      {/* 6. Offline Tab */}
      {activeTab === 'offline' &&
        renderPaginatedList(
          offlineTracks,
          'لا توجد تسجيلات محفوظة للاستماع دون إنترنت بعد. اضغط على أيقونة التنزيل بجانب أي مقطع لحفظه.',
          true
        )}

      {/* 7. Bio Tab */}
      {activeTab === 'bio' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#14533C] dark:text-[#E2C27A]">نبذة عن إمام الدعاة</h2>
            <p className="text-sm leading-loose text-[#2C302C] dark:text-[#DCE1DD]">
              {SHAARAWI_BIO.summary}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#14533C] dark:text-[#E2C27A]">محطات مضيئة في حياته</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SHAARAWI_BIO.milestones.map((m) => (
                <div
                  key={m.year}
                  className="rounded-xl bg-[#F8F6F1] dark:bg-[#15252B] border border-[#181A18]/8 dark:border-white/8 p-3.5 space-y-1"
                >
                  <span className="inline-block text-xs font-bold text-[#9A7B3E] dark:text-[#E2C27A]">
                    {m.year}
                  </span>
                  <h3 className="text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]">{m.title}</h3>
                  <p className="text-xs leading-relaxed text-[#575A55] dark:text-[#A5B0AA]">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 space-y-3">
              <h2 className="text-base font-bold text-[#14533C] dark:text-[#E2C27A]">أبرز مؤلفاته وأعماله</h2>
              <ul className="space-y-2 text-sm text-[#2C302C] dark:text-[#DCE1DD] list-disc pr-5">
                {SHAARAWI_BIO.works.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 space-y-3">
              <h2 className="text-base font-bold text-[#14533C] dark:text-[#E2C27A] inline-flex items-center gap-1.5">
                <Quote className="w-4 h-4" />
                من درر أقواله
              </h2>
              <div className="space-y-2.5">
                {SHAARAWI_BIO.quotes.map((q) => (
                  <blockquote
                    key={q}
                    className="rounded-xl bg-[#F8F6F1] dark:bg-[#15252B] border-r-2 border-[#D4B46E] px-3 py-2 text-xs sm:text-sm leading-relaxed text-[#2C302C] dark:text-[#DCE1DD]"
                  >
                    {q}
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Docked Player Bar */}
      {currentTrack && (
        <div className="fixed bottom-4 left-4 right-4 max-w-2xl mx-auto z-40 rounded-2xl bg-[#0B1C24] text-white border border-[#E2C27A]/45 shadow-2xl p-3.5 space-y-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handlePlayTrack(currentTrack)}
              className="w-10 h-10 rounded-xl bg-[#E2C27A] text-[#0B1C24] flex items-center justify-center shrink-0"
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 translate-x-[-1px]" />
              )}
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-semibold truncate">{currentTrack.title}</p>
              <p className="text-[11px] text-white/75 truncate">
                {errorMsg || `${formatShaarawiDuration(currentTime)} / ${formatShaarawiDuration(duration)}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center shrink-0"
              aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleClosePlayer}
              className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center shrink-0"
              aria-label="إغلاق المشغل"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {duration > 0 && !errorMsg && (
            <input
              type="range"
              min={0}
              max={duration}
              value={Math.min(currentTime, duration)}
              onChange={(e) => {
                const next = Number(e.target.value);
                if (audioRef.current && Number.isFinite(next)) {
                  audioRef.current.currentTime = next;
                  setCurrentTime(next);
                }
              }}
              className="w-full accent-[#E2C27A] h-1.5 cursor-pointer"
              aria-label="شريط التقدم"
            />
          )}
        </div>
      )}
    </section>
  );
}
