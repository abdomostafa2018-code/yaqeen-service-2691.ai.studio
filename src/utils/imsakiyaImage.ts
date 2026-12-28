import type { DailyPrayerTimes } from '../types';
import { formatTimeAr } from './prayerTimes';

export interface ImsakiyaImageRow {
  ramadanDay: number;
  weekdayName: string;
  gregorianShort: string;
  imsak: Date;
  times: DailyPrayerTimes;
  isToday: boolean;
}

export interface ImsakiyaImageParams {
  ramadanYear: number;
  cityName: string;
  countryName: string;
  methodName: string;
  imsakMinutesBefore: number;
  hijriOffset: number;
  rows: ImsakiyaImageRow[];
  logoUrl?: string;
}

export interface ImsakiyaImageResult {
  blob: Blob;
  dataUrl: string;
  filename: string;
  mimeType: 'image/png';
  width: number;
  height: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function loadLogoImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Generates a high-resolution PNG image (`image/png`) of the FULL Ramadan Imsakiya table
 * matching Yaqeen's official emerald/gold/ivory visual identity with zero clipping.
 */
export async function renderImsakiyaPng(params: ImsakiyaImageParams): Promise<ImsakiyaImageResult> {
  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // ignore font wait errors
  }

  const width = 1440;
  const padX = 56;
  const headerH = 260;
  const tableHeaderH = 68;
  const rowH = 56;
  const footerH = 110;
  const tableTop = headerH + 34;
  const tableH = tableHeaderH + params.rows.length * rowH;
  const height = tableTop + tableH + footerH;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('تعذّر إنشاء لوحة الرسم لإنتاج صورة الإمساكية.');
  }

  const fontFamily = "'Cairo', 'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif";

  // Ivory background
  ctx.fillStyle = '#F7F4EC';
  ctx.fillRect(0, 0, width, height);

  // Decorative outer border
  ctx.strokeStyle = 'rgba(20, 83, 60, 0.22)';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 20, 20, width - 40, height - 40, 32);
  ctx.stroke();

  // Emerald gradient header
  const headerGrad = ctx.createLinearGradient(0, 0, width, headerH);
  headerGrad.addColorStop(0, '#0B2A20');
  headerGrad.addColorStop(0.55, '#14533C');
  headerGrad.addColorStop(1, '#1D6A4E');
  ctx.fillStyle = headerGrad;
  drawRoundedRect(ctx, 36, 36, width - 72, headerH - 20, 28);
  ctx.fill();

  // Gold accent border on header
  ctx.strokeStyle = 'rgba(226, 194, 122, 0.55)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 36, 36, width - 72, headerH - 20, 28);
  ctx.stroke();

  // Optional logo
  const logoImg = params.logoUrl ? await loadLogoImage(params.logoUrl) : null;
  if (logoImg) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.arc(width - 132, 118, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(logoImg, width - 172, 78, 80, 80);
    ctx.restore();
  }

  ctx.direction = 'rtl';
  ctx.textAlign = 'center';

  // Badge label
  ctx.fillStyle = '#F4D996';
  ctx.font = `700 24px ${fontFamily}`;
  ctx.fillText('يقين / Yaqeen · إمساكية شهر رمضان المبارك', width / 2, 102);

  // Main Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 46px ${fontFamily}`;
  ctx.fillText(`رمضان ${params.ramadanYear} هـ — ${params.cityName} (${params.countryName})`, width / 2, 168);

  // Method & Imsak subtitle
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.font = `500 22px ${fontFamily}`;
  const adjLabel = params.hijriOffset >= 0 ? `+${params.hijriOffset}` : String(params.hijriOffset);
  ctx.fillText(
    `طريقة الحساب: ${params.methodName}  ·  الإمساك قبل الفجر بـ ${params.imsakMinutesBefore} د  ·  ضبط الرؤية: ${adjLabel}`,
    width / 2,
    220
  );

  // Table card background
  const tableW = width - padX * 2;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, padX, tableTop, tableW, tableH, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(24, 26, 24, 0.14)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, padX, tableTop, tableW, tableH, 24);
  ctx.stroke();

  // Clip inside table card
  ctx.save();
  drawRoundedRect(ctx, padX, tableTop, tableW, tableH, 24);
  ctx.clip();

  // Columns right-to-left (total = 1328px)
  const cols: { label: string; width: number; accent?: string }[] = [
    { label: 'اليوم', width: 170, accent: '#14533C' },
    { label: 'الميلادي', width: 158 },
    { label: 'الإمساك', width: 140, accent: '#14533C' },
    { label: 'الفجر', width: 140 },
    { label: 'الشروق', width: 140 },
    { label: 'الظهر', width: 140 },
    { label: 'العصر', width: 140 },
    { label: 'المغرب', width: 160, accent: '#9A7B3E' },
    { label: 'العشاء', width: 140 },
  ];

  // Table header background
  ctx.fillStyle = '#EAE4D5';
  ctx.fillRect(padX, tableTop, tableW, tableHeaderH);

  let curRight = width - padX;
  const colCenters: number[] = [];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 22px ${fontFamily}`;
  for (const col of cols) {
    const cx = curRight - col.width / 2;
    colCenters.push(cx);
    ctx.fillStyle = col.accent ?? '#1F2421';
    ctx.fillText(col.label, cx, tableTop + tableHeaderH / 2);
    curRight -= col.width;
  }

  // Divider under table header
  ctx.strokeStyle = 'rgba(20, 83, 60, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, tableTop + tableHeaderH);
  ctx.lineTo(width - padX, tableTop + tableHeaderH);
  ctx.stroke();

  // Rows
  params.rows.forEach((row, idx) => {
    const y = tableTop + tableHeaderH + idx * rowH;
    if (row.isToday) {
      ctx.fillStyle = 'rgba(20, 83, 60, 0.14)';
      ctx.fillRect(padX, y, tableW, rowH);
    } else if (idx % 2 === 1) {
      ctx.fillStyle = '#FAF8F3';
      ctx.fillRect(padX, y, tableW, rowH);
    }

    const values = [
      `${row.ramadanDay} رمضان · ${row.weekdayName}`,
      row.gregorianShort,
      formatTimeAr(row.imsak),
      formatTimeAr(row.times.fajr),
      formatTimeAr(row.times.sunrise),
      formatTimeAr(row.times.dhuhr),
      formatTimeAr(row.times.asr),
      formatTimeAr(row.times.maghrib),
      formatTimeAr(row.times.isha),
    ];

    values.forEach((val, ci) => {
      const col = cols[ci];
      ctx.font = ci === 0
        ? `700 18px ${fontFamily}`
        : col.accent
        ? `700 21px ${fontFamily}`
        : `500 20px ${fontFamily}`;
      ctx.fillStyle = col.accent ?? '#262B28';
      ctx.fillText(val, colCenters[ci], y + rowH / 2);
    });

    // Row separator
    ctx.strokeStyle = 'rgba(24, 26, 24, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, y + rowH);
    ctx.lineTo(width - padX, y + rowH);
    ctx.stroke();
  });

  ctx.restore();

  // Footer note
  ctx.fillStyle = '#5A615D';
  ctx.font = `600 19px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    'ملاحظة: بداية الشهر ونهايته تخضعان للرؤية الشرعية الرسمية للهلال في بلدك · تقبّل الله صيامكم وقيامكم',
    width / 2,
    height - 62
  );
  ctx.fillStyle = '#14533C';
  ctx.font = `700 20px ${fontFamily}`;
  ctx.fillText('يقين / Yaqeen — كل الحقوق محفوظة', width / 2, height - 30);

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('تعذّر تحويل صورة الإمساكية إلى PNG.'));
      },
      'image/png',
      1.0
    );
  });

  const safeCity = params.cityName.replace(/\s+/g, '-').replace(/[^\u0600-\u06FFa-zA-Z0-9-]/g, '');
  const filename = `yaqeen-imsakiya-ramadan-${params.ramadanYear}-${safeCity || 'city'}.png`;

  return {
    blob,
    dataUrl,
    filename,
    mimeType: 'image/png',
    width,
    height,
  };
}

/**
 * Attempts to save the PNG image inside the app:
 * - On Android APK with `YaqeenNative.saveImageToGallery`, saves directly to MediaStore gallery (`Pictures/Yaqeen`).
 * - Otherwise triggers a direct PNG download (`image/png`) without leaving the screen or falling back to CSV/PDF.
 */
export async function saveImsakiyaImageInApp(result: ImsakiyaImageResult): Promise<{
  ok: boolean;
  mode: 'gallery' | 'download' | 'preview-only';
  message: string;
}> {
  const native = (window as unknown as {
    YaqeenNative?: {
      saveImageToGallery?: (base64DataUrl: string, filename: string, mimeType: string) => boolean;
    };
  }).YaqeenNative;

  if (native && typeof native.saveImageToGallery === 'function') {
    try {
      const saved = native.saveImageToGallery(result.dataUrl, result.filename, result.mimeType);
      if (saved) {
        return {
          ok: true,
          mode: 'gallery',
          message: 'تم حفظ صورة الإمساكية (PNG) داخل معرض الصور في مجلد Yaqeen بنجاح.',
        };
      }
      return {
        ok: false,
        mode: 'preview-only',
        message: 'تعذّر حفظ الصورة في معرض الصور حالياً (تحقق من صلاحية التخزين أو مساحة الهاتف). يمكنك الضغط المطوّل على المعاينة أدناه لحفظها.',
      };
    } catch {
      return {
        ok: false,
        mode: 'preview-only',
        message: 'تعذّر الحفظ التلقائي في معرض الصور. يمكنك حفظ الصورة PNG مباشرة من المعاينة المعروضة داخل الشاشة.',
      };
    }
  }

  try {
    const objectUrl = URL.createObjectURL(result.blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = result.filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    return {
      ok: true,
      mode: 'download',
      message: `تم حفظ إمساكية رمضان كصورة PNG عالية الجودة (${result.width}×${result.height}).`,
    };
  } catch {
    return {
      ok: false,
      mode: 'preview-only',
      message: 'المتصفح الحالي منع التنزيل المباشر. اضغط مطولاً على صورة الإمساكية أدناه لحفظها في جهازك.',
    };
  }
}

/**
 * Shares the actual PNG image file inside the app (never sends CSV/PDF/text/link fallback).
 */
export async function shareImsakiyaImageInApp(result: ImsakiyaImageResult): Promise<{
  ok: boolean;
  reason?: 'unsupported' | 'cancelled' | 'error';
  message: string;
}> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return {
      ok: false,
      reason: 'unsupported',
      message: 'ميزة مشاركة الصور مباشرة غير مدعومة في هذا المتصفح. يمكنك حفظ الصورة PNG من المعاينة أدناه ومشاركتها من معرض الصور.',
    };
  }

  try {
    const file = new File([result.blob], result.filename, { type: 'image/png' });
    if (navigator.canShare && !navigator.canShare({ files: [file] })) {
      return {
        ok: false,
        reason: 'unsupported',
        message: 'هذا الجهاز أو المتصفح لا يدعم مشاركة ملفات الصور (PNG) مباشرة من الويب. تم عرض الصورة أدناه لتتمكن من حفظها ومشاركتها.',
      };
    }
    await navigator.share({
      title: result.filename.replace(/\.png$/i, ''),
      files: [file],
    });
    return {
      ok: true,
      message: 'تمت مشاركة صورة الإمساكية (PNG) بنجاح.',
    };
  } catch (err) {
    const name = err instanceof Error ? err.name : '';
    if (name === 'AbortError') {
      return { ok: false, reason: 'cancelled', message: 'أُلغيت المشاركة.' };
    }
    return {
      ok: false,
      reason: 'error',
      message: 'تعذّرت مشاركة الصورة مباشرة. تم تجهيز صورة PNG داخل الشاشة لحفظها يدوياً.',
    };
  }
}
