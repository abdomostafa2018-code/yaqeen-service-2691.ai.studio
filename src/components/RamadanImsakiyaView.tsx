import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  MapPin,
  Moon,
  Navigation,
  Printer,
  Share2,
  Sun,
  X,
} from 'lucide-react';
import {
  renderImsakiyaPng,
  saveImsakiyaImageInApp,
  shareImsakiyaImageInApp,
  type ImsakiyaImageResult,
} from '../utils/imsakiyaImage';
import type { CalculationMethodId, CityInfo, DailyPrayerTimes } from '../types';
import {
  CALCULATION_METHODS,
  CITIES,
  calculatePrayerTimes,
  formatCountdown,
  formatTimeAr,
  getCityTimezoneOffsetHours,
  resolveCityTimezone,
} from '../utils/prayerTimes';
import {
  formatGregorianAr,
  getDateKey,
  gregorianToHijri,
  HIJRI_MONTHS,
} from '../utils/hijriCalendar';

interface RamadanImsakiyaViewProps {
  now: Date;
  selectedCity: CityInfo;
  onSelectCity: (city: CityInfo) => void;
  methodId: CalculationMethodId;
  onSelectMethod: (id: CalculationMethodId) => void;
  hijriOffset: number;
}

interface RamadanDayRow {
  ramadanDay: number;
  date: Date;
  dateKey: string;
  weekdayName: string;
  hijriLabel: string;
  gregorianShort: string;
  imsak: Date;
  times: DailyPrayerTimes;
  isToday: boolean;
}

const SAVED_KEY = 'yaqeen_saved_imsakiya_v1';

function findRamadanDaysForHijriYear(
  targetHijriYear: number,
  referenceDate: Date,
  dayAdjustment: number
): Date[] {
  // Scan roughly 420 days starting 60 days back or estimated year window
  const approxYearDiff = targetHijriYear - gregorianToHijri(referenceDate, dayAdjustment).year;
  const center = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate() + Math.round(approxYearDiff * 354.36)
  );
  const start = new Date(center.getFullYear(), center.getMonth(), center.getDate() - 210);
  const days: Date[] = [];

  for (let i = 0; i < 450; i++) {
    const candidate = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i, 12, 0, 0, 0);
    const h = gregorianToHijri(candidate, dayAdjustment);
    if (h.year === targetHijriYear && h.month === 9) {
      days.push(candidate);
    } else if (days.length > 0 && h.month !== 9) {
      break;
    }
  }
  return days;
}

export function RamadanImsakiyaView({
  now,
  selectedCity,
  onSelectCity,
  methodId,
  onSelectMethod,
  hijriOffset,
}: RamadanImsakiyaViewProps) {
  const todayHijri = useMemo(() => gregorianToHijri(now, hijriOffset), [now, hijriOffset]);
  const defaultRamadanYear = todayHijri.month > 9 ? todayHijri.year + 1 : todayHijri.year;

  const [ramadanYear, setRamadanYear] = useState<number>(defaultRamadanYear);
  const [imsakMinutesBefore, setImsakMinutesBefore] = useState<number>(10);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [imageBusy, setImageBusy] = useState(false);
  const [previewImage, setPreviewImage] = useState<ImsakiyaImageResult | null>(null);
  const [isSaved, setIsSaved] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as { year?: number; cityId?: string; methodId?: string };
      return parsed.year === defaultRamadanYear && parsed.cityId === selectedCity.id && parsed.methodId === methodId;
    } catch {
      return false;
    }
  });

  const sortedCities = useMemo(() => {
    const egypt = CITIES.filter((c) => c.country === 'مصر');
    const ksa = CITIES.filter((c) => c.country === 'السعودية');
    const others = CITIES.filter((c) => c.country !== 'مصر' && c.country !== 'السعودية');
    return { egypt, ksa, others };
  }, []);

  const todayKey = getDateKey(now);

  const rows: RamadanDayRow[] = useMemo(() => {
    const dates = findRamadanDaysForHijriYear(ramadanYear, now, hijriOffset);
    const cityTz = resolveCityTimezone(selectedCity);
    return dates.map((d, idx) => {
      const offsetHours = getCityTimezoneOffsetHours(d, cityTz, selectedCity.timezoneOffset);
      const times = calculatePrayerTimes(d, selectedCity.lat, selectedCity.lng, methodId, offsetHours);
      const imsak = new Date(times.fajr.getTime() - imsakMinutesBefore * 60 * 1000);
      const h = gregorianToHijri(d, hijriOffset);
      const dKey = getDateKey(d);
      return {
        ramadanDay: idx + 1,
        date: d,
        dateKey: dKey,
        weekdayName: h.weekdayName,
        hijriLabel: `${h.day} ${HIJRI_MONTHS[8]} ${h.year} هـ`,
        gregorianShort: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`,
        imsak,
        times,
        isToday: dKey === todayKey,
      };
    });
  }, [ramadanYear, selectedCity, methodId, imsakMinutesBefore, hijriOffset, todayKey]);

  useEffect(() => {
    const todayIdx = rows.findIndex((r) => r.isToday);
    if (todayIdx >= 0) {
      setSelectedDayIndex(todayIdx);
    } else if (selectedDayIndex >= rows.length) {
      setSelectedDayIndex(0);
    }
  }, [rows, selectedDayIndex]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (!raw) {
        setIsSaved(false);
        return;
      }
      const parsed = JSON.parse(raw) as { year?: number; cityId?: string; methodId?: string };
      setIsSaved(
        parsed.year === ramadanYear && parsed.cityId === selectedCity.id && parsed.methodId === methodId
      );
    } catch {
      setIsSaved(false);
    }
  }, [ramadanYear, selectedCity.id, methodId]);

  const activeRow = rows[selectedDayIndex] ?? rows[0];
  const methodName = CALCULATION_METHODS.find((m) => m.id === methodId)?.name ?? methodId;

  // Live Iftar & Suhoor / Imsak countdowns (today or upcoming city times)
  const liveCountdowns = useMemo(() => {
    const cityTz = resolveCityTimezone(selectedCity);
    const noonToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
    const noonTomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12, 0, 0, 0);
    const tToday = calculatePrayerTimes(
      noonToday,
      selectedCity.lat,
      selectedCity.lng,
      methodId,
      getCityTimezoneOffsetHours(noonToday, cityTz, selectedCity.timezoneOffset)
    );
    const tTomorrow = calculatePrayerTimes(
      noonTomorrow,
      selectedCity.lat,
      selectedCity.lng,
      methodId,
      getCityTimezoneOffsetHours(noonTomorrow, cityTz, selectedCity.timezoneOffset)
    );
    const nextIftar = now.getTime() < tToday.maghrib.getTime() ? tToday.maghrib : tTomorrow.maghrib;
    const imsakToday = new Date(tToday.fajr.getTime() - imsakMinutesBefore * 60 * 1000);
    const imsakTomorrow = new Date(tTomorrow.fajr.getTime() - imsakMinutesBefore * 60 * 1000);
    const nextSuhoorEnd = now.getTime() < imsakToday.getTime() ? imsakToday : imsakTomorrow;
    return {
      iftarMs: Math.max(0, nextIftar.getTime() - now.getTime()),
      suhoorMs: Math.max(0, nextSuhoorEnd.getTime() - now.getTime()),
      iftarTime: nextIftar,
      suhoorTime: nextSuhoorEnd,
      isInRamadan: todayHijri.month === 9,
      firstDayDate: rows[0]?.date ?? null,
    };
  }, [now, selectedCity, methodId, imsakMinutesBefore, todayHijri.month, rows]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3200);
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setGpsStatus('error');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tzHours = -new Date().getTimezoneOffset() / 60;
        let deviceTz: string | undefined;
        try {
          deviceTz = Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
        } catch {
          deviceTz = undefined;
        }
        onSelectCity({
          id: 'custom-gps',
          name: 'موقعي الحالي',
          country: 'إحداثيات الجهاز',
          lat: Number(pos.coords.latitude.toFixed(4)),
          lng: Number(pos.coords.longitude.toFixed(4)),
          timezoneOffset: tzHours,
          timezone: deviceTz,
          method: methodId,
        });
        setGpsStatus('idle');
      },
      () => setGpsStatus('error'),
      { timeout: 8000 }
    );
  };

  const handleSave = () => {
    try {
      localStorage.setItem(
        SAVED_KEY,
        JSON.stringify({
          year: ramadanYear,
          cityId: selectedCity.id,
          cityName: selectedCity.name,
          methodId,
          imsakMinutesBefore,
          savedAt: Date.now(),
        })
      );
      setIsSaved(true);
      showToast('تم حفظ إمساكية رمضان محليًا على جهازك بنجاح.');
    } catch {
      showToast('تعذّر الحفظ المحلي — تحقق من مساحة التخزين.');
    }
  };

  const buildCurrentImsakiyaImage = async (): Promise<ImsakiyaImageResult> => {
    return renderImsakiyaPng({
      ramadanYear,
      cityName: selectedCity.name,
      countryName: selectedCity.country,
      methodName,
      imsakMinutesBefore,
      hijriOffset,
      rows,
      logoUrl: '/assets/aistudio/1798094135503_624735d2.png',
    });
  };

  const handleSaveAsImage = async () => {
    if (rows.length === 0 || imageBusy) return;
    setImageBusy(true);
    try {
      const imgResult = await buildCurrentImsakiyaImage();
      setPreviewImage(imgResult);
      const saveRes = await saveImsakiyaImageInApp(imgResult);
      showToast(saveRes.message);
    } catch (err) {
      showToast(
        err instanceof Error
          ? `تعذّر إنشاء صورة الإمساكية: ${err.message}`
          : 'تعذّر إنشاء صورة الإمساكية حالياً.'
      );
    } finally {
      setImageBusy(false);
    }
  };

  const handleShare = async () => {
    if (rows.length === 0 || imageBusy) return;
    setImageBusy(true);
    try {
      const imgResult = await buildCurrentImsakiyaImage();
      setPreviewImage(imgResult);
      const shareRes = await shareImsakiyaImageInApp(imgResult);
      if (shareRes.reason !== 'cancelled') {
        showToast(shareRes.message);
      }
    } catch (err) {
      showToast(
        err instanceof Error
          ? `تعذّر تجهيز صورة الإمساكية للمشاركة: ${err.message}`
          : 'تعذّر تجهيز صورة الإمساكية للمشاركة حالياً.'
      );
    } finally {
      setImageBusy(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="max-w-6xl mx-auto space-y-6 pb-10">
      {/* Header Banner */}
      <header className="rounded-3xl bg-gradient-to-l from-[#0B2A20] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]">
              <Moon className="w-4 h-4" />
              <span>إمساكية شهر رمضان المبارك · حساب فلكي دقيق مع التوقيت الصيفي</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              إمساكية رمضان {ramadanYear} هـ — {selectedCity.name}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              تُحسب جميع المواقيت مباشرةً وفق إعدادات يقين الفلكية المعتمدة ({methodName}) بدون أي مواعيد ثابتة أو تقريبية، مع مراعاة التوقيت الصيفي لكل مدينة تلقائياً.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={handleSave}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                isSaved
                  ? 'bg-[#E2C27A] text-[#0E241C] border-[#E2C27A]'
                  : 'bg-white/12 text-white border-white/25 hover:bg-white/20'
              }`}
            >
              {isSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isSaved ? 'محفوظة' : 'حفظ'}</span>
            </button>
            <button
              type="button"
              disabled={imageBusy}
              onClick={() => void handleShare()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/12 text-white border border-white/25 hover:bg-white/20 disabled:opacity-60"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{imageBusy ? 'جاري التجهيز...' : 'مشاركة صورة'}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/12 text-white border border-white/25 hover:bg-white/20"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة</span>
            </button>
            <button
              type="button"
              disabled={imageBusy}
              onClick={() => void handleSaveAsImage()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#E2C27A] text-[#0E241C] hover:bg-[#ecd394] disabled:opacity-60"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{imageBusy ? 'جاري الرسم...' : 'حفظ صورة PNG'}</span>
            </button>
          </div>
        </div>

        {/* Live Countdowns to Iftar & Suhoor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="rounded-2xl bg-black/25 border border-white/15 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-[#F4D996] font-semibold">موعد الإفطار القادم (المغرب)</p>
              <p className="text-sm font-bold mt-0.5 tabular-nums">{formatTimeAr(liveCountdowns.iftarTime)}</p>
            </div>
            <span dir="ltr" className="font-mono text-lg sm:text-xl font-bold text-[#F4D996] tabular-nums">
              {formatCountdown(liveCountdowns.iftarMs)}
            </span>
          </div>
          <div className="rounded-2xl bg-black/25 border border-white/15 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-[#9DE4C7] font-semibold">نهاية السحور والإمساك القادم</p>
              <p className="text-sm font-bold mt-0.5 tabular-nums">{formatTimeAr(liveCountdowns.suhoorTime)}</p>
            </div>
            <span dir="ltr" className="font-mono text-lg sm:text-xl font-bold text-[#9DE4C7] tabular-nums">
              {formatCountdown(liveCountdowns.suhoorMs)}
            </span>
          </div>
        </div>
      </header>

      {feedback && (
        <div className="rounded-xl bg-[#14533C]/10 dark:bg-[#2F8B69]/20 border border-[#14533C]/30 px-4 py-2.5 text-xs font-medium text-[#14533C] dark:text-[#84D4B5]">
          {feedback}
        </div>
      )}

      {/* Controls: City / Country, Method, Year, Imsak Buffer */}
      <div className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 print:hidden">
        <label className="text-xs text-[#575A55] dark:text-[#B4B9B3] block space-y-1.5">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#14533C] dark:text-[#66C7A3]" />
            الدولة والمدينة
          </span>
          <select
            value={selectedCity.id}
            onChange={(e) => {
              const city = CITIES.find((c) => c.id === e.target.value);
              if (city) {
                onSelectCity(city);
                onSelectMethod(city.method);
              }
            }}
            className="w-full px-3 py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm text-[#181A18] dark:text-[#F2EFE9]"
          >
            {selectedCity.id === 'custom-gps' && <option value="custom-gps">موقعي الحالي (GPS)</option>}
            <optgroup label="مصر">
              {sortedCities.egypt.map((c) => (
                <option key={c.id} value={c.id}>{c.name} — {c.country}</option>
              ))}
            </optgroup>
            <optgroup label="المملكة العربية السعودية">
              {sortedCities.ksa.map((c) => (
                <option key={c.id} value={c.id}>{c.name} — {c.country}</option>
              ))}
            </optgroup>
            <optgroup label="دول ومدن أخرى">
              {sortedCities.others.map((c) => (
                <option key={c.id} value={c.id}>{c.name} — {c.country}</option>
              ))}
            </optgroup>
          </select>
        </label>

        <label className="text-xs text-[#575A55] dark:text-[#B4B9B3] block space-y-1.5">
          <span className="font-medium block">طريقة الحساب المعتمدة</span>
          <select
            value={methodId}
            onChange={(e) => onSelectMethod(e.target.value as CalculationMethodId)}
            className="w-full px-3 py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm text-[#181A18] dark:text-[#F2EFE9]"
          >
            {CALCULATION_METHODS.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </label>

        <div className="text-xs text-[#575A55] dark:text-[#B4B9B3] space-y-1.5">
          <span className="font-medium block">سنة رمضان الهجرية</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setRamadanYear((y) => y - 1)}
              className="w-9 h-9 rounded-xl border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#EFECE5] dark:hover:bg-white/10"
              aria-label="السنة السابقة"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="flex-1 text-center font-bold text-sm text-[#14533C] dark:text-[#66C7A3] tabular-nums py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/10 dark:border-white/10">
              {ramadanYear} هـ
            </div>
            <button
              type="button"
              onClick={() => setRamadanYear((y) => y + 1)}
              className="w-9 h-9 rounded-xl border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#EFECE5] dark:hover:bg-white/10"
              aria-label="السنة التالية"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-end gap-2">
          <label className="flex-1 text-xs text-[#575A55] dark:text-[#B4B9B3] space-y-1.5">
            <span className="font-medium block">الإمساك قبل الفجر</span>
            <select
              value={imsakMinutesBefore}
              onChange={(e) => setImsakMinutesBefore(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm text-[#181A18] dark:text-[#F2EFE9]"
            >
              <option value={10}>١٠ دقائق</option>
              <option value={15}>١٥ دقيقة</option>
              <option value={20}>٢٠ دقيقة</option>
            </select>
          </label>
          <button
            type="button"
            onClick={handleLocateMe}
            title="استخدام موقعي الحالي"
            className="h-9 px-3 rounded-xl border border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C] hover:text-white transition-colors text-xs font-medium inline-flex items-center gap-1 shrink-0"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{gpsStatus === 'loading' ? '...' : 'موقعي'}</span>
          </button>
        </div>
      </div>

      {/* Focused Day Navigator Card */}
      {activeRow && (
        <div className="rounded-2xl bg-[#FBF6EA] dark:bg-[#16211C] border border-[#C9B382]/45 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#9A7B3E] dark:text-[#E2C27A]">
                {activeRow.isToday ? 'اليوم المبارك · ' : ''}اليوم {activeRow.ramadanDay} من رمضان {ramadanYear} هـ
              </p>
              <h2 className="text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] mt-0.5">
                {formatGregorianAr(activeRow.date)}
              </h2>
            </div>
            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                disabled={selectedDayIndex <= 0}
                onClick={() => setSelectedDayIndex((i) => Math.max(0, i - 1))}
                className="px-3 py-1.5 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-semibold disabled:opacity-40 hover:bg-white dark:hover:bg-white/10"
              >
                اليوم السابق
              </button>
              <button
                type="button"
                disabled={selectedDayIndex >= rows.length - 1}
                onClick={() => setSelectedDayIndex((i) => Math.min(rows.length - 1, i + 1))}
                className="px-3 py-1.5 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-semibold disabled:opacity-40 hover:bg-white dark:hover:bg-white/10"
              >
                اليوم التالي
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-center">
            {[
              { label: 'الإمساك', value: activeRow.imsak, accent: true },
              { label: 'الفجر (السحور)', value: activeRow.times.fajr, accent: false },
              { label: 'الشروق', value: activeRow.times.sunrise, icon: Sun },
              { label: 'الظهر', value: activeRow.times.dhuhr },
              { label: 'العصر', value: activeRow.times.asr },
              { label: 'المغرب (الإفطار)', value: activeRow.times.maghrib, accent: true },
              { label: 'العشاء', value: activeRow.times.isha },
            ].map((cell) => (
              <div
                key={cell.label}
                className={`rounded-xl p-3 border ${
                  cell.accent
                    ? 'bg-[#14533C] text-white border-[#14533C]'
                    : 'bg-white dark:bg-[#101A16] border-[#181A18]/10 dark:border-white/10 text-[#181A18] dark:text-[#F2EFE9]'
                }`}
              >
                <div className="text-[11px] opacity-80">{cell.label}</div>
                <div className="text-sm sm:text-base font-bold tabular-nums mt-1">
                  {formatTimeAr(cell.value)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full Month Table */}
      <div className="rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-hidden">
        <div className="px-4 py-3 border-b border-[#181A18]/8 dark:border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E625D] dark:text-[#A5AEA8]">
          <span className="font-semibold text-[#181A18] dark:text-[#F2EFE9]">
            جدول إمساكية شهر رمضان كاملاً ({rows.length} يوماً)
          </span>
          <span>ملاحظة: بداية الشهر ونهايته تخضعان للرؤية الشرعية الرسمية للهلال في بلدك (ضبط اليوم: {hijriOffset >= 0 ? `+${hijriOffset}` : hijriOffset}).</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-right border-collapse">
            <thead>
              <tr className="bg-[#F3F0EA] dark:bg-[#18241F] text-[#2A2E2A] dark:text-[#E5EAE6] border-b border-[#181A18]/10 dark:border-white/10">
                <th className="py-3 px-3 font-bold whitespace-nowrap">اليوم</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">التاريخ</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap text-[#14533C] dark:text-[#66C7A3]">الإمساك</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">الفجر</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">الشروق</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">الظهر</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">العصر</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap text-[#9A7B3E] dark:text-[#E2C27A]">المغرب (الإفطار)</th>
                <th className="py-3 px-3 font-bold whitespace-nowrap">العشاء</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => {
                const selected = idx === selectedDayIndex;
                return (
                  <tr
                    key={row.dateKey}
                    onClick={() => setSelectedDayIndex(idx)}
                    className={`cursor-pointer border-b border-[#181A18]/6 dark:border-white/6 transition-colors ${
                      row.isToday
                        ? 'bg-[#14533C]/12 dark:bg-[#2F8B69]/25 font-semibold'
                        : selected
                        ? 'bg-[#FBF6EA] dark:bg-[#1B261F]'
                        : 'hover:bg-[#F8F6F1] dark:hover:bg-white/5'
                    }`}
                  >
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums">
                        {row.ramadanDay} رمضان
                      </span>
                      <span className="block text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]">
                        {row.weekdayName}
                        {row.isToday ? ' (اليوم)' : ''}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap text-[#4F534E] dark:text-[#C5CCC7] tabular-nums">
                      {row.gregorianShort}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums">
                      {formatTimeAr(row.imsak)}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap tabular-nums">{formatTimeAr(row.times.fajr)}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap tabular-nums opacity-80">{formatTimeAr(row.times.sunrise)}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap tabular-nums">{formatTimeAr(row.times.dhuhr)}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap tabular-nums">{formatTimeAr(row.times.asr)}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap font-bold text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums">
                      {formatTimeAr(row.times.maghrib)}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap tabular-nums">{formatTimeAr(row.times.isha)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* In-app PNG Preview Modal (never exits the app or falls back to CSV/PDF) */}
      {previewImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 print:hidden">
          <div className="w-full max-w-3xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#121A17] border border-[#E2C27A]/40 overflow-hidden flex flex-col shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[#181A18]/10 dark:border-white/10 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[#181A18] dark:text-[#F2EFE9]">
                  معاينة صورة إمساكية رمضان (PNG)
                </h2>
                <p className="text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]">
                  {previewImage.width}×{previewImage.height} بكسل · {selectedCity.name} · رمضان {ramadanYear} هـ
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                aria-label="إغلاق معاينة الصورة"
                className="w-8 h-8 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 bg-[#EFECE5] dark:bg-[#0A100E]">
              <img
                src={previewImage.dataUrl}
                alt={`إمساكية رمضان ${ramadanYear} هـ - ${selectedCity.name}`}
                className="w-full h-auto rounded-xl border border-[#181A18]/10 shadow"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-[#181A18]/10 dark:border-white/10 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={async () => {
                  const res = await shareImsakiyaImageInApp(previewImage);
                  if (res.reason !== 'cancelled') showToast(res.message);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#14533C]/35 text-[#14533C] dark:text-[#66C7A3] text-xs font-semibold hover:bg-[#14533C]/10"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>مشاركة الصورة</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  const res = await saveImsakiyaImageInApp(previewImage);
                  showToast(res.message);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-bold hover:bg-[#0f422f]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>حفظ PNG</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
