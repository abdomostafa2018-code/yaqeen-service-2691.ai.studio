import { At as formatGregorianAr, Bt as formatCountdown, Ft as gregorianToHijri, Ht as getCityTimezoneOffsetHours, It as CALCULATION_METHODS, J as require_jsx_runtime, Lt as CITIES, Mt as getDateKey, Nn as Check, Ot as HIJRI_MONTHS, Qt as Sun, Tn as Download, Un as require_react, Ut as resolveCityTimezone, Vn as createLucideIcon, Vt as formatTimeAr, Wn as __toESM, Wt as X, _n as MapPin, jn as ChevronLeft, mn as Moon, pn as Navigation, yn as Image$1, zt as calculatePrayerTimes } from "./index-DE9t2BKo.js";
import { t as Bookmark } from "./bookmark-CIL5rH3p.js";
import { t as ChevronRight } from "./chevron-right-Vq7XZaCW.js";
import { t as Share2 } from "./share-2-C_Zw-ACc.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Printer = createLucideIcon("printer", [
	["path", {
		d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
		key: "143wyd"
	}],
	["path", {
		d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",
		key: "1itne7"
	}],
	["rect", {
		x: "6",
		y: "14",
		width: "12",
		height: "8",
		rx: "1",
		key: "1ue0tg"
	}]
]);
// src/utils/imsakiyaImage.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function drawRoundedRect(ctx, x, y, w, h, r) {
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
function loadLogoImage(src) {
	return new Promise((resolve) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = () => resolve(null);
		img.src = src;
	});
}
/**
* Generates a high-resolution PNG image (`image/png`) of the FULL Ramadan Imsakiya table
* matching Yaqeen's official emerald/gold/ivory visual identity with zero clipping.
*/
async function renderImsakiyaPng(params) {
	try {
		if (document.fonts?.ready) await document.fonts.ready;
	} catch {}
	const width = 1440;
	const padX = 56;
	const headerH = 260;
	const tableHeaderH = 68;
	const rowH = 56;
	const footerH = 110;
	const tableTop = 294;
	const tableH = tableHeaderH + params.rows.length * rowH;
	const height = tableTop + tableH + footerH;
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("تعذّر إنشاء لوحة الرسم لإنتاج صورة الإمساكية.");
	const fontFamily = "'Cairo', 'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif";
	ctx.fillStyle = "#F7F4EC";
	ctx.fillRect(0, 0, width, height);
	ctx.strokeStyle = "rgba(20, 83, 60, 0.22)";
	ctx.lineWidth = 4;
	drawRoundedRect(ctx, 20, 20, 1400, height - 40, 32);
	ctx.stroke();
	const headerGrad = ctx.createLinearGradient(0, 0, width, headerH);
	headerGrad.addColorStop(0, "#0B2A20");
	headerGrad.addColorStop(.55, "#14533C");
	headerGrad.addColorStop(1, "#1D6A4E");
	ctx.fillStyle = headerGrad;
	drawRoundedRect(ctx, 36, 36, 1368, 240, 28);
	ctx.fill();
	ctx.strokeStyle = "rgba(226, 194, 122, 0.55)";
	ctx.lineWidth = 3;
	drawRoundedRect(ctx, 36, 36, 1368, 240, 28);
	ctx.stroke();
	const logoImg = params.logoUrl ? await loadLogoImage(params.logoUrl) : null;
	if (logoImg) {
		ctx.save();
		ctx.fillStyle = "rgba(255,255,255,0.12)";
		ctx.beginPath();
		ctx.arc(1308, 118, 48, 0, Math.PI * 2);
		ctx.fill();
		ctx.drawImage(logoImg, 1268, 78, 80, 80);
		ctx.restore();
	}
	ctx.direction = "rtl";
	ctx.textAlign = "center";
	ctx.fillStyle = "#F4D996";
	ctx.font = `700 24px ${fontFamily}`;
	ctx.fillText("يقين / Yaqeen · إمساكية شهر رمضان المبارك", width / 2, 102);
	ctx.fillStyle = "#FFFFFF";
	ctx.font = `800 46px ${fontFamily}`;
	ctx.fillText(`رمضان ${params.ramadanYear} هـ — ${params.cityName} (${params.countryName})`, width / 2, 168);
	ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
	ctx.font = `500 22px ${fontFamily}`;
	const adjLabel = params.hijriOffset >= 0 ? `+${params.hijriOffset}` : String(params.hijriOffset);
	ctx.fillText(`طريقة الحساب: ${params.methodName}  ·  الإمساك قبل الفجر بـ ${params.imsakMinutesBefore} د  ·  ضبط الرؤية: ${adjLabel}`, width / 2, 220);
	const tableW = 1328;
	ctx.fillStyle = "#FFFFFF";
	drawRoundedRect(ctx, padX, tableTop, tableW, tableH, 24);
	ctx.fill();
	ctx.strokeStyle = "rgba(24, 26, 24, 0.14)";
	ctx.lineWidth = 2;
	drawRoundedRect(ctx, padX, tableTop, tableW, tableH, 24);
	ctx.stroke();
	ctx.save();
	drawRoundedRect(ctx, padX, tableTop, tableW, tableH, 24);
	ctx.clip();
	const cols = [
		{
			label: "اليوم",
			width: 170,
			accent: "#14533C"
		},
		{
			label: "الميلادي",
			width: 158
		},
		{
			label: "الإمساك",
			width: 140,
			accent: "#14533C"
		},
		{
			label: "الفجر",
			width: 140
		},
		{
			label: "الشروق",
			width: 140
		},
		{
			label: "الظهر",
			width: 140
		},
		{
			label: "العصر",
			width: 140
		},
		{
			label: "المغرب",
			width: 160,
			accent: "#9A7B3E"
		},
		{
			label: "العشاء",
			width: 140
		}
	];
	ctx.fillStyle = "#EAE4D5";
	ctx.fillRect(padX, tableTop, tableW, tableHeaderH);
	let curRight = 1384;
	const colCenters = [];
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.font = `700 22px ${fontFamily}`;
	for (const col of cols) {
		const cx = curRight - col.width / 2;
		colCenters.push(cx);
		ctx.fillStyle = col.accent ?? "#1F2421";
		ctx.fillText(col.label, cx, 328);
		curRight -= col.width;
	}
	ctx.strokeStyle = "rgba(20, 83, 60, 0.22)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(padX, 362);
	ctx.lineTo(1384, 362);
	ctx.stroke();
	params.rows.forEach((row, idx) => {
		const y = 362 + idx * rowH;
		if (row.isToday) {
			ctx.fillStyle = "rgba(20, 83, 60, 0.14)";
			ctx.fillRect(padX, y, tableW, rowH);
		} else if (idx % 2 === 1) {
			ctx.fillStyle = "#FAF8F3";
			ctx.fillRect(padX, y, tableW, rowH);
		}
		[
			`${row.ramadanDay} رمضان · ${row.weekdayName}`,
			row.gregorianShort,
			formatTimeAr(row.imsak),
			formatTimeAr(row.times.fajr),
			formatTimeAr(row.times.sunrise),
			formatTimeAr(row.times.dhuhr),
			formatTimeAr(row.times.asr),
			formatTimeAr(row.times.maghrib),
			formatTimeAr(row.times.isha)
		].forEach((val, ci) => {
			const col = cols[ci];
			ctx.font = ci === 0 ? `700 18px ${fontFamily}` : col.accent ? `700 21px ${fontFamily}` : `500 20px ${fontFamily}`;
			ctx.fillStyle = col.accent ?? "#262B28";
			ctx.fillText(val, colCenters[ci], y + rowH / 2);
		});
		ctx.strokeStyle = "rgba(24, 26, 24, 0.08)";
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.moveTo(padX, y + rowH);
		ctx.lineTo(1384, y + rowH);
		ctx.stroke();
	});
	ctx.restore();
	ctx.fillStyle = "#5A615D";
	ctx.font = `600 19px ${fontFamily}`;
	ctx.textAlign = "center";
	ctx.fillText("ملاحظة: بداية الشهر ونهايته تخضعان للرؤية الشرعية الرسمية للهلال في بلدك · تقبّل الله صيامكم وقيامكم", width / 2, height - 62);
	ctx.fillStyle = "#14533C";
	ctx.font = `700 20px ${fontFamily}`;
	ctx.fillText("يقين / Yaqeen — كل الحقوق محفوظة", width / 2, height - 30);
	const dataUrl = canvas.toDataURL("image/png");
	const blob = await new Promise((resolve, reject) => {
		canvas.toBlob((b) => {
			if (b) resolve(b);
			else reject(/* @__PURE__ */ new Error("تعذّر تحويل صورة الإمساكية إلى PNG."));
		}, "image/png", 1);
	});
	const safeCity = params.cityName.replace(/\s+/g, "-").replace(/[^\u0600-\u06FFa-zA-Z0-9-]/g, "");
	return {
		blob,
		dataUrl,
		filename: `yaqeen-imsakiya-ramadan-${params.ramadanYear}-${safeCity || "city"}.png`,
		mimeType: "image/png",
		width,
		height
	};
}
/**
* Attempts to save the PNG image inside the app:
* - On Android APK with `YaqeenNative.saveImageToGallery`, saves directly to MediaStore gallery (`Pictures/Yaqeen`).
* - Otherwise triggers a direct PNG download (`image/png`) without leaving the screen or falling back to CSV/PDF.
*/
async function saveImsakiyaImageInApp(result) {
	const native = window.YaqeenNative;
	if (native && typeof native.saveImageToGallery === "function") try {
		if (native.saveImageToGallery(result.dataUrl, result.filename, result.mimeType)) return {
			ok: true,
			mode: "gallery",
			message: "تم حفظ صورة الإمساكية (PNG) داخل معرض الصور في مجلد Yaqeen بنجاح."
		};
		return {
			ok: false,
			mode: "preview-only",
			message: "تعذّر حفظ الصورة في معرض الصور حالياً (تحقق من صلاحية التخزين أو مساحة الهاتف). يمكنك الضغط المطوّل على المعاينة أدناه لحفظها."
		};
	} catch {
		return {
			ok: false,
			mode: "preview-only",
			message: "تعذّر الحفظ التلقائي في معرض الصور. يمكنك حفظ الصورة PNG مباشرة من المعاينة المعروضة داخل الشاشة."
		};
	}
	try {
		const objectUrl = URL.createObjectURL(result.blob);
		const a = document.createElement("a");
		a.href = objectUrl;
		a.download = result.filename;
		a.rel = "noopener";
		document.body.appendChild(a);
		a.click();
		a.remove();
		window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
		return {
			ok: true,
			mode: "download",
			message: `تم حفظ إمساكية رمضان كصورة PNG عالية الجودة (${result.width}×${result.height}).`
		};
	} catch {
		return {
			ok: false,
			mode: "preview-only",
			message: "المتصفح الحالي منع التنزيل المباشر. اضغط مطولاً على صورة الإمساكية أدناه لحفظها في جهازك."
		};
	}
}
/**
* Shares the actual PNG image file inside the app (never sends CSV/PDF/text/link fallback).
*/
async function shareImsakiyaImageInApp(result) {
	if (typeof navigator === "undefined" || typeof navigator.share !== "function") return {
		ok: false,
		reason: "unsupported",
		message: "ميزة مشاركة الصور مباشرة غير مدعومة في هذا المتصفح. يمكنك حفظ الصورة PNG من المعاينة أدناه ومشاركتها من معرض الصور."
	};
	try {
		const file = new File([result.blob], result.filename, { type: "image/png" });
		if (navigator.canShare && !navigator.canShare({ files: [file] })) return {
			ok: false,
			reason: "unsupported",
			message: "هذا الجهاز أو المتصفح لا يدعم مشاركة ملفات الصور (PNG) مباشرة من الويب. تم عرض الصورة أدناه لتتمكن من حفظها ومشاركتها."
		};
		await navigator.share({
			title: result.filename.replace(/\.png$/i, ""),
			files: [file]
		});
		return {
			ok: true,
			message: "تمت مشاركة صورة الإمساكية (PNG) بنجاح."
		};
	} catch (err) {
		if ((err instanceof Error ? err.name : "") === "AbortError") return {
			ok: false,
			reason: "cancelled",
			message: "أُلغيت المشاركة."
		};
		return {
			ok: false,
			reason: "error",
			message: "تعذّرت مشاركة الصورة مباشرة. تم تجهيز صورة PNG داخل الشاشة لحفظها يدوياً."
		};
	}
}
// src/components/RamadanImsakiyaView.tsx
var import_jsx_runtime = require_jsx_runtime();
var SAVED_KEY = "yaqeen_saved_imsakiya_v1";
function findRamadanDaysForHijriYear(targetHijriYear, referenceDate, dayAdjustment) {
	const approxYearDiff = targetHijriYear - gregorianToHijri(referenceDate, dayAdjustment).year;
	const center = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate() + Math.round(approxYearDiff * 354.36));
	const start = new Date(center.getFullYear(), center.getMonth(), center.getDate() - 210);
	const days = [];
	for (let i = 0; i < 450; i++) {
		const candidate = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i, 12, 0, 0, 0);
		const h = gregorianToHijri(candidate, dayAdjustment);
		if (h.year === targetHijriYear && h.month === 9) days.push(candidate);
		else if (days.length > 0 && h.month !== 9) break;
	}
	return days;
}
function RamadanImsakiyaView({ now, selectedCity, onSelectCity, methodId, onSelectMethod, hijriOffset }) {
	const todayHijri = import_react.useMemo(() => gregorianToHijri(now, hijriOffset), [now, hijriOffset]);
	const defaultRamadanYear = todayHijri.month > 9 ? todayHijri.year + 1 : todayHijri.year;
	const [ramadanYear, setRamadanYear] = import_react.useState(defaultRamadanYear);
	const [imsakMinutesBefore, setImsakMinutesBefore] = import_react.useState(10);
	const [selectedDayIndex, setSelectedDayIndex] = import_react.useState(0);
	const [gpsStatus, setGpsStatus] = import_react.useState("idle");
	const [feedback, setFeedback] = import_react.useState(null);
	const [imageBusy, setImageBusy] = import_react.useState(false);
	const [previewImage, setPreviewImage] = import_react.useState(null);
	const [isSaved, setIsSaved] = import_react.useState(() => {
		try {
			const raw = localStorage.getItem(SAVED_KEY);
			if (!raw) return false;
			const parsed = JSON.parse(raw);
			return parsed.year === defaultRamadanYear && parsed.cityId === selectedCity.id && parsed.methodId === methodId;
		} catch {
			return false;
		}
	});
	const sortedCities = import_react.useMemo(() => {
		return {
			egypt: CITIES.filter((c) => c.country === "مصر"),
			ksa: CITIES.filter((c) => c.country === "السعودية"),
			others: CITIES.filter((c) => c.country !== "مصر" && c.country !== "السعودية")
		};
	}, []);
	const todayKey = getDateKey(now);
	const rows = import_react.useMemo(() => {
		const dates = findRamadanDaysForHijriYear(ramadanYear, now, hijriOffset);
		const cityTz = resolveCityTimezone(selectedCity);
		return dates.map((d, idx) => {
			const offsetHours = getCityTimezoneOffsetHours(d, cityTz, selectedCity.timezoneOffset);
			const times = calculatePrayerTimes(d, selectedCity.lat, selectedCity.lng, methodId, offsetHours);
			const imsak = /* @__PURE__ */ new Date(times.fajr.getTime() - imsakMinutesBefore * 60 * 1e3);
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
				isToday: dKey === todayKey
			};
		});
	}, [
		ramadanYear,
		selectedCity,
		methodId,
		imsakMinutesBefore,
		hijriOffset,
		todayKey
	]);
	import_react.useEffect(() => {
		const todayIdx = rows.findIndex((r) => r.isToday);
		if (todayIdx >= 0) setSelectedDayIndex(todayIdx);
		else if (selectedDayIndex >= rows.length) setSelectedDayIndex(0);
	}, [rows, selectedDayIndex]);
	import_react.useEffect(() => {
		try {
			const raw = localStorage.getItem(SAVED_KEY);
			if (!raw) {
				setIsSaved(false);
				return;
			}
			const parsed = JSON.parse(raw);
			setIsSaved(parsed.year === ramadanYear && parsed.cityId === selectedCity.id && parsed.methodId === methodId);
		} catch {
			setIsSaved(false);
		}
	}, [
		ramadanYear,
		selectedCity.id,
		methodId
	]);
	const activeRow = rows[selectedDayIndex] ?? rows[0];
	const methodName = CALCULATION_METHODS.find((m) => m.id === methodId)?.name ?? methodId;
	const liveCountdowns = import_react.useMemo(() => {
		const cityTz = resolveCityTimezone(selectedCity);
		const noonToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
		const noonTomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12, 0, 0, 0);
		const tToday = calculatePrayerTimes(noonToday, selectedCity.lat, selectedCity.lng, methodId, getCityTimezoneOffsetHours(noonToday, cityTz, selectedCity.timezoneOffset));
		const tTomorrow = calculatePrayerTimes(noonTomorrow, selectedCity.lat, selectedCity.lng, methodId, getCityTimezoneOffsetHours(noonTomorrow, cityTz, selectedCity.timezoneOffset));
		const nextIftar = now.getTime() < tToday.maghrib.getTime() ? tToday.maghrib : tTomorrow.maghrib;
		const imsakToday = /* @__PURE__ */ new Date(tToday.fajr.getTime() - imsakMinutesBefore * 60 * 1e3);
		const imsakTomorrow = /* @__PURE__ */ new Date(tTomorrow.fajr.getTime() - imsakMinutesBefore * 60 * 1e3);
		const nextSuhoorEnd = now.getTime() < imsakToday.getTime() ? imsakToday : imsakTomorrow;
		return {
			iftarMs: Math.max(0, nextIftar.getTime() - now.getTime()),
			suhoorMs: Math.max(0, nextSuhoorEnd.getTime() - now.getTime()),
			iftarTime: nextIftar,
			suhoorTime: nextSuhoorEnd,
			isInRamadan: todayHijri.month === 9,
			firstDayDate: rows[0]?.date ?? null
		};
	}, [
		now,
		selectedCity,
		methodId,
		imsakMinutesBefore,
		todayHijri.month,
		rows
	]);
	const showToast = (msg) => {
		setFeedback(msg);
		window.setTimeout(() => setFeedback(null), 3200);
	};
	const handleLocateMe = () => {
		if (!navigator.geolocation) {
			setGpsStatus("error");
			return;
		}
		setGpsStatus("loading");
		navigator.geolocation.getCurrentPosition((pos) => {
			const tzHours = -(/* @__PURE__ */ new Date()).getTimezoneOffset() / 60;
			let deviceTz;
			try {
				deviceTz = Intl.DateTimeFormat().resolvedOptions().timeZone || void 0;
			} catch {
				deviceTz = void 0;
			}
			onSelectCity({
				id: "custom-gps",
				name: "موقعي الحالي",
				country: "إحداثيات الجهاز",
				lat: Number(pos.coords.latitude.toFixed(4)),
				lng: Number(pos.coords.longitude.toFixed(4)),
				timezoneOffset: tzHours,
				timezone: deviceTz,
				method: methodId
			});
			setGpsStatus("idle");
		}, () => setGpsStatus("error"), { timeout: 8e3 });
	};
	const handleSave = () => {
		try {
			localStorage.setItem(SAVED_KEY, JSON.stringify({
				year: ramadanYear,
				cityId: selectedCity.id,
				cityName: selectedCity.name,
				methodId,
				imsakMinutesBefore,
				savedAt: Date.now()
			}));
			setIsSaved(true);
			showToast("تم حفظ إمساكية رمضان محليًا على جهازك بنجاح.");
		} catch {
			showToast("تعذّر الحفظ المحلي — تحقق من مساحة التخزين.");
		}
	};
	const buildCurrentImsakiyaImage = async () => {
		return renderImsakiyaPng({
			ramadanYear,
			cityName: selectedCity.name,
			countryName: selectedCity.country,
			methodName,
			imsakMinutesBefore,
			hijriOffset,
			rows,
			logoUrl: "/assets/aistudio/1798094135503_624735d2.png"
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
			showToast(err instanceof Error ? `تعذّر إنشاء صورة الإمساكية: ${err.message}` : "تعذّر إنشاء صورة الإمساكية حالياً.");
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
			if (shareRes.reason !== "cancelled") showToast(shareRes.message);
		} catch (err) {
			showToast(err instanceof Error ? `تعذّر تجهيز صورة الإمساكية للمشاركة: ${err.message}` : "تعذّر تجهيز صورة الإمساكية للمشاركة حالياً.");
		} finally {
			setImageBusy(false);
		}
	};
	const handlePrint = () => {
		window.print();
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "max-w-6xl mx-auto space-y-6 pb-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "rounded-3xl bg-gradient-to-l from-[#0B2A20] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2 max-w-2xl",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Moon, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إمساكية شهر رمضان المبارك · حساب فلكي دقيق مع التوقيت الصيفي" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
								className: "text-2xl sm:text-3xl font-bold",
								children: [
									"إمساكية رمضان ",
									ramadanYear,
									" هـ — ",
									selectedCity.name
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs sm:text-sm text-white/85 leading-relaxed",
								children: [
									"تُحسب جميع المواقيت مباشرةً وفق إعدادات يقين الفلكية المعتمدة (",
									methodName,
									") بدون أي مواعيد ثابتة أو تقريبية، مع مراعاة التوقيت الصيفي لكل مدينة تلقائياً."
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2 print:hidden",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handleSave,
								className: `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${isSaved ? "bg-[#E2C27A] text-[#0E241C] border-[#E2C27A]" : "bg-white/12 text-white border-white/25 hover:bg-white/20"}`,
								children: [isSaved ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isSaved ? "محفوظة" : "حفظ" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: imageBusy,
								onClick: () => void handleShare(),
								className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/12 text-white border border-white/25 hover:bg-white/20 disabled:opacity-60",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: imageBusy ? "جاري التجهيز..." : "مشاركة صورة" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handlePrint,
								className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/12 text-white border border-white/25 hover:bg-white/20",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "طباعة" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: imageBusy,
								onClick: () => void handleSaveAsImage(),
								className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#E2C27A] text-[#0E241C] hover:bg-[#ecd394] disabled:opacity-60",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Image$1, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: imageBusy ? "جاري الرسم..." : "حفظ صورة PNG" })]
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-black/25 border border-white/15 p-4 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-[#F4D996] font-semibold",
							children: "موعد الإفطار القادم (المغرب)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-bold mt-0.5 tabular-nums",
							children: formatTimeAr(liveCountdowns.iftarTime)
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							dir: "ltr",
							className: "font-mono text-lg sm:text-xl font-bold text-[#F4D996] tabular-nums",
							children: formatCountdown(liveCountdowns.iftarMs)
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-black/25 border border-white/15 p-4 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-[#9DE4C7] font-semibold",
							children: "نهاية السحور والإمساك القادم"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-bold mt-0.5 tabular-nums",
							children: formatTimeAr(liveCountdowns.suhoorTime)
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							dir: "ltr",
							className: "font-mono text-lg sm:text-xl font-bold text-[#9DE4C7] tabular-nums",
							children: formatCountdown(liveCountdowns.suhoorMs)
						})]
					})]
				})]
			}),
			feedback && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-xl bg-[#14533C]/10 dark:bg-[#2F8B69]/20 border border-[#14533C]/30 px-4 py-2.5 text-xs font-medium text-[#14533C] dark:text-[#84D4B5]",
				children: feedback
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 print:hidden",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#575A55] dark:text-[#B4B9B3] block space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1 font-medium",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "w-3.5 h-3.5 text-[#14533C] dark:text-[#66C7A3]" }), "الدولة والمدينة"]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: selectedCity.id,
							onChange: (e) => {
								const city = CITIES.find((c) => c.id === e.target.value);
								if (city) {
									onSelectCity(city);
									onSelectMethod(city.method);
								}
							},
							className: "w-full px-3 py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm text-[#181A18] dark:text-[#F2EFE9]",
							children: [
								selectedCity.id === "custom-gps" && /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "custom-gps",
									children: "موقعي الحالي (GPS)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("optgroup", {
									label: "مصر",
									children: sortedCities.egypt.map((c) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: c.id,
										children: [
											c.name,
											" — ",
											c.country
										]
									}, c.id))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("optgroup", {
									label: "المملكة العربية السعودية",
									children: sortedCities.ksa.map((c) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: c.id,
										children: [
											c.name,
											" — ",
											c.country
										]
									}, c.id))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("optgroup", {
									label: "دول ومدن أخرى",
									children: sortedCities.others.map((c) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: c.id,
										children: [
											c.name,
											" — ",
											c.country
										]
									}, c.id))
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#575A55] dark:text-[#B4B9B3] block space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-medium block",
							children: "طريقة الحساب المعتمدة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
							value: methodId,
							onChange: (e) => onSelectMethod(e.target.value),
							className: "w-full px-3 py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm text-[#181A18] dark:text-[#F2EFE9]",
							children: CALCULATION_METHODS.map((m) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: m.id,
								children: m.name
							}, m.id))
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs text-[#575A55] dark:text-[#B4B9B3] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-medium block",
							children: "سنة رمضان الهجرية"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setRamadanYear((y) => y - 1),
									className: "w-9 h-9 rounded-xl border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#EFECE5] dark:hover:bg-white/10",
									"aria-label": "السنة السابقة",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex-1 text-center font-bold text-sm text-[#14533C] dark:text-[#66C7A3] tabular-nums py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/10 dark:border-white/10",
									children: [ramadanYear, " هـ"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setRamadanYear((y) => y + 1),
									className: "w-9 h-9 rounded-xl border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#EFECE5] dark:hover:bg-white/10",
									"aria-label": "السنة التالية",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-end gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "flex-1 text-xs text-[#575A55] dark:text-[#B4B9B3] space-y-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-medium block",
								children: "الإمساك قبل الفجر"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: imsakMinutesBefore,
								onChange: (e) => setImsakMinutesBefore(Number(e.target.value)),
								className: "w-full px-3 py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm text-[#181A18] dark:text-[#F2EFE9]",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: 10,
										children: "١٠ دقائق"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: 15,
										children: "١٥ دقيقة"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: 20,
										children: "٢٠ دقيقة"
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleLocateMe,
							title: "استخدام موقعي الحالي",
							className: "h-9 px-3 rounded-xl border border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C] hover:text-white transition-colors text-xs font-medium inline-flex items-center gap-1 shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Navigation, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: gpsStatus === "loading" ? "..." : "موقعي" })]
						})]
					})
				]
			}),
			activeRow && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#16211C] border border-[#C9B382]/45 p-5 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
						children: [
							activeRow.isToday ? "اليوم المبارك · " : "",
							"اليوم ",
							activeRow.ramadanDay,
							" من رمضان ",
							ramadanYear,
							" هـ"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] mt-0.5",
						children: formatGregorianAr(activeRow.date)
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 print:hidden",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							disabled: selectedDayIndex <= 0,
							onClick: () => setSelectedDayIndex((i) => Math.max(0, i - 1)),
							className: "px-3 py-1.5 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-semibold disabled:opacity-40 hover:bg-white dark:hover:bg-white/10",
							children: "اليوم السابق"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							disabled: selectedDayIndex >= rows.length - 1,
							onClick: () => setSelectedDayIndex((i) => Math.min(rows.length - 1, i + 1)),
							className: "px-3 py-1.5 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-semibold disabled:opacity-40 hover:bg-white dark:hover:bg-white/10",
							children: "اليوم التالي"
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-center",
					children: [
						{
							label: "الإمساك",
							value: activeRow.imsak,
							accent: true
						},
						{
							label: "الفجر (السحور)",
							value: activeRow.times.fajr,
							accent: false
						},
						{
							label: "الشروق",
							value: activeRow.times.sunrise,
							icon: Sun
						},
						{
							label: "الظهر",
							value: activeRow.times.dhuhr
						},
						{
							label: "العصر",
							value: activeRow.times.asr
						},
						{
							label: "المغرب (الإفطار)",
							value: activeRow.times.maghrib,
							accent: true
						},
						{
							label: "العشاء",
							value: activeRow.times.isha
						}
					].map((cell) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `rounded-xl p-3 border ${cell.accent ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#101A16] border-[#181A18]/10 dark:border-white/10 text-[#181A18] dark:text-[#F2EFE9]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[11px] opacity-80",
							children: cell.label
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-sm sm:text-base font-bold tabular-nums mt-1",
							children: formatTimeAr(cell.value)
						})]
					}, cell.label))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-hidden",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "px-4 py-3 border-b border-[#181A18]/8 dark:border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E625D] dark:text-[#A5AEA8]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "font-semibold text-[#181A18] dark:text-[#F2EFE9]",
						children: [
							"جدول إمساكية شهر رمضان كاملاً (",
							rows.length,
							" يوماً)"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
						"ملاحظة: بداية الشهر ونهايته تخضعان للرؤية الشرعية الرسمية للهلال في بلدك (ضبط اليوم: ",
						hijriOffset >= 0 ? `+${hijriOffset}` : hijriOffset,
						")."
					] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
						className: "w-full text-xs sm:text-sm text-right border-collapse",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							className: "bg-[#F3F0EA] dark:bg-[#18241F] text-[#2A2E2A] dark:text-[#E5EAE6] border-b border-[#181A18]/10 dark:border-white/10",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap",
									children: "اليوم"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap",
									children: "التاريخ"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap text-[#14533C] dark:text-[#66C7A3]",
									children: "الإمساك"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap",
									children: "الفجر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap",
									children: "الشروق"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap",
									children: "الظهر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap",
									children: "العصر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap text-[#9A7B3E] dark:text-[#E2C27A]",
									children: "المغرب (الإفطار)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold whitespace-nowrap",
									children: "العشاء"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", { children: rows.map((row, idx) => {
							const selected = idx === selectedDayIndex;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								onClick: () => setSelectedDayIndex(idx),
								className: `cursor-pointer border-b border-[#181A18]/6 dark:border-white/6 transition-colors ${row.isToday ? "bg-[#14533C]/12 dark:bg-[#2F8B69]/25 font-semibold" : selected ? "bg-[#FBF6EA] dark:bg-[#1B261F]" : "hover:bg-[#F8F6F1] dark:hover:bg-white/5"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
										className: "py-2.5 px-3 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
											children: [row.ramadanDay, " رمضان"]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "block text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]",
											children: [row.weekdayName, row.isToday ? " (اليوم)" : ""]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap text-[#4F534E] dark:text-[#C5CCC7] tabular-nums",
										children: row.gregorianShort
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
										children: formatTimeAr(row.imsak)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap tabular-nums",
										children: formatTimeAr(row.times.fajr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap tabular-nums opacity-80",
										children: formatTimeAr(row.times.sunrise)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap tabular-nums",
										children: formatTimeAr(row.times.dhuhr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap tabular-nums",
										children: formatTimeAr(row.times.asr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap font-bold text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums",
										children: formatTimeAr(row.times.maghrib)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-3 whitespace-nowrap tabular-nums",
										children: formatTimeAr(row.times.isha)
									})
								]
							}, row.dateKey);
						}) })]
					})
				})]
			}),
			previewImage && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 print:hidden",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-3xl max-h-[90vh] rounded-3xl bg-white dark:bg-[#121A17] border border-[#E2C27A]/40 overflow-hidden flex flex-col shadow-2xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-5 py-3.5 border-b border-[#181A18]/10 dark:border-white/10 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-sm font-bold text-[#181A18] dark:text-[#F2EFE9]",
								children: "معاينة صورة إمساكية رمضان (PNG)"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]",
								children: [
									previewImage.width,
									"×",
									previewImage.height,
									" بكسل · ",
									selectedCity.name,
									" · رمضان ",
									ramadanYear,
									" هـ"
								]
							})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setPreviewImage(null),
								"aria-label": "إغلاق معاينة الصورة",
								className: "w-8 h-8 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex-1 overflow-auto p-4 bg-[#EFECE5] dark:bg-[#0A100E]",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: previewImage.dataUrl,
								alt: `إمساكية رمضان ${ramadanYear} هـ - ${selectedCity.name}`,
								className: "w-full h-auto rounded-xl border border-[#181A18]/10 shadow"
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-5 py-3.5 border-t border-[#181A18]/10 dark:border-white/10 flex flex-wrap items-center justify-end gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: async () => {
									const res = await shareImsakiyaImageInApp(previewImage);
									if (res.reason !== "cancelled") showToast(res.message);
								},
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#14533C]/35 text-[#14533C] dark:text-[#66C7A3] text-xs font-semibold hover:bg-[#14533C]/10",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة الصورة" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: async () => {
									const res = await saveImsakiyaImageInApp(previewImage);
									showToast(res.message);
								},
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-bold hover:bg-[#0f422f]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حفظ PNG" })]
							})]
						})
					]
				})
			})
		]
	});
}
export { RamadanImsakiyaView };
