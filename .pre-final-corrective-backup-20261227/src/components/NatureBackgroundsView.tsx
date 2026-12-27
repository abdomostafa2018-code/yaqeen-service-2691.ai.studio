import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Download,
  Heart,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  NATURE_BACKGROUNDS,
  NATURE_CATEGORIES,
  type NatureBackgroundItem,
  type NatureCategoryId,
} from '../data/natureBackgroundsData';
import {
  downloadMediaOffline,
  formatBytesAr,
  getOfflineMediaBlobUrl,
  getSelectedNatureBg,
  listOfflineMediaMap,
  loadFavorites,
  removeOfflineMedia,
  setSelectedNatureBg,
  toggleFavoriteId,
  triggerBrowserSaveFile,
  type MediaDownloadProgress,
  type OfflineMediaRecord,
  type SelectedNatureBg,
} from '../utils/offlineMediaManager';

const PAGE_SIZE = 24;

export function NatureBackgroundsView() {
  const [category, setCategory] = useState<NatureCategoryId | 'all' | 'favorites' | 'offline'>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites('nature'));
  const [offlineMap, setOfflineMap] = useState<Record<string, OfflineMediaRecord>>({});
  const [blobUrls, setBlobUrls] = useState<Record<string, string>>({});
  const [progressMap, setProgressMap] = useState<Record<string, MediaDownloadProgress>>({});
  const [errorMap, setErrorMap] = useState<Record<string, string>>({});
  const [activeBg, setActiveBg] = useState<SelectedNatureBg | null>(() => getSelectedNatureBg());
  const [previewItem, setPreviewItem] = useState<NatureBackgroundItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const abortRefs = useRef<Record<string, AbortController>>({});

  const refreshOffline = async () => {
    const map = await listOfflineMediaMap('nature');
    setOfflineMap(map);
  };

  useEffect(() => {
    void refreshOffline();
    return () => {
      Object.values(abortRefs.current).forEach((c) => c.abort());
    };
  }, []);

  // Lazily hydrate blob URLs for downloaded items so they work 100% offline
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
    return NATURE_BACKGROUNDS.filter((item) => {
      if (category === 'favorites' && !favSet.has(item.id)) return false;
      if (category === 'offline' && !offlineMap[item.id]) return false;
      if (category !== 'all' && category !== 'favorites' && category !== 'offline' && item.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.artist.toLowerCase().includes(q)
      );
    });
  }, [category, query, favorites, offlineMap]);

  const visibleItems = filtered.slice(0, visibleCount);

  const handleToggleFav = (id: string) => {
    setFavorites(toggleFavoriteId('nature', id));
  };

  const handleDownload = async (item: NatureBackgroundItem) => {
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
          kind: 'nature',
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
      if (bUrl) {
        setBlobUrls((prev) => ({ ...prev, [item.id]: bUrl }));
      }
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

  const handleDeleteOffline = async (item: NatureBackgroundItem) => {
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

  const handleApplyBg = (item: NatureBackgroundItem) => {
    const sel: SelectedNatureBg = {
      id: item.id,
      title: item.title,
      thumbUrl: blobUrls[item.id] || item.thumbUrl,
      fullUrl: blobUrls[item.id] || item.thumbUrl,
    };
    setSelectedNatureBg(sel);
    setActiveBg(sel);
    showToast(`تم تطبيق «${item.title}» وحفظ الاختيار.`);
  };

  const handleResetBg = () => {
    setSelectedNatureBg(null);
    setActiveBg(null);
    showToast('تمت استعادة المظهر الافتراضي.');
  };

  const handleSaveToDevice = async (item: NatureBackgroundItem) => {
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
      showToast('تعذّر حفظ الصورة — تأكد من الاتصال بالإنترنت.');
    }
  };

  const offlineCount = Object.keys(offlineMap).length;

  return (
    <section className="max-w-6xl mx-auto space-y-6 pb-10">
      <header className="rounded-3xl bg-gradient-to-l from-[#0C2F23] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]">
          <ImageIcon className="w-4 h-4" />
          <span>صور طبيعية مرخّصة ومميزة · تحميل تدريجي ودعم كامل دون إنترنت</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">مكتبة الخلفيات الطبيعية (١٢٠)</h1>
        <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl">
          ١٢٠ خلفية طبيعية مختلفة تماماً (بحار، حدائق، جبال، أنهار وشلالات، بحيرات، غابات، سماء وسحب، مناظر طبيعية) منتقاة من Wikimedia Commons برخص حرة (CC / Public Domain) بدون تكرار.
        </p>
        <div className="flex flex-wrap gap-2 text-xs pt-1">
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums">
            {NATURE_BACKGROUNDS.length} صورة مختلفة
          </span>
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums">
            {favorites.length} في المفضلة
          </span>
          <span className="px-3 py-1 rounded-full bg-[#E2C27A]/25 border border-[#E2C27A]/40 text-[#FCE7B2] tabular-nums">
            {offlineCount} محفوظة بدون نت
          </span>
        </div>
      </header>

      {activeBg && (
        <div className="rounded-2xl bg-[#FBF6EA] dark:bg-[#16211C] border border-[#C9B382]/45 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={activeBg.thumbUrl}
              alt={activeBg.title}
              className="w-12 h-9 rounded-lg object-cover border border-[#181A18]/10 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#9A7B3E] dark:text-[#E2C27A]">الخلفية المختارة حالياً</p>
              <p className="text-xs sm:text-sm font-bold text-[#181A18] dark:text-[#F2EFE9] truncate">{activeBg.title}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResetBg}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 text-xs font-semibold hover:bg-white dark:hover:bg-white/10"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إلغاء الخلفية</span>
          </button>
        </div>
      )}

      {toast && (
        <div className="rounded-xl bg-[#14533C]/10 dark:bg-[#2F8B69]/20 border border-[#14533C]/30 px-4 py-2.5 text-xs font-medium text-[#14533C] dark:text-[#84D4B5]">
          {toast}
        </div>
      )}

      {/* Search & Categories */}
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
            placeholder="ابحث في الخلفيات الطبيعية..."
            className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/35"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {NATURE_CATEGORIES.map((cat) => (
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

      {/* Grid */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-10 text-center text-sm text-[#6B6E68]">
          لا توجد خلفيات مطابقة لهذا التصنيف أو البحث.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleItems.map((item) => {
            const imgSrc = blobUrls[item.id] || item.thumbUrl;
            const isFav = favorites.includes(item.id);
            const isOffline = Boolean(offlineMap[item.id]);
            const isApplied = activeBg?.id === item.id;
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
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {isOffline && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-700/90 text-white text-[10px] font-bold">
                        محفوظة
                      </span>
                    )}
                    {isApplied && (
                      <span className="px-2 py-0.5 rounded-md bg-[#E2C27A] text-[#0E241C] text-[10px] font-bold">
                        مُطبّقة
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
                        onClick={() => handleToggleFav(item.id)}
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
                      <p className="text-[10px] text-[#6B6E68] tabular-nums">
                        جارٍ التنزيل... {prog.percent}%
                      </p>
                    </div>
                  )}

                  {err && <p className="text-[11px] text-rose-600 dark:text-rose-300">{err}</p>}

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleApplyBg(item)}
                      className={`flex-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1 ${
                        isApplied
                          ? 'bg-[#E2C27A] text-[#0E241C]'
                          : 'bg-[#14533C] text-white hover:bg-[#0f422f]'
                      }`}
                    >
                      {isApplied ? <Check className="w-3.5 h-3.5" /> : null}
                      <span>{isApplied ? 'مُطبّقة' : 'تطبيق'}</span>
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
                        title="تنزيل للاستخدام دون إنترنت"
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

      {/* Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-[#101916] text-white border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black">
              <img
                src={blobUrls[previewItem.id] || previewItem.thumbUrl}
                alt={previewItem.title}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="إغلاق المعاينة"
                className="absolute top-3 left-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base font-bold truncate">{previewItem.title}</h3>
                <p className="text-xs text-white/75 truncate">
                  {previewItem.subtitle} · {previewItem.license} · {previewItem.artist}
                  {offlineMap[previewItem.id] ? ` · ${formatBytesAr(offlineMap[previewItem.id].sizeBytes)}` : ''}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleApplyBg(previewItem)}
                  className="px-4 py-2 rounded-xl bg-[#E2C27A] text-[#0E241C] text-xs font-bold"
                >
                  تطبيق وحفظ
                </button>
                <button
                  type="button"
                  onClick={() => void handleSaveToDevice(previewItem)}
                  className="px-4 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تنزيل للجهاز</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
