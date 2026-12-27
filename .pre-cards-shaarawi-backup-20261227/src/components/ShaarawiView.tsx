import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Download,
  Heart,
  HeartHandshake,
  Loader2,
  Pause,
  Play,
  Quote,
  RefreshCw,
  Search,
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
  SHAARAWI_BIO,
  SHAARAWI_CATEGORIES,
  SHAARAWI_DUAS,
  SHAARAWI_LESSONS,
  type ShaarawiAudioTrack,
  type ShaarawiCategoryId,
} from '../data/shaarawiData';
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

type ShaarawiTab = 'lessons' | 'duas' | 'favorites' | 'offline' | 'bio';

const SOURCE_ID = 'shaarawi';
const LOAD_TIMEOUT_MS = 6500;
const POSITIONS_KEY = 'yaqeen_shaarawi_positions_v1';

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
  const [query, setQuery] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const abortRefs = useRef<Record<string, AbortController>>({});
  const lastSavedPosRef = useRef<number>(0);
  const attemptRef = useRef<{ trackId: string; candidates: string[]; idx: number; id: number; seekTo?: number } | null>(null);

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
            // ignore seek error before metadata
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
    setDlProgress((prev) => ({ ...prev, [track.id]: { loadedBytes: 0, totalBytes: track.sizeBytes || 0, percent: 2 } }));

    try {
      const rec = await downloadMediaOffline(
        {
          id: track.id,
          kind: 'shaarawi',
          title: track.title,
          subtitle: track.subtitle,
          category: track.category,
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

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHAARAWI_LESSONS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const filteredDuas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHAARAWI_DUAS;
    return SHAARAWI_DUAS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const allTracks = useMemo(() => [...SHAARAWI_LESSONS, ...SHAARAWI_DUAS], []);

  const favoriteTracks = useMemo(() => {
    const favSet = new Set(favorites);
    return allTracks.filter((t) => favSet.has(t.id));
  }, [allTracks, favorites]);

  const offlineTracks = useMemo(() => {
    return allTracks.filter((t) => Boolean(offlineMap[t.id]));
  }, [allTracks, offlineMap]);

  const renderTrackCard = (track: ShaarawiAudioTrack) => {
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
            ? 'bg-[#14533C]/10 dark:bg-[#1E3B30]/70 border-[#14533C]/40 dark:border-[#66C7A3]/45'
            : 'bg-white dark:bg-[#111B17] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/30'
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
              <span>المدة: {formatShaarawiDuration(track.durationSec)}</span>
              {track.sizeBytes > 0 && <span>· {formatShaarawiSize(track.sizeBytes)}</span>}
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

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleFavorite(track.id)}
              aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors border ${
                isFav
                  ? 'text-rose-600 bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/40'
                  : 'text-[#6B6E68] border-[#181A18]/10 dark:border-white/10 hover:bg-[#EFECE5] dark:hover:bg-white/10'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
            </button>

            {isOffline ? (
              <button
                type="button"
                onClick={() => void handleRemoveOffline(track)}
                title="حذف من الجهاز"
                aria-label="حذف النسخة المحفوظة"
                className="w-9 h-9 rounded-xl border border-rose-200 dark:border-rose-800/40 text-rose-600 flex items-center justify-center hover:bg-rose-50 dark:hover:bg-rose-950/30"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleDownloadTrack(track)}
                title="تنزيل للاستماع دون إنترنت"
                aria-label={prog ? 'إلغاء التنزيل' : 'تنزيل دون إنترنت'}
                className="w-9 h-9 rounded-xl border border-[#14533C]/25 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center hover:bg-[#14533C]/10"
              >
                {prog ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => handlePlayTrack(track)}
              aria-label={playingNow ? `إيقاف ${track.title}` : `تشغيل ${track.title}`}
              className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                active
                  ? 'bg-[#14533C] text-white dark:bg-[#2F8B69]'
                  : 'bg-[#14533C]/10 text-[#14533C] dark:bg-[#66C7A3]/15 dark:text-[#66C7A3] hover:bg-[#14533C] hover:text-white'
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
              <div className="h-full bg-[#14533C] dark:bg-[#66C7A3] transition-all" style={{ width: `${prog.percent}%` }} />
            </div>
            <p className="text-[10px] text-[#6B6E68] tabular-nums">
              جارٍ التنزيل للاستماع دون إنترنت... {prog.percent}%
            </p>
          </div>
        )}

        {dlErr && (
          <p className="text-[11px] text-rose-600 dark:text-rose-300">{dlErr}</p>
        )}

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
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-[#0C2F23] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 shadow-lg border border-[#E2C27A]/30">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F3D999]">
            <Sparkles className="w-4 h-4" />
            <span>{SHAARAWI_BIO.title}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
            {SHAARAWI_BIO.fullName}
          </h1>
          <p className="text-sm text-white/85 leading-relaxed">
            {SHAARAWI_BIO.years} · {SHAARAWI_BIO.birthplace}. مكتبة مرتّبة لخواطره الكاملة في تفسير القرآن الكريم وأدعيته الخاشعة وسيرته المباركة.
          </p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs text-white/90">
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/15">
              {SHAARAWI_LESSONS.length} درس وخواطر تفسير
            </span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/15">
              {SHAARAWI_DUAS.length} دعاء بصوته
            </span>
            <span className="px-3 py-1 rounded-full bg-[#E2C27A]/25 border border-[#E2C27A]/40 text-[#FCE7B2]">
              سيرة ونبذة كاملة
            </span>
          </div>
        </div>
      </header>

      {/* Main Tabs */}
      <div className="flex flex-wrap gap-2 bg-[#EFECE5] dark:bg-[#141E1A] p-1.5 rounded-2xl">
        <button
          type="button"
          onClick={() => {
            setActiveTab('lessons');
            setQuery('');
          }}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'lessons'
              ? 'bg-white dark:bg-[#1E2E28] text-[#14533C] dark:text-[#66C7A3] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>الدروس والتفسير ({SHAARAWI_LESSONS.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('duas');
            setQuery('');
          }}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'duas'
              ? 'bg-white dark:bg-[#1E2E28] text-[#14533C] dark:text-[#66C7A3] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>الأدعية ({SHAARAWI_DUAS.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('favorites')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'favorites'
              ? 'bg-white dark:bg-[#1E2E28] text-rose-600 shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>المفضلة ({favorites.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('offline')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'offline'
              ? 'bg-white dark:bg-[#1E2E28] text-[#9A7B3E] dark:text-[#E2C27A] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>بدون نت ({offlineTracks.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('bio')}
          className={`inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'bio'
              ? 'bg-white dark:bg-[#1E2E28] text-[#14533C] dark:text-[#66C7A3] shadow-sm'
              : 'text-[#575A55] dark:text-[#B4B9B3]'
          }`}
        >
          <UserRound className="w-4 h-4" />
          <span>السيرة الذاتية</span>
        </button>
      </div>

      {/* Lessons Tab */}
      {activeTab === 'lessons' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث باسم السورة أو موضوع الدرس..."
                className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#111B17] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {SHAARAWI_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  category === cat.id
                    ? 'bg-[#14533C] text-white border-[#14533C] dark:bg-[#2F8B69]'
                    : 'bg-white dark:bg-[#111B17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {filteredLessons.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-8 text-center text-sm text-[#6B6E68] dark:text-[#9CA5A0]">
              لا توجد دروس مطابقة لبحثك.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredLessons.map(renderTrackCard)}
            </div>
          )}
        </div>
      )}

      {/* Duas Tab */}
      {activeTab === 'duas' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في أدعية الشيخ الشعراوي..."
              className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#111B17] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredDuas.map(renderTrackCard)}
          </div>
        </div>
      )}

      {/* Favorites Tab */}
      {activeTab === 'favorites' && (
        <div className="space-y-4">
          {favoriteTracks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-8 text-center text-sm text-[#6B6E68] dark:text-[#9CA5A0]">
              لم تضف أي درس أو دعاء إلى المفضلة بعد. اضغط على أيقونة القلب لحفظه هنا.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {favoriteTracks.map(renderTrackCard)}
            </div>
          )}
        </div>
      )}

      {/* Offline Tab */}
      {activeTab === 'offline' && (
        <div className="space-y-4">
          {offlineTracks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-8 text-center text-sm text-[#6B6E68] dark:text-[#9CA5A0]">
              لا توجد تسجيلات محفوظة للاستماع دون إنترنت بعد. اضغط على أيقونة التنزيل بجانب أي مقطع لحفظه.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {offlineTracks.map(renderTrackCard)}
            </div>
          )}
        </div>
      )}

      {/* Bio Tab */}
      {activeTab === 'bio' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#111B17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#14533C] dark:text-[#66C7A3]">نبذة عن إمام الدعاة</h2>
            <p className="text-sm leading-loose text-[#2C302C] dark:text-[#DCE1DD]">
              {SHAARAWI_BIO.summary}
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#111B17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#14533C] dark:text-[#66C7A3]">محطات مضيئة في حياته</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SHAARAWI_BIO.milestones.map((m) => (
                <div
                  key={m.year}
                  className="rounded-xl bg-[#F8F6F1] dark:bg-[#16221D] border border-[#181A18]/8 dark:border-white/8 p-3.5 space-y-1"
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
            <div className="rounded-2xl bg-white dark:bg-[#111B17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3">
              <h2 className="text-base font-bold text-[#14533C] dark:text-[#66C7A3]">أبرز مؤلفاته وأعماله</h2>
              <ul className="space-y-2 text-sm text-[#2C302C] dark:text-[#DCE1DD] list-disc pr-5">
                {SHAARAWI_BIO.works.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#111B17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3">
              <h2 className="text-base font-bold text-[#14533C] dark:text-[#66C7A3] inline-flex items-center gap-1.5">
                <Quote className="w-4 h-4" />
                من درر أقواله
              </h2>
              <div className="space-y-2.5">
                {SHAARAWI_BIO.quotes.map((q) => (
                  <blockquote
                    key={q}
                    className="rounded-xl bg-[#F8F6F1] dark:bg-[#16221D] border-r-2 border-[#9A7B3E] px-3 py-2 text-xs sm:text-sm leading-relaxed text-[#2C302C] dark:text-[#DCE1DD]"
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
        <div className="fixed bottom-4 left-4 right-4 max-w-2xl mx-auto z-40 rounded-2xl bg-[#0E2E23] text-white border border-[#E2C27A]/40 shadow-2xl p-3.5 space-y-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handlePlayTrack(currentTrack)}
              className="w-10 h-10 rounded-xl bg-[#E2C27A] text-[#0E2E23] flex items-center justify-center shrink-0"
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
