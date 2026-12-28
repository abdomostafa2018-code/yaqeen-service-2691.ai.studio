import { useMemo, useRef, useState } from 'react';
import { Download, Play, Pause, Share2, Volume2, VolumeX, Check, Film, Image as ImageIcon } from 'lucide-react';
import {
  CARD_MEDIA_200,
  CARD_MEDIA_FILTER_TABS,
  type CardMedia200Item,
  type CardMediaFilterCategory,
} from '../data/cardMedia200';

interface CardMediaGallery200Props {
  onSelectAsBackground: (item: CardMedia200Item) => void;
  selectedBgId?: string;
}

const PAGE_SIZE = 24;

export function CardMediaGallery200({
  onSelectAsBackground,
  selectedBgId,
}: CardMediaGallery200Props) {
  const [filter, setFilter] = useState<'all' | CardMediaFilterCategory>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const filtered = useMemo(() => {
    if (filter === 'all') return CARD_MEDIA_200;
    return CARD_MEDIA_200.filter((item) => item.filterCategory === filter);
  }, [filter]);

  const { counts, imageCount, videoCount } = useMemo(() => {
    const map: Record<string, number> = { all: CARD_MEDIA_200.length };
    let imgs = 0;
    let vids = 0;
    for (const it of CARD_MEDIA_200) {
      map[it.filterCategory] = (map[it.filterCategory] || 0) + 1;
      if (it.mediaType === 'video') vids += 1;
      else imgs += 1;
    }
    return { counts: map, imageCount: imgs, videoCount: vids };
  }, []);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const showToast = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3000);
  };

  const handleTogglePlay = (id: string) => {
    if (playingId && playingId !== id) {
      const prevEl = videoRefs.current[playingId];
      prevEl?.pause();
    }
    const target = videoRefs.current[id];
    if (playingId === id) {
      target?.pause();
      setPlayingId(null);
    } else {
      setPlayingId(id);
      window.setTimeout(() => {
        const el = videoRefs.current[id];
        if (el) {
          el.muted = mutedMap[id] ?? true;
          void el.play().catch(() => {
            showToast('تعذّر تشغيل هذا المقطع حالياً — تأكد من الاتصال بالإنترنت.');
            setPlayingId(null);
          });
        }
      }, 40);
    }
  };

  const handleToggleMute = (id: string) => {
    const nextMuted = !(mutedMap[id] ?? true);
    setMutedMap((prev) => ({ ...prev, [id]: nextMuted }));
    const el = videoRefs.current[id];
    if (el) el.muted = nextMuted;
  };

  const handleSaveItem = async (item: CardMedia200Item) => {
    try {
      const res = await fetch(item.url);
      if (!res.ok) throw new Error('fetch');
      const blob = await res.blob();
      const ext = item.mediaType === 'video' ? 'webm' : 'jpg';
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objUrl;
      a.download = `${item.id}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(objUrl), 1500);
      showToast(`تم حفظ «${item.label}» بنجاح.`);
    } catch {
      showToast('تعذّر الحفظ المباشر حالياً بسبب قيود الشبكة أو الخادم.');
    }
  };

  const handleShareItem = async (item: CardMedia200Item) => {
    try {
      if (navigator.share) {
        const res = await fetch(item.url);
        if (res.ok) {
          const blob = await res.blob();
          const ext = item.mediaType === 'video' ? 'webm' : 'jpg';
          const mime = item.mediaType === 'video' ? 'video/webm' : blob.type || 'image/jpeg';
          const file = new File([blob], `${item.id}.${ext}`, { type: mime });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: item.label, files: [file] });
            return;
          }
        }
        await navigator.share({ title: item.label, text: item.label });
        return;
      }
      await navigator.clipboard?.writeText(item.label);
      showToast('تم نسخ عنوان العنصر للحافظة.');
    } catch {
      showToast('المشاركة غير مدعومة حالياً في هذا المتصفح.');
    }
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#181A18] dark:text-[#F2EFE9]">
            مجموعة الصور والفيديوهات الجديدة ({CARD_MEDIA_200.length} عنصر)
          </h2>
          <p className="text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5">
            {imageCount} صورة عالية الدقة + {videoCount} فيديو قصير خفيف (تشغيل فردي وكتم صوت داخل البطاقة دون خروج من التطبيق).
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CARD_MEDIA_FILTER_TABS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (playingId) {
                  videoRefs.current[playingId]?.pause();
                  setPlayingId(null);
                }
                setFilter(tab.id);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                active
                  ? 'bg-[#14533C] text-white border-[#14533C]'
                  : 'bg-[#F8F6F1] dark:bg-[#0D1512] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40'
              }`}
            >
              {tab.label} ({counts[tab.id] || 0})
            </button>
          );
        })}
      </div>

      {notice && (
        <div role="status" className="rounded-xl bg-[#14533C]/10 border border-[#14533C]/25 px-3 py-2 text-xs font-medium text-[#14533C] dark:text-[#84D4B5]">
          {notice}
        </div>
      )}

      {/* Lazy-Loaded Batched Media Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {visibleItems.map((item) => {
          const isVideo = item.mediaType === 'video';
          const isPlaying = playingId === item.id;
          const isMuted = mutedMap[item.id] ?? true;
          const isSelected = selectedBgId === item.id;

          return (
            <article
              key={item.id}
              className={`rounded-xl overflow-hidden border bg-[#F8F6F1] dark:bg-[#0D1512] flex flex-col ${
                isSelected
                  ? 'border-[#14533C] ring-2 ring-[#14533C]/40'
                  : 'border-[#181A18]/10 dark:border-white/10'
              }`}
            >
              <div className="relative aspect-[4/3] bg-[#0F1F1A] overflow-hidden">
                {isVideo && isPlaying ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[item.id] = el;
                    }}
                    src={item.url}
                    poster={item.thumbUrl}
                    muted={isMuted}
                    loop
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={item.thumbUrl}
                    alt={item.label}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Media type badge */}
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-semibold">
                  {isVideo ? <Film className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
                  <span>{isVideo ? (item.durationSec ? `${Math.round(item.durationSec)}ث` : 'فيديو') : 'صورة'}</span>
                </span>

                {/* Inline Video Controls */}
                {isVideo && (
                  <div className="absolute bottom-2 inset-x-2 flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleTogglePlay(item.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/70 hover:bg-black/85 text-white text-[11px] font-semibold"
                    >
                      {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      <span>{isPlaying ? 'إيقاف' : 'تشغيل'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleMute(item.id)}
                      aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
                      className="w-7 h-7 rounded-lg bg-black/70 hover:bg-black/85 text-white flex items-center justify-center"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </div>

              <div className="p-2.5 flex flex-col gap-2 flex-1 justify-between">
                <p className="text-[11px] font-semibold text-[#181A18] dark:text-[#F2EFE9] line-clamp-1">
                  {item.label}
                </p>
                <div className="flex items-center gap-1.5">
                  {!isVideo && (
                    <button
                      type="button"
                      onClick={() => onSelectAsBackground(item)}
                      className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-bold inline-flex items-center justify-center gap-1 ${
                        isSelected
                          ? 'bg-[#14533C] text-white'
                          : 'bg-[#14533C]/12 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/20'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                      <span>{isSelected ? 'مختارة' : 'استخدام'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleSaveItem(item)}
                    aria-label={`حفظ ${item.label}`}
                    className="p-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleShareItem(item)}
                    aria-label={`مشاركة ${item.label}`}
                    className="p-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {hasMore && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="px-6 py-2.5 rounded-xl bg-[#14533C] text-white text-xs font-bold hover:bg-[#0f422f] transition-colors"
          >
            عرض المزيد ({filtered.length - visibleCount} متبقٍ)
          </button>
        </div>
      )}
    </section>
  );
}
