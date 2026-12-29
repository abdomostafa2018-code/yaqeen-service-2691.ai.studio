import { B as useOnlineStatus, Et as toArabicIndic, Gt as WifiOff, J as require_jsx_runtime, Pt as getUpcomingOccasions, Un as require_react, Vn as createLucideIcon, Wn as __toESM, en as Sparkles, nn as SlidersHorizontal } from "./index-DE9t2BKo.js";
import { t as CalendarDays } from "./calendar-days-LnHK0apZ.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Globe = createLucideIcon("globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		key: "13o1zl"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wifi = createLucideIcon("wifi", [
	["path", {
		d: "M12 20h.01",
		key: "zekei9"
	}],
	["path", {
		d: "M2 8.82a15 15 0 0 1 20 0",
		key: "dnpr2z"
	}],
	["path", {
		d: "M5 12.859a10 10 0 0 1 14 0",
		key: "1x1e6c"
	}],
	["path", {
		d: "M8.5 16.429a5 5 0 0 1 7 0",
		key: "1bycff"
	}]
]);
// src/components/UpcomingOccasionsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var COUNTRY_SIGHTING_OFFSETS = [
	{
		id: "auto-sa",
		label: "السعودية (أم القرى)",
		offset: 0,
		note: "التقويم الرسمي المعتمد — الافتراضي"
	},
	{
		id: "eg",
		label: "مصر (دار الإفتاء)",
		offset: 0,
		note: "يتبع الرؤية الشرعية المحلية"
	},
	{
		id: "ae",
		label: "الإمارات / قطر / الكويت / البحرين",
		offset: 0,
		note: "متوافق غالباً مع الرؤية الخليجية"
	},
	{
		id: "jo",
		label: "الأردن / فلسطين / لبنان / سوريا",
		offset: 0,
		note: "يتبع لجان الهلال المحلية"
	},
	{
		id: "ma",
		label: "المغرب / موريتانيا",
		offset: -1,
		note: "غالباً بفارق يوم عن الشرق الأوسط"
	},
	{
		id: "dz",
		label: "الجزائر / تونس / ليبيا",
		offset: 0,
		note: "يتبع الرؤية الشرعية الرسمية"
	},
	{
		id: "intl",
		label: "أوروبا / أمريكا (تقويم فلكي)",
		offset: 0,
		note: "اضبط يدوياً إذا أعلنت لجنتك المحلية فارقاً"
	}
];
function splitCountdown(targetMs, nowMs) {
	const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1e3));
	return {
		days: Math.floor(diffSec / 86400),
		hours: Math.floor(diffSec % 86400 / 3600),
		minutes: Math.floor(diffSec % 3600 / 60),
		seconds: diffSec % 60
	};
}
function UpcomingOccasionsView({ now, hijriOffset, onChangeHijriOffset }) {
	const isOnline = useOnlineStatus();
	const [selectedCountryId, setSelectedCountryId] = import_react.useState(() => {
		try {
			return localStorage.getItem("yaqeen_sighting_country") || "auto-sa";
		} catch {
			return "auto-sa";
		}
	});
	const handleSelectCountry = (id) => {
		setSelectedCountryId(id);
		try {
			localStorage.setItem("yaqeen_sighting_country", id);
		} catch {}
		const found = COUNTRY_SIGHTING_OFFSETS.find((c) => c.id === id);
		if (found) onChangeHijriOffset(found.offset);
	};
	const dateStamp = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${hijriOffset}`;
	const occasions = import_react.useMemo(() => getUpcomingOccasions(now, hijriOffset), [dateStamp]);
	const nowMs = now.getTime();
	const nearest = occasions[0];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#D4B46E] text-[#111A16] mb-2",
						children: "NEW جديد"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
						className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "المناسبات القادمة" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
						children: "المناسبات الإسلامية المباركة فقط مع عدّاد تنازلي مباشر باليوم والساعة والدقيقة والثانية."
					})
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 self-start",
					children: isOnline ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Wifi, { className: "w-3.5 h-3.5 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "متصل · محدّث تلقائياً" })] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, { className: "w-3.5 h-3.5 text-[#9A7B3E]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "يعمل بدون إنترنت" })] })
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#C9B382]/45 p-5 sm:p-6 shadow-sm space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "inline-flex items-center gap-2 text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Globe, { className: "w-4 h-4 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ضبط فرق الرؤية الشرعية حسب بلدك" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: "يتحدث التاريخ تلقائياً عند الاتصال بالإنترنت ويعمل أيضاً بدونه في كل الأوقات."
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
						value: selectedCountryId,
						onChange: (e) => handleSelectCountry(e.target.value),
						className: "px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0B1210] border border-[#181A18]/15 dark:border-white/15 text-xs sm:text-sm font-medium min-w-[240px]",
						children: COUNTRY_SIGHTING_OFFSETS.map((c) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
							value: c.id,
							children: c.label
						}, c.id))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pt-4 border-t border-[#181A18]/8 dark:border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4F534E] dark:text-[#C5CBC6]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(SlidersHorizontal, { className: "w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تعديل يدوي لفرق الرؤية (الافتراضي: ٠)" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "inline-flex items-center gap-2 bg-[#F8F6F1] dark:bg-[#0B1210] p-1 rounded-2xl border border-[#181A18]/10 dark:border-white/10 self-start sm:self-auto",
						children: [
							{
								val: -1,
								label: "− يوم"
							},
							{
								val: 0,
								label: "افتراضي (٠)"
							},
							{
								val: 1,
								label: "+ يوم"
							}
						].map((opt) => {
							const active = hijriOffset === opt.val;
							return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onChangeHijriOffset(opt.val),
								className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${active ? "bg-[#14533C] text-white shadow-sm" : "text-[#5E625D] dark:text-[#A5AEA8] hover:text-[#181A18] dark:hover:text-white"}`,
								children: opt.label
							}, opt.val);
						})
					})]
				})]
			}),
			nearest && (() => {
				const cd = splitCountdown(nearest.gregorianDate.getTime(), nowMs);
				return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-3xl bg-gradient-to-l from-[#0B2D21] via-[#14533C] to-[#1D6B4F] text-white p-6 sm:p-8 border border-[#E2C27A]/40 shadow-lg space-y-5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6DF9F]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "أقرب مناسبة إسلامية قادمة" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-xs text-white/80",
								children: [
									nearest.hijriLabel,
									" ·",
									" ",
									nearest.gregorianDate.toLocaleDateString("ar-EG", {
										day: "numeric",
										month: "long",
										year: "numeric"
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-2xl sm:text-4xl font-bold",
							children: nearest.title
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed",
							children: nearest.description
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-4 gap-2.5 sm:gap-4 max-w-xl",
							children: [
								{
									label: "يوم",
									val: cd.days
								},
								{
									label: "ساعة",
									val: cd.hours
								},
								{
									label: "دقيقة",
									val: cd.minutes
								},
								{
									label: "ثانية",
									val: cd.seconds
								}
							].map((u) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl bg-black/25 border border-white/15 py-3 px-2 text-center backdrop-blur-sm",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-2xl sm:text-3xl font-bold tabular-nums text-[#F6DF9F]",
									children: u.val < 10 ? `٠${toArabicIndic(u.val)}` : toArabicIndic(u.val)
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[11px] text-white/80 mt-0.5",
									children: u.label
								})]
							}, u.label))
						})
					]
				});
			})(),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: occasions.map((occ) => {
					const cd = splitCountdown(occ.gregorianDate.getTime(), nowMs);
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-4 flex flex-col justify-between",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-base sm:text-lg font-bold text-[#181A18] dark:text-[#F2EFE9]",
										children: occ.title
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#9A7B3E] dark:text-[#E2C27A] font-medium mt-0.5",
										children: occ.hijriLabel
									})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] bg-[#F8F6F1] dark:bg-[#0B1210] px-2.5 py-1 rounded-lg shrink-0",
										children: occ.gregorianDate.toLocaleDateString("ar-EG", {
											day: "numeric",
											month: "short",
											year: "numeric"
										})
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs sm:text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
									children: occ.description
								}),
								occ.sunnahAction && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] text-[#14533C] dark:text-[#84D4B5] bg-[#14533C]/6 dark:bg-[#1E5C46]/20 rounded-xl px-3 py-2 leading-relaxed",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "السنة المستحبة:" }),
										" ",
										occ.sunnahAction
									]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-4 gap-2 pt-3 border-t border-[#181A18]/8 dark:border-white/8 text-center",
							children: [
								{
									label: "يوم",
									val: cd.days
								},
								{
									label: "ساعة",
									val: cd.hours
								},
								{
									label: "دقيقة",
									val: cd.minutes
								},
								{
									label: "ثانية",
									val: cd.seconds
								}
							].map((u) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0B1210] py-2 px-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-sm sm:text-base font-bold tabular-nums text-[#14533C] dark:text-[#66C7A3]",
									children: u.val < 10 ? `٠${toArabicIndic(u.val)}` : toArabicIndic(u.val)
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[10px] text-[#6B6E68] dark:text-[#9CA5A0]",
									children: u.label
								})]
							}, u.label))
						})]
					}, occ.id);
				})
			})
		]
	});
}
export { UpcomingOccasionsView };
