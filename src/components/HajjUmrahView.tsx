import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  RotateCcw,
  Undo2,
  AlertTriangle,
  ShieldAlert,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { HAJJ_STEPS, HAJJ_TYPES, JAMARAAT_DETAIL, UMRAH_STEPS, type RitualStep } from '../data/hajjUmrahData';

const STORAGE_KEY = 'yaqeen_hajj_umrah_state_v1';

type TabId = 'umrah' | 'hajj';
type JamrahId = 'small' | 'middle' | 'large';

interface PersistedState {
  checkedSteps: string[];
  tawafCount: number;
  tawafHistory: number[];
  saiCount: number;
  saiHistory: number[];
  jamrahCounts: Record<JamrahId, number>;
  jamrahTodayTotal: number;
  jamrahHistory: { id: JamrahId; prevCount: number; prevTotal: number }[];
  tasbihCount: number;
  tasbihHistory: number[];
}

const DEFAULT_STATE: PersistedState = {
  checkedSteps: [],
  tawafCount: 0,
  tawafHistory: [],
  saiCount: 0,
  saiHistory: [],
  jamrahCounts: { small: 0, middle: 0, large: 0 },
  jamrahTodayTotal: 0,
  jamrahHistory: [],
  tasbihCount: 0,
  tasbihHistory: [],
};

function lightVibrate(ms = 22) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch {
    // ignore unsupported vibration
  }
}

export function HajjUmrahView() {
  const [activeTab, setActiveTab] = useState<TabId>('umrah');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'umrah-ihram': true,
    'hajj-tarwiyah': true,
  });
  const [selectedJamrah, setSelectedJamrah] = useState<JamrahId>('small');
  const [confirmReset, setConfirmReset] = useState<null | 'tawaf' | 'sai' | 'jamrah' | 'tasbih'>(null);

  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        checkedSteps: Array.isArray(parsed.checkedSteps) ? parsed.checkedSteps : [],
        tawafCount: Number.isFinite(parsed.tawafCount) ? Math.min(7, Math.max(0, Number(parsed.tawafCount))) : 0,
        tawafHistory: Array.isArray(parsed.tawafHistory) ? parsed.tawafHistory : [],
        saiCount: Number.isFinite(parsed.saiCount) ? Math.min(7, Math.max(0, Number(parsed.saiCount))) : 0,
        saiHistory: Array.isArray(parsed.saiHistory) ? parsed.saiHistory : [],
        jamrahCounts: parsed.jamrahCounts ?? { small: 0, middle: 0, large: 0 },
        jamrahTodayTotal: Number.isFinite(parsed.jamrahTodayTotal) ? Number(parsed.jamrahTodayTotal) : 0,
        jamrahHistory: Array.isArray(parsed.jamrahHistory) ? parsed.jamrahHistory : [],
        tasbihCount: Number.isFinite(parsed.tasbihCount) ? Math.max(0, Number(parsed.tasbihCount)) : 0,
        tasbihHistory: Array.isArray(parsed.tasbihHistory) ? parsed.tasbihHistory : [],
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleChecked = (id: string) => {
    lightVibrate(16);
    setState((prev) => {
      const exists = prev.checkedSteps.includes(id);
      return {
        ...prev,
        checkedSteps: exists
          ? prev.checkedSteps.filter((x) => x !== id)
          : [...prev.checkedSteps, id],
      };
    });
  };

  const stepTawaf = () => {
    if (state.tawafCount >= 7) return;
    lightVibrate(25);
    setState((prev) => ({
      ...prev,
      tawafHistory: [...prev.tawafHistory.slice(-15), prev.tawafCount],
      tawafCount: Math.min(7, prev.tawafCount + 1),
    }));
  };

  const undoTawaf = () => {
    setState((prev) => {
      if (prev.tawafHistory.length === 0) return prev;
      const last = prev.tawafHistory[prev.tawafHistory.length - 1];
      return {
        ...prev,
        tawafCount: last,
        tawafHistory: prev.tawafHistory.slice(0, -1),
      };
    });
  };

  const stepSai = () => {
    if (state.saiCount >= 7) return;
    lightVibrate(25);
    setState((prev) => ({
      ...prev,
      saiHistory: [...prev.saiHistory.slice(-15), prev.saiCount],
      saiCount: Math.min(7, prev.saiCount + 1),
    }));
  };

  const undoSai = () => {
    setState((prev) => {
      if (prev.saiHistory.length === 0) return prev;
      const last = prev.saiHistory[prev.saiHistory.length - 1];
      return {
        ...prev,
        saiCount: last,
        saiHistory: prev.saiHistory.slice(0, -1),
      };
    });
  };

  const stepJamrah = () => {
    if (state.jamrahCounts[selectedJamrah] >= 7) return;
    lightVibrate(25);
    setState((prev) => ({
      ...prev,
      jamrahHistory: [
        ...prev.jamrahHistory.slice(-25),
        {
          id: selectedJamrah,
          prevCount: prev.jamrahCounts[selectedJamrah],
          prevTotal: prev.jamrahTodayTotal,
        },
      ],
      jamrahCounts: {
        ...prev.jamrahCounts,
        [selectedJamrah]: Math.min(7, prev.jamrahCounts[selectedJamrah] + 1),
      },
      jamrahTodayTotal: prev.jamrahTodayTotal + 1,
    }));
  };

  const undoJamrah = () => {
    setState((prev) => {
      if (prev.jamrahHistory.length === 0) return prev;
      const last = prev.jamrahHistory[prev.jamrahHistory.length - 1];
      return {
        ...prev,
        jamrahCounts: { ...prev.jamrahCounts, [last.id]: last.prevCount },
        jamrahTodayTotal: last.prevTotal,
        jamrahHistory: prev.jamrahHistory.slice(0, -1),
      };
    });
  };

  const stepTasbih = () => {
    lightVibrate(18);
    setState((prev) => ({
      ...prev,
      tasbihHistory: [...prev.tasbihHistory.slice(-30), prev.tasbihCount],
      tasbihCount: prev.tasbihCount + 1,
    }));
  };

  const undoTasbih = () => {
    setState((prev) => {
      if (prev.tasbihHistory.length === 0) return prev;
      const last = prev.tasbihHistory[prev.tasbihHistory.length - 1];
      return {
        ...prev,
        tasbihCount: last,
        tasbihHistory: prev.tasbihHistory.slice(0, -1),
      };
    });
  };

  const performConfirmedReset = (target: 'tawaf' | 'sai' | 'jamrah' | 'tasbih') => {
    lightVibrate(30);
    setState((prev) => {
      if (target === 'tawaf') return { ...prev, tawafCount: 0, tawafHistory: [] };
      if (target === 'sai') return { ...prev, saiCount: 0, saiHistory: [] };
      if (target === 'jamrah') {
        return {
          ...prev,
          jamrahCounts: { small: 0, middle: 0, large: 0 },
          jamrahTodayTotal: 0,
          jamrahHistory: [],
        };
      }
      return { ...prev, tasbihCount: 0, tasbihHistory: [] };
    });
    setConfirmReset(null);
  };

  const activeSteps: RitualStep[] = activeTab === 'umrah' ? UMRAH_STEPS : HAJJ_STEPS;
  const doneCount = activeSteps.filter((s) => state.checkedSteps.includes(s.id)).length;

  const saiDirection =
    state.saiCount >= 7
      ? 'اكتمل السعي (٧ أشواط — انتهى عند المروة)'
      : state.saiCount % 2 === 0
      ? `الشوط ${state.saiCount + 1}: من الصفا ← إلى المروة`
      : `الشوط ${state.saiCount + 1}: من المروة ← إلى الصفا`;

  const jamrahLabel: Record<JamrahId, string> = {
    small: 'الصغرى',
    middle: 'الوسطى',
    large: 'الكبرى (العقبة)',
  };

  return (
    <section className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <header className="rounded-3xl bg-gradient-to-l from-[#0B2A20] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]">
              <Compass className="w-4 h-4" />
              <span>دليل عملي خطوة بخطوة · يحفظ تقدمك وعداداتك تلقائياً</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">الحج والعمرة</h1>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              شرح مبسّط ومفصّل لكل منسك بالترتيب مع الأدعية والأذكار، الأخطاء الشائعة، محظورات الإحرام، قائمة متابعة الإتمام، وعدّادات تفاعلية للطواف والسعي والجمرات والتسبيح.
            </p>
          </div>
          <div className="rounded-2xl bg-black/25 border border-white/15 px-4 py-3 text-center min-w-[120px]">
            <p className="text-[11px] text-[#F4D996]">المنجز في التبويب</p>
            <p className="text-2xl font-bold tabular-nums mt-0.5">
              {doneCount}/{activeSteps.length}
            </p>
          </div>
        </div>

        {/* Main Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-black/20 p-1.5 rounded-2xl max-w-md">
          <button
            type="button"
            onClick={() => setActiveTab('umrah')}
            className={`py-2.5 px-4 rounded-xl text-sm font-bold transition-colors ${
              activeTab === 'umrah'
                ? 'bg-[#E2C27A] text-[#0E241C] shadow-sm'
                : 'text-white/85 hover:bg-white/10'
            }`}
          >
            العمرة
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('hajj')}
            className={`py-2.5 px-4 rounded-xl text-sm font-bold transition-colors ${
              activeTab === 'hajj'
                ? 'bg-[#E2C27A] text-[#0E241C] shadow-sm'
                : 'text-white/85 hover:bg-white/10'
            }`}
          >
            الحج
          </button>
        </div>
      </header>

      {/* Persisted Interactive Counters */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tawaf Counter */}
        <div className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#181A18] dark:text-[#F2EFE9]">عداد الطواف (١ إلى ٧)</h2>
              <p className="text-xs text-[#6B6E68] dark:text-[#9CA5A0]">
                {state.tawafCount >= 7
                  ? 'تقبّل الله طوافك — اكتملت السبعة أشواط.'
                  : 'ابدأ من محاذاة الحجر الأسود وأتمّ ٧ أشواط.'}
              </p>
            </div>
            <span className="text-2xl font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums">
              {state.tawafCount}/7
            </span>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <div
                key={n}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  n <= state.tawafCount ? 'bg-[#14533C] dark:bg-[#66C7A3]' : 'bg-[#181A18]/10 dark:bg-white/10'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={state.tawafCount >= 7}
              onClick={stepTawaf}
              className="flex-1 py-2.5 rounded-xl bg-[#14533C] text-white text-sm font-bold hover:bg-[#0f422f] disabled:opacity-50"
            >
              {state.tawafCount >= 7 ? 'تم إتمام الطواف ✓' : 'تسجيل شوط طواف +١'}
            </button>
            <button
              type="button"
              onClick={undoTawaf}
              disabled={state.tawafHistory.length === 0}
              aria-label="تراجع عن آخر شوط طواف"
              className="px-3 py-2.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 disabled:opacity-40"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset('tawaf')}
              aria-label="تصفير عداد الطواف"
              className="px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          {confirmReset === 'tawaf' && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs">
              <span>تأكيد تصفير عداد الطواف؟</span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => performConfirmedReset('tawaf')} className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold">نعم، صفّر</button>
                <button type="button" onClick={() => setConfirmReset(null)} className="px-2.5 py-1 rounded-lg border border-[#181A18]/20">إلغاء</button>
              </div>
            </div>
          )}
        </div>

        {/* Sa'i Counter */}
        <div className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#181A18] dark:text-[#F2EFE9]">عداد السعي (١ إلى ٧)</h2>
              <p className="text-xs font-medium text-[#9A7B3E] dark:text-[#E2C27A]">{saiDirection}</p>
            </div>
            <span className="text-2xl font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums">
              {state.saiCount}/7
            </span>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <div
                key={n}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  n <= state.saiCount ? 'bg-[#9A7B3E] dark:bg-[#E2C27A]' : 'bg-[#181A18]/10 dark:bg-white/10'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={state.saiCount >= 7}
              onClick={stepSai}
              className="flex-1 py-2.5 rounded-xl bg-[#9A7B3E] text-white text-sm font-bold hover:bg-[#826731] disabled:opacity-50"
            >
              {state.saiCount >= 7 ? 'تم إتمام السعي ✓' : 'تسجيل شوط سعي +١'}
            </button>
            <button
              type="button"
              onClick={undoSai}
              disabled={state.saiHistory.length === 0}
              aria-label="تراجع عن آخر شوط سعي"
              className="px-3 py-2.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 disabled:opacity-40"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset('sai')}
              aria-label="تصفير عداد السعي"
              className="px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          {confirmReset === 'sai' && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs">
              <span>تأكيد تصفير عداد السعي؟</span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => performConfirmedReset('sai')} className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold">نعم، صفّر</button>
                <button type="button" onClick={() => setConfirmReset(null)} className="px-2.5 py-1 rounded-lg border border-[#181A18]/20">إلغاء</button>
              </div>
            </div>
          )}
        </div>

        {/* Jamaraat Counter */}
        <div className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#181A18] dark:text-[#F2EFE9]">عداد الجمرات</h2>
              <p className="text-xs text-[#6B6E68] dark:text-[#9CA5A0]">
                مجموع اليوم: <strong className="tabular-nums text-[#14533C] dark:text-[#66C7A3]">{state.jamrahTodayTotal}</strong> حصاة
              </p>
            </div>
            <span className="text-2xl font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums">
              {state.jamrahCounts[selectedJamrah]}/7
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['small', 'middle', 'large'] as JamrahId[]).map((jid) => (
              <button
                key={jid}
                type="button"
                onClick={() => setSelectedJamrah(jid)}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-colors ${
                  selectedJamrah === jid
                    ? 'bg-[#14533C] text-white border-[#14533C]'
                    : 'bg-[#F8F6F1] dark:bg-[#0D1512] border-[#181A18]/12 dark:border-white/12'
                }`}
              >
                {jamrahLabel[jid]} ({state.jamrahCounts[jid]}/7)
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={state.jamrahCounts[selectedJamrah] >= 7}
              onClick={stepJamrah}
              className="flex-1 py-2.5 rounded-xl bg-[#14533C] text-white text-sm font-bold hover:bg-[#0f422f] disabled:opacity-50"
            >
              {state.jamrahCounts[selectedJamrah] >= 7
                ? `تمت ${jamrahLabel[selectedJamrah]} ✓`
                : `رمي حصاة في ${jamrahLabel[selectedJamrah]} +١`}
            </button>
            <button
              type="button"
              onClick={undoJamrah}
              disabled={state.jamrahHistory.length === 0}
              aria-label="تراجع عن آخر حصاة"
              className="px-3 py-2.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 disabled:opacity-40"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset('jamrah')}
              aria-label="تصفير عداد الجمرات"
              className="px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          {confirmReset === 'jamrah' && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs">
              <span>تأكيد تصفير عداد الجمرات؟</span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => performConfirmedReset('jamrah')} className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold">نعم، صفّر</button>
                <button type="button" onClick={() => setConfirmReset(null)} className="px-2.5 py-1 rounded-lg border border-[#181A18]/20">إلغاء</button>
              </div>
            </div>
          )}
        </div>

        {/* General Tasbih Counter */}
        <div className="rounded-2xl bg-[#FBF6EA] dark:bg-[#191710] border border-[#C9B382]/45 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#1E1A12] dark:text-[#F2EAD8]">عداد التسبيح والتلبية العام</h2>
              <p className="text-xs text-[#6B5D3E] dark:text-[#CFC2A5]">يحفظ العدد تلقائياً بعد إغلاق التطبيق</p>
            </div>
            <span className="text-3xl font-bold text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums">
              {state.tasbihCount}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={stepTasbih}
              className="flex-1 py-2.5 rounded-xl bg-[#9A7B3E] text-white text-sm font-bold hover:bg-[#826731]"
            >
              تسبيح / تلبية +١
            </button>
            <button
              type="button"
              onClick={undoTasbih}
              disabled={state.tasbihHistory.length === 0}
              aria-label="تراجع عن آخر تسبيحة"
              className="px-3 py-2.5 rounded-xl border border-[#C9B382]/50 disabled:opacity-40"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset('tasbih')}
              aria-label="تصفير عداد التسبيح"
              className="px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          {confirmReset === 'tasbih' && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs">
              <span>تأكيد تصفير عداد التسبيح؟</span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => performConfirmedReset('tasbih')} className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold">نعم، صفّر</button>
                <button type="button" onClick={() => setConfirmReset(null)} className="px-2.5 py-1 rounded-lg border border-[#181A18]/20">إلغاء</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Hajj Types Overview */}
      {activeTab === 'hajj' && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#14533C] dark:text-[#66C7A3]" />
            <span>أنواع الحج الثلاثة والفرق بينها</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HAJJ_TYPES.map((ht) => (
              <article
                key={ht.id}
                className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-2.5"
              >
                <h3 className="text-base font-bold text-[#14533C] dark:text-[#66C7A3]">{ht.name}</h3>
                <p className="text-[11px] font-semibold text-[#9A7B3E] dark:text-[#E2C27A]">{ht.badge}</p>
                <p className="text-xs leading-relaxed text-[#3F433E] dark:text-[#C5CCC7]">{ht.summary}</p>
                <p className="text-xs leading-relaxed bg-[#F8F6F1] dark:bg-[#0D1512] rounded-xl p-2.5">
                  <strong>الخطوات: </strong>{ht.steps}
                </p>
                <p className="text-xs leading-relaxed text-[#5E625D] dark:text-[#A5AEA8]">
                  <strong>الهدي: </strong>{ht.hadyRequired}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Detailed Step-by-Step Accordion + Checklist */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#181A18] dark:text-[#F2EFE9]">
            {activeTab === 'umrah' ? 'مناسك العمرة بالترتيب خطوة بخطوة' : 'مناسك الحج بالترتيب خطوة بخطوة'}
          </h2>
          <span className="text-xs text-[#6B6E68] dark:text-[#9CA5A0]">اضغط على الدائرة لتعليم المنسك المتمّ</span>
        </div>

        {activeSteps.map((step) => {
          const isOpen = Boolean(expandedIds[step.id]);
          const isDone = state.checkedSteps.includes(step.id);
          return (
            <article
              key={step.id}
              className={`rounded-2xl bg-white dark:bg-[#121A17] border transition-colors overflow-hidden ${
                isDone
                  ? 'border-[#14533C]/45 dark:border-[#66C7A3]/45'
                  : 'border-[#181A18]/10 dark:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => toggleChecked(step.id)}
                  aria-label={isDone ? `إلغاء إتمام ${step.title}` : `تعليم إتمام ${step.title}`}
                  className="shrink-0 text-[#14533C] dark:text-[#66C7A3]"
                >
                  {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6 opacity-40" />}
                </button>
                <button
                  type="button"
                  onClick={() => toggleExpand(step.id)}
                  className="flex-1 flex items-center justify-between gap-3 text-right"
                >
                  <div>
                    <h3 className={`text-base font-bold ${isDone ? 'text-[#14533C] dark:text-[#66C7A3]' : 'text-[#181A18] dark:text-[#F2EFE9]'}`}>
                      {step.order}. {step.title}
                    </h3>
                    <p className="text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5">{step.subtitle}</p>
                  </div>
                  {isOpen ? <ChevronUp className="w-5 h-5 shrink-0 opacity-60" /> : <ChevronDown className="w-5 h-5 shrink-0 opacity-60" />}
                </button>
              </div>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#181A18]/8 dark:border-white/8 space-y-4 text-sm leading-relaxed">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-[#14533C] dark:text-[#66C7A3]">كيفية الأداء بالتفصيل:</h4>
                    <ul className="space-y-2 list-disc pr-5 text-[#2E3330] dark:text-[#D9DFDB]">
                      {step.howTo.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  {step.adhkar.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#9A7B3E] dark:text-[#E2C27A] inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>الأدعية والأذكار المأثورة:</span>
                      </h4>
                      <div className="space-y-2">
                        {step.adhkar.map((d, i) => (
                          <div key={i} className="rounded-xl bg-[#FBF6EA] dark:bg-[#1A1711] border border-[#C9B382]/40 p-3.5">
                            <p className="text-[11px] font-bold text-[#9A7B3E] dark:text-[#E2C27A] mb-1">{d.label}</p>
                            <p className="text-sm font-medium text-[#1F1B14] dark:text-[#F4EBD5] leading-8">{d.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-300/40 p-3.5 space-y-1.5">
                      <h4 className="text-xs font-bold text-amber-800 dark:text-amber-300 inline-flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>أخطاء شائعة يُنبَّه عليها:</span>
                      </h4>
                      <ul className="space-y-1 list-disc pr-4 text-xs text-amber-950/90 dark:text-amber-100/85">
                        {step.commonMistakes.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/10 dark:border-white/10 p-3.5 space-y-1.5">
                      <h4 className="text-xs font-bold text-[#14533C] dark:text-[#66C7A3] inline-flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>محظورات الإحرام في هذه المرحلة:</span>
                      </h4>
                      <ul className="space-y-1 list-disc pr-4 text-xs text-[#3F433E] dark:text-[#C5CCC7]">
                        {step.prohibitions.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {step.scholarNote && (
                    <p className="text-xs bg-[#14533C]/6 dark:bg-[#192923] border border-[#14533C]/20 rounded-xl p-3 text-[#2B463B] dark:text-[#C2DDD2]">
                      <strong>تنبيه فقهي لطيف: </strong>{step.scholarNote}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* Detailed Jamaraat Guide (inside Hajj tab) */}
      {activeTab === 'hajj' && (
        <section className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#14533C] dark:text-[#66C7A3]">رمي الجمرات مفصّلاً</h2>
          <div className="space-y-1.5 text-sm">
            <h3 className="text-xs font-bold text-[#9A7B3E] dark:text-[#E2C27A]">أسماء الجمرات وترتيبها:</h3>
            {JAMARAAT_DETAIL.namesOrder.map((n, i) => (
              <p key={i} className="text-[#2E3330] dark:text-[#D9DFDB]">{n}</p>
            ))}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-right border-collapse">
              <thead>
                <tr className="bg-[#F3F0EA] dark:bg-[#18241F] border-b border-[#181A18]/10 dark:border-white/10">
                  <th className="py-2.5 px-3 font-bold">اليوم / الحالة</th>
                  <th className="py-2.5 px-3 font-bold">عدد الحصيات</th>
                </tr>
              </thead>
              <tbody>
                {JAMARAAT_DETAIL.pebbleCounts.map((row) => (
                  <tr key={row.day} className="border-b border-[#181A18]/6 dark:border-white/6">
                    <td className="py-2 px-3 font-medium">{row.day}</td>
                    <td className="py-2 px-3 text-[#14533C] dark:text-[#66C7A3] font-semibold">{row.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
            <div className="rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5">
              <strong className="block mb-1 text-[#14533C] dark:text-[#66C7A3]">حجم الحصاة:</strong>
              {JAMARAAT_DETAIL.pebbleSize}
            </div>
            <div className="rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5">
              <strong className="block mb-1 text-[#14533C] dark:text-[#66C7A3]">كيفية الرمي والتكبير:</strong>
              {JAMARAAT_DETAIL.howToThrow}
            </div>
            <div className="rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5">
              <strong className="block mb-1 text-[#14533C] dark:text-[#66C7A3]">وقت الرمي:</strong>
              {JAMARAAT_DETAIL.timing}
            </div>
            <div className="rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5">
              <strong className="block mb-1 text-[#14533C] dark:text-[#66C7A3]">حكم التوكيل:</strong>
              {JAMARAAT_DETAIL.proxyRule}
            </div>
          </div>
        </section>
      )}

      {/* Polite Scholarly Disclaimer */}
      <div className="rounded-2xl bg-[#FBF6EA] dark:bg-[#1A1711] border border-[#C9B382]/45 p-4 text-xs leading-relaxed text-[#5A503C] dark:text-[#DFD5BE]">
        <strong>تنويه علمي: </strong>عرضنا هنا الراجح والمشهور من مناسك الحج والعمرة بلغة ميسّرة. وبما أن لبعض الفروع مسائل خلافية معتبرة بين المذاهب الأربعة (كحكم بعض الواجبات والفدية)، فنرجو منك عند وجود حالة خاصة أو ظرف طارئ سؤال أهل العلم الموثوقين أو مفتي بلدك.
      </div>
    </section>
  );
}
