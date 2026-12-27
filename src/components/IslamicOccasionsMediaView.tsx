import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Film,
  Heart,
  Loader2,
  Play,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  ISLAMIC_OCCASION_MEDIA,
  OCCASION_MEDIA_CATEGORIES,
  type IslamicMediaItem,
  type OccasionMediaCategoryId,
} from '../data/islamicOccasionsMediaData';
import {
  downloadMediaOffline,
  formatBytesAr,
  getOfflineMediaBlobUrl,
  listOfflineMediaMap,
  loadFavorites,
  removeOfflineMedia,
  toggleFavoriteId,
  triggerBrowserSaveFile,
  type MediaDownloadProgress,
  type OfflineMediaRecord,
} from '../utils/offlineMediaManager';

const PAGE_SIZE = 24;

function SilentMotionPreview({ item, src }: { item: IslamicMediaItem; src: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    let rafId = 0;
    const start = performance.now();

    const particles = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 47) % 100,
      y: (i * 73) % 100,
      r: 1.5 + (i % 3),
      s: 0.25 + (i % 5) * 0.12,
    }));

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#0C231B';
      ctx.fillRect(0, 0, w, h);

      if (img.complete && img.naturalWidth > 0) {
        const scale = 1.05 + Math.sin(t * 0.4) * 0.05;
        const dx = Math.sin(t * 0.28) * 14;
        const dy = Math.cos(t * 0.22) * 8;
        const dw = w * scale;
        const dh = h * scale;
        ctx.drawImage(img, (w - dw) / 2 + dx, (h - dh) / 2 + dy, dw, dh);
      }

      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(6, 22, 16, 0.25)');
      grad.addColorStop(1, 'rgba(6, 22, 16, 0.72)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Gentle silent golden light dust particles (no music)
      for (const p of particles) {
        const px = ((p.x + t * p.s * 3) % 100) * (w / 100);
        const py = ((100 + p.y - t * p.s * 7) % 100) * (h / 100);
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(242, 214, 139, 0.55)';
        ctx.fill();
      }

      ctx.fillStyle = '#F6E2A6';
      ctx.font = 'bold 26px "IBM Plex Sans Arabic", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.title, w / 2, h - 42);

      rafId = requestAnimationFrame(draw);
    };

    img.src = src;
    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [item.title, src]);

  const handleRecordWebm = () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined') return;
    try {
      const stream = canvas.captureStream(24);
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const chunks: BlobPart[] = [];
      setRecording(true);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        triggerBrowserSaveFile(url, `${item.id}-silent.webm`);
        window.setTimeout(() => URL.revokeObjectURL(url), 2500);
        setRecording(false);
      };
      recorder.start();
      window.setTimeout(() => recorder.stop(), 5000);
    } catch {
      setRecording(false);
    }
  };

  return (
    <div className="space-y-3">
      <canvas
        ref={canvasRef}
        width={960}
        height={540}
        className="w-full rounded-xl bg-[#0C231B]"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/80">
        <span>مقطع مرئي صامت بدون موسيقى (حركة هادئة)</span>
        {typeof MediaRecorder !== 'undefined' && (
          <button
            type="button"
            disabled={recording}
            onClick={handleRecordWebm}
            className="px-3 py-1.5 rounded-lg bg-[#E2C27A] text-[#0E241C] font-bold disabled:opacity-60"
          >
            {recording ? 'جارٍ تسجيل ٥ ثوانٍ...' : 'تنزيل فيديو صامت (WebM)'}
          </button>
        )}
      </div>
    </div>
  );
}

export function IslamicOccasionsMediaView() {
  const [category, setCategory] = useState<OccasionMediaCategoryId | 'all' | 'motion' | 'favorites' | 'offline'>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites('occasion'));
  const [offlineMap, setOfflineMap] = useState<Record<string, OfflineMediaRecord>>({});
  const [blobUrls, setBlobUrls] = useState<Record<string, string>>({});
  const [progressMap, setProgressMap] = useState<Record<string, MediaDownloadProgress>>({});
  const [errorMap, setErrorMap] = useState<Record<string, string>>({});
  const [previewItem, setPreviewItem] = useState<IslamicMediaItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const abortRefs = useRef<Record<string, AbortController>>({});

  useEffect(() => {
    void listOfflineMediaMap('occasion').then(setOfflineMap);
    return () => {
      Object.values(abortRefs.current).forEach((c) => c.abort());
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const missing = Object.values(offlineMap).filter((rec) => !blobUrls[rec.id]);
    if (missing.length === 0) return;
    void (async () => {
      const next: Record<string, string> = {};
      for (const rec of missing.slice(0, 30)) {
        const b = await getOfflineMediaBlobUrl(rec.url);
        if (b && !cancelled) next[rec.id] = b;
      }
      if (!cancelled && Object.keys(next).length > 0) {
        setBlobUrls((prev) => ({ ...prev, ...next }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [offlineMap, blobUrls]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const favSet = new Set(favorites);
    return ISLAMIC_OCCASION_MEDIA.filter((item) => {
      if (category === 'motion' && item.kind !== 'motion') return false;
      if (category === 'favorites' && !favSet.has(item.id)) return false;
      if (category === 'offline' && !offlineMap[item.id]) return false;
      if (
        category !== 'all' &&
        category !== 'motion' &&
        category !== 'favorites' &&
        category !== 'offline' &&
        item.category !== category
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [category, query, favorites, offlineMap]);

  const visibleItems = filtered.slice(0, visibleCount);
  const offlineCount = Object.keys(offlineMap).length;
  const motionCount = ISLAMIC_OCCASION_MEDIA.filter((x) => x.kind === 'motion').length;

  const handleDownload = async (item: IslamicMediaItem) => {
    if (progressMap[item.id]) {
      abortRefs.current[item.id]?.abort();
      delete abortRefs.current[item.id];
      setProgressMap((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
      return;
    }

    const ctrl = new AbortController();
    abortRefs.current[item.id] = ctrl;
    setErrorMap((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
    setProgressMap((prev) => ({
      ...prev,
      [item.id]: { loadedBytes: 0, totalBytes: 0, percent: 5 },
    }));

    try {
      const rec = await downloadMediaOffline(
        {
          id: item.id,
          kind: 'occasion',
          title: item.title,
          subtitle: item.subtitle,
          category: item.category,
          url: item.thumbUrl,
          thumbUrl: item.thumbUrl,
          defaultMimeType: 'image/jpeg',
          license: item.license,
          artist: item.artist,
        },
        (p) => setProgressMap((prev) => ({ ...prev, [item.id]: p })),
        ctrl.signal
      );
      setOfflineMap((prev) => ({ ...prev, [item.id]: rec }));
      const bUrl = await getOfflineMediaBlobUrl(rec.url);
      if (bUrl) setBlobUrls((prev) => ({ ...prev, [item.id]: bUrl }));
      showToast(`تم حفظ «${item.title}» للعمل دون إنترنت.`);
    } catch (err) {
      if (!ctrl.signal.aborted) {
        setErrorMap((prev) => ({
          ...prev,
          [item.id]: err instanceof Error ? err.message : 'تعذّر التنزيل.',
        }));
      }
    } finally {
      delete abortRefs.current[item.id];
      setProgressMap((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    }
  };

  const handleDeleteOffline = async (item: IslamicMediaItem) => {
    const rec = offlineMap[item.id];
    if (!rec) return;
    await removeOfflineMedia(rec);
    if (blobUrls[item.id]) {
      URL.revokeObjectURL(blobUrls[item.id]);
      setBlobUrls((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    }
    setOfflineMap((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
    showToast('تم حذف النسخة المحفوظة.');
  };

  const handleSaveToDevice = async (item: IslamicMediaItem) => {
    const cached = blobUrls[item.id];
    if (cached) {
      triggerBrowserSaveFile(cached, `${item.id}.jpg`);
      return;
    }
    try {
      const res = await fetch(item.thumbUrl, { mode: 'cors' });
      const blob = await res.blob();
      const tmp = URL.createObjectURL(blob);
      triggerBrowserSaveFile(tmp, `${item.id}.jpg`);
      window.setTimeout(() => URL.revokeObjectURL(tmp), 2000);
    } catch {
      showToast('تعذّر حفظ الملف — تأكد من الاتصال بالإنترنت.');
    }
  };

  return (
    <section className="max-w-6xl mx-auto space-y-6 pb-10">
      <header className="rounded-3xl bg-gradient-to-l from-[#0B261E] via-[#14533C] to-[#1E6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]">
          <Film className="w-4 h-4" />
          <span>محتوى مرخّص · بدون موسيقى · تشغيل وتنزيل دون إنترنت</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">مكتبة المناسبات الإسلامية (١٢٠)</h1>
        <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl">
          ١٢٠ مادة مرئية حقيقية ومختلفة تغطي رمضان، ليلة القدر، عيد الفطر، عيد الأضحى، يوم عرفة، العشر من ذي الحجة، المولد النبوي، الهجرة، الإسراء والمعراج، يوم الجمعة، والمناسبات الأخرى — تتضمن صورًا ومشاهد مرئية متحركة صامتة (بدون موسيقى).
        </p>
        <div className="flex flex-wrap gap-2 text-xs pt-1">
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums">
            {ISLAMIC_OCCASION_MEDIA.length} مادة مختلفة
          </span>
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums">
            {motionCount} مقاطع متحركة صامتة
          </span>
          <span className="px-3 py-1 rounded-full bg-[#E2C27A]/25 border border-[#E2C27A]/40 text-[#FCE7B2] tabular-nums">
            {offlineCount} محفوظة بدون نت
          </span>
        </div>
      </header>

      {toast && (
        <div className="rounded-xl bg-[#14533C]/10 dark:bg-[#2F8B69]/20 border border-[#14533C]/30 px-4 py-2.5 text-xs font-medium text-[#14533C] dark:text-[#84D4B5]">
          {toast}
        </div>
      )}

      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="ابحث حسب المناسبة (رمضان، عرفة، عيد...)"
            className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/35"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {OCCASION_MEDIA_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                category === cat.id
                  ? 'bg-[#14533C] text-white border-[#14533C]'
                  : 'bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setCategory('motion');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1 ${
              category === 'motion'
                ? 'bg-[#14533C] text-white border-[#14533C]'
                : 'bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>متحركة ({motionCount})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCategory('favorites');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1 ${
              category === 'favorites'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>المفضلة ({favorites.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCategory('offline');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1 ${
              category === 'offline'
                ? 'bg-[#9A7B3E] text-white border-[#9A7B3E]'
                : 'bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>دون إنترنت ({offlineCount})</span>
          </button>
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-10 text-center text-sm text-[#6B6E68]">
          لا توجد مواد مطابقة لبحثك.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleItems.map((item) => {
            const imgSrc = blobUrls[item.id] || item.thumbUrl;
            const isFav = favorites.includes(item.id);
            const isOffline = Boolean(offlineMap[item.id]);
            const prog = progressMap[item.id];
            const err = errorMap[item.id];

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className="relative aspect-[16/10] bg-[#16211C] overflow-hidden text-right group"
                >
                  <img
                    src={imgSrc}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.kind === 'motion' && (
                    <span className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-[#E2C27A]/95 text-[#0E241C] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 translate-x-[-1px]" />
                      </span>
                    </span>
                  )}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {item.kind === 'motion' && (
                      <span className="px-2 py-0.5 rounded-md bg-[#0E241C]/85 text-[#F4D996] text-[10px] font-bold">
                        متحرك صامت
                      </span>
                    )}
                    {isOffline && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-700/90 text-white text-[10px] font-bold">
                        محفوظة
                      </span>
                    )}
                  </div>
                </button>

                <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#181A18] dark:text-[#F2EFE9] leading-snug">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setFavorites(toggleFavoriteId('occasion', item.id))}
                        aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                        className={`shrink-0 p-1.5 rounded-lg transition-colors ${
                          isFav
                            ? 'text-rose-600 bg-rose-50 dark:bg-rose-950/30'
                            : 'text-[#6B6E68] hover:bg-[#EFECE5] dark:hover:bg-white/10'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] truncate mt-0.5">
                      {item.license} · {item.artist}
                    </p>
                  </div>

                  {prog && (
                    <div className="space-y-1">
                      <div className="h-1.5 rounded-full bg-[#EFECE5] dark:bg-white/10 overflow-hidden">
                        <div className="h-full bg-[#14533C] dark:bg-[#66C7A3] transition-all" style={{ width: `${prog.percent}%` }} />
                      </div>
                      <p className="text-[10px] text-[#6B6E68] tabular-nums">جارٍ التنزيل... {prog.percent}%</p>
                    </div>
                  )}

                  {err && <p className="text-[11px] text-rose-600 dark:text-rose-300">{err}</p>}

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="flex-1 px-3 py-1.5 rounded-xl bg-[#14533C] text-white text-xs font-semibold hover:bg-[#0f422f]"
                    >
                      {item.kind === 'motion' ? 'تشغيل ومعاينة' : 'معاينة'}
                    </button>

                    {isOffline ? (
                      <button
                        type="button"
                        onClick={() => void handleDeleteOffline(item)}
                        title="حذف النسخة المحفوظة"
                        className="px-2.5 py-1.5 rounded-xl border border-rose-300 dark:border-rose-700/50 text-rose-600 dark:text-rose-300 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void handleDownload(item)}
                        title="حفظ للاستخدام دون إنترنت"
                        className="px-2.5 py-1.5 rounded-xl border border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/10 text-xs inline-flex items-center gap-1"
                      >
                        {prog ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                        <span className="hidden sm:inline">{prog ? 'إلغاء' : 'حفظ'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="px-6 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#14533C]/35 text-[#14533C] dark:text-[#66C7A3] text-sm font-semibold hover:bg-[#14533C] hover:text-white transition-colors"
          >
            عرض المزيد ({filtered.length - visibleCount} متبقية)
          </button>
        </div>
      )}

      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-[#101916] text-white border border-white/15 overflow-hidden shadow-2xl p-4 sm:p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base font-bold">{previewItem.title}</h3>
                <p className="text-xs text-white/75 truncate">
                  {previewItem.subtitle} · {previewItem.license} · {previewItem.artist}
                  {offlineMap[previewItem.id] ? ` · ${formatBytesAr(offlineMap[previewItem.id].sizeBytes)}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="إغلاق المعاينة"
                className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {previewItem.kind === 'motion' ? (
              <SilentMotionPreview
                item={previewItem}
                src={blobUrls[previewItem.id] || previewItem.thumbUrl}
              />
            ) : (
              <img
                src={blobUrls[previewItem.id] || previewItem.thumbUrl}
                alt={previewItem.title}
                className="w-full max-h-[60vh] object-contain rounded-xl bg-black mx-auto"
              />
            )}

            <div className="flex flex-wrap gap-2 justify-end">
              <button
                type="button"
                onClick={() => void handleSaveToDevice(previewItem)}
                className="px-4 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>تنزيل الصورة للجهاز</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
