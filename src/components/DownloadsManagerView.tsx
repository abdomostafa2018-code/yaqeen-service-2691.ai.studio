import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Film,
  HardDrive,
  Headphones,
  Image,
  RefreshCw,
  Trash2,
  UserRound,
} from 'lucide-react';
import {
  clearOfflineMediaByKind,
  formatBytesAr,
  listOfflineMedia,
  removeOfflineMedia,
  type OfflineMediaKind,
  type OfflineMediaRecord,
} from '../utils/offlineMediaManager';
import { listOfflineTawasheeh, type OfflineTrackMeta } from '../utils/tawasheehOffline';
import type { AppRoute } from '../types';

interface DownloadsManagerViewProps {
  onNavigate: (route: AppRoute) => void;
}

export function DownloadsManagerView({ onNavigate }: DownloadsManagerViewProps) {
  const [mediaRecords, setMediaRecords] = useState<OfflineMediaRecord[]>([]);
  const [tawasheehRecords, setTawasheehRecords] = useState<OfflineTrackMeta[]>([]);
  const [filter, setFilter] = useState<'all' | OfflineMediaKind | 'tawasheeh'>('all');
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    const [media, taw] = await Promise.all([
      listOfflineMedia(),
      listOfflineTawasheeh(),
    ]);
    setMediaRecords(media.sort((a, b) => b.downloadedAt - a.downloadedAt));
    setTawasheehRecords(Object.values(taw).sort((a, b) => b.downloadedAt - a.downloadedAt));
    setLoading(false);
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const stats = useMemo(() => {
    const nature = mediaRecords.filter((r) => r.kind === 'nature');
    const occasion = mediaRecords.filter((r) => r.kind === 'occasion');
    const shaarawi = mediaRecords.filter((r) => r.kind === 'shaarawi');
    const sum = (arr: { sizeBytes: number }[]) => arr.reduce((acc, x) => acc + (x.sizeBytes || 0), 0);
    return {
      natureCount: nature.length,
      natureBytes: sum(nature),
      occasionCount: occasion.length,
      occasionBytes: sum(occasion),
      shaarawiCount: shaarawi.length,
      shaarawiBytes: sum(shaarawi),
      tawasheehCount: tawasheehRecords.length,
      tawasheehBytes: sum(tawasheehRecords),
      totalBytes: sum(mediaRecords) + sum(tawasheehRecords),
      totalCount: mediaRecords.length + tawasheehRecords.length,
    };
  }, [mediaRecords, tawasheehRecords]);

  const handleDelete = async (rec: OfflineMediaRecord) => {
    await removeOfflineMedia(rec);
    await loadAll();
  };

  const handleClearKind = async (kind: OfflineMediaKind) => {
    await clearOfflineMediaByKind(kind);
    await loadAll();
  };

  const visibleMedia = useMemo(() => {
    if (filter === 'tawasheeh') return [];
    if (filter === 'all') return mediaRecords;
    return mediaRecords.filter((r) => r.kind === filter);
  }, [mediaRecords, filter]);

  return (
    <section className="max-w-6xl mx-auto space-y-6 pb-10">
      <header className="rounded-3xl bg-gradient-to-l from-[#0C2F23] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/30 shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]">
            <HardDrive className="w-4 h-4" />
            <span>مدير الملفات المحفوظة للعمل دون إنترنت</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">مدير التنزيلات</h1>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            استعرض كل الخلفيات الطبيعية، ومواد المناسبات الإسلامية، ودروس وأدعية الشيخ الشعراوي، والتواشيح المحفوظة فعلياً على جهازك للاستخدام دون إنترنت.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadAll()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-semibold hover:bg-white/25"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>تحديث</span>
        </button>
      </header>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'إجمالي المحفوظ', value: `${stats.totalCount} ملف`, sub: formatBytesAr(stats.totalBytes), icon: Download, target: 'nature-library' as AppRoute },
          { label: 'الخلفيات الطبيعية', value: `${stats.natureCount} صورة`, sub: formatBytesAr(stats.natureBytes), icon: Image, target: 'nature-library' as AppRoute },
          { label: 'المناسبات الإسلامية', value: `${stats.occasionCount} مادة`, sub: formatBytesAr(stats.occasionBytes), icon: Film, target: 'occasions-media' as AppRoute },
          { label: 'الشعراوي والتواشيح', value: `${stats.shaarawiCount + stats.tawasheehCount} مقطع`, sub: formatBytesAr(stats.shaarawiBytes + stats.tawasheehBytes), icon: Headphones, target: 'shaarawi' as AppRoute },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.target)}
              className="text-right rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 hover:border-[#14533C]/40 transition-colors"
            >
              <Icon className="w-5 h-5 text-[#14533C] dark:text-[#66C7A3]" />
              <p className="text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-2">{card.label}</p>
              <p className="text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] tabular-nums">{card.value}</p>
              <p className="text-[11px] text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums">{card.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: 'الكل' },
              { id: 'nature', label: `خلفيات طبيعية (${stats.natureCount})` },
              { id: 'occasion', label: `مناسبات إسلامية (${stats.occasionCount})` },
              { id: 'shaarawi', label: `الشيخ الشعراوي (${stats.shaarawiCount})` },
              { id: 'tawasheeh', label: `تواشيح (${stats.tawasheehCount})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                filter === f.id
                  ? 'bg-[#14533C] text-white border-[#14533C]'
                  : 'bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {(filter === 'nature' || filter === 'occasion' || filter === 'shaarawi') && visibleMedia.length > 0 && (
          <button
            type="button"
            onClick={() => void handleClearKind(filter)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-300 dark:border-rose-700/50 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/30"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>حذف ملفات هذا القسم</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#181A18]/10 dark:border-white/10 p-10 text-center text-sm text-[#6B6E68]">
          جارٍ قراءة الملفات المحفوظة...
        </div>
      ) : visibleMedia.length === 0 && (filter !== 'all' && filter !== 'tawasheeh' || tawasheehRecords.length === 0) ? (
        <div className="rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-10 text-center space-y-3">
          <p className="text-sm text-[#5E625D] dark:text-[#A5AEA8]">
            لا توجد ملفات محفوظة في هذا التصنيف حتى الآن.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => onNavigate('nature-library')} className="px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-semibold">
              مكتبة الخلفيات الطبيعية
            </button>
            <button type="button" onClick={() => onNavigate('occasions-media')} className="px-4 py-2 rounded-xl border border-[#14533C]/40 text-[#14533C] dark:text-[#66C7A3] text-xs font-semibold">
              مكتبة المناسبات الإسلامية
            </button>
            <button type="button" onClick={() => onNavigate('shaarawi')} className="px-4 py-2 rounded-xl border border-[#14533C]/40 text-[#14533C] dark:text-[#66C7A3] text-xs font-semibold">
              قسم الشيخ الشعراوي
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visibleMedia.map((rec) => (
            <div
              key={rec.id}
              className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center shrink-0">
                  {rec.kind === 'nature' ? <Image className="w-5 h-5" /> : rec.kind === 'occasion' ? <Film className="w-5 h-5" /> : <UserRound className="w-5 h-5" />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] truncate">{rec.title}</p>
                  <p className="text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>محفوظ دون إنترنت · {formatBytesAr(rec.sizeBytes)}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      rec.kind === 'nature'
                        ? 'nature-library'
                        : rec.kind === 'occasion'
                        ? 'occasions-media'
                        : 'shaarawi'
                    )
                  }
                  className="px-3 py-1.5 rounded-lg bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3] text-xs font-semibold"
                >
                  فتح
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(rec)}
                  aria-label={`حذف ${rec.title}`}
                  className="w-8 h-8 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {(filter === 'all' || filter === 'tawasheeh') &&
            tawasheehRecords.map((t) => (
              <div
                key={`taw-${t.id}`}
                className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#9A7B3E]/15 text-[#9A7B3E] dark:text-[#E2C27A] flex items-center justify-center shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] truncate">{t.title}</p>
                    <p className="text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]">
                      تواشيح · {t.artistName} · {formatBytesAr(t.sizeBytes)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('tawasheeh')}
                  className="px-3 py-1.5 rounded-lg bg-[#9A7B3E]/15 text-[#8A6A2B] dark:text-[#E2C27A] text-xs font-semibold shrink-0"
                >
                  إدارة في التواشيح
                </button>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
