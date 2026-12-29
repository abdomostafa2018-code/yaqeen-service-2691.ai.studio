import { $t as Star, At as formatGregorianAr, Dt as GREGORIAN_MONTHS_AR, Ft as gregorianToHijri, Hn as require_react_dom, J as require_jsx_runtime, Ln as BookOpen, M as TEN_PROMISED_HADITH, N as TEN_PROMISED_LIST, Nt as getNextFastingDays, Ot as HIJRI_MONTHS, P as FOUR_IMAMS, Pt as getUpcomingOccasions, Un as require_react, Wn as __toESM, Wt as X, en as Sparkles, jn as ChevronLeft, jt as formatHijriAr, kt as buildMonthlyCalendar } from "./index-DE9t2BKo.js";
import { t as ChevronRight } from "./chevron-right-Vq7XZaCW.js";
import { t as CalendarDays } from "./calendar-days-LnHK0apZ.js";
// src/components/CalendarImamsView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var WEEKDAY_HEADERS = [
	"السبت",
	"الأحد",
	"الاثنين",
	"الثلاثاء",
	"الأربعاء",
	"الخميس",
	"الجمعة"
];
function CalendarImamsView({ now, hijriOffset, onChangeHijriOffset, activeTab, onChangeTab, onOpenOccasions }) {
	const [viewYear, setViewYear] = import_react.useState(now.getFullYear());
	const [viewMonth, setViewMonth] = import_react.useState(now.getMonth());
	const [selectedDate, setSelectedDate] = import_react.useState(now);
	const [readerBook, setReaderBook] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!readerBook) return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = prev;
		};
	}, [readerBook]);
	const cells = buildMonthlyCalendar(viewYear, viewMonth, now, hijriOffset);
	const selectedHijri = gregorianToHijri(selectedDate, hijriOffset);
	const occasions = getUpcomingOccasions(now, hijriOffset);
	const fastingDays = getNextFastingDays(now, hijriOffset);
	const firstHijri = gregorianToHijri(new Date(viewYear, viewMonth, 1), hijriOffset);
	const lastHijri = gregorianToHijri(new Date(viewYear, viewMonth + 1, 0), hijriOffset);
	const hijriSpanLabel = firstHijri.month === lastHijri.month ? `${firstHijri.monthName} ${firstHijri.year} هـ` : `${firstHijri.monthName} — ${lastHijri.monthName} ${lastHijri.year} هـ`;
	const goPrevMonth = () => {
		if (viewMonth === 0) {
			setViewYear((y) => y - 1);
			setViewMonth(11);
		} else setViewMonth((m) => m - 1);
	};
	const goNextMonth = () => {
		if (viewMonth === 11) {
			setViewYear((y) => y + 1);
			setViewMonth(0);
		} else setViewMonth((m) => m + 1);
	};
	const occasionTypeLabel = {
		eid: "عيد إسلامي",
		fasting: "يوم صيام مستحب",
		season: "موسم طاعات",
		virtue: "مناسبة مباركة"
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: "التقويم والمناسبات والأئمة الأربعة"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "تقويم هجري وميلادي مزدوج ومناسبات وأوقات صيام تتحدث تلقائياً بدون إنترنت."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "inline-flex items-center p-1 rounded-xl bg-[#EDE9E0] dark:bg-white/10 self-start sm:self-auto flex-wrap",
					children: [
						{
							id: "calendar",
							label: "التقويم المزدوج",
							icon: CalendarDays
						},
						{
							id: "occasions",
							label: "المناسبات والصيام",
							icon: Sparkles
						},
						{
							id: "imams",
							label: "الأئمة الأربعة وكتبهم",
							icon: BookOpen
						},
						{
							id: "ten-promised",
							label: "العشرة المبشرون بالجنة",
							icon: Star
						}
					].map((t) => {
						const Icon = t.icon;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onChangeTab(t.id),
							className: `inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === t.id ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3] hover:text-[#181A18] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.label })]
						}, t.id);
					})
				})]
			}),
			activeTab === "calendar" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-8 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 mb-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
								className: "text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: [
									GREGORIAN_MONTHS_AR[viewMonth],
									" ",
									viewYear
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#14533C] dark:text-[#66C7A3] mt-0.5",
								children: hijriSpanLabel
							})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => {
											setViewYear(now.getFullYear());
											setViewMonth(now.getMonth());
											setSelectedDate(now);
										},
										className: "text-xs font-medium px-3 py-2 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5 transition-colors",
										children: "اليوم"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: goPrevMonth,
										className: "w-9 h-9 rounded-lg border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#F4F1EA] dark:hover:bg-white/5 transition-colors",
										"aria-label": "الشهر السابق",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: goNextMonth,
										className: "w-9 h-9 rounded-lg border border-[#181A18]/12 dark:border-white/12 flex items-center justify-center hover:bg-[#F4F1EA] dark:hover:bg-white/5 transition-colors",
										"aria-label": "الشهر التالي",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-7 gap-1 text-center text-xs font-medium text-[#6B6E68] dark:text-[#9CA5A0] mb-2",
							children: WEEKDAY_HEADERS.map((w) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: `py-2 ${w === "الجمعة" ? "text-[#14533C] dark:text-[#66C7A3]" : ""}`,
								children: w
							}, w))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-7 gap-1 sm:gap-1.5",
							children: cells.map((cell, idx) => {
								const isSelected = cell.date.toDateString() === selectedDate.toDateString();
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setSelectedDate(cell.date),
									className: `relative rounded-xl p-1.5 sm:p-2.5 min-h-[62px] sm:min-h-[76px] border text-right flex flex-col justify-between transition-colors ${cell.isToday ? "bg-[#14533C] text-white border-[#14533C]" : isSelected ? "bg-[#14533C]/10 border-[#14533C]/50 dark:bg-[#5DC69F]/15 dark:border-[#5DC69F]/50" : cell.occasionTitle ? "bg-[#9A7B3E]/10 border-[#9A7B3E]/35 dark:bg-[#D4B46E]/10" : cell.inCurrentMonth ? "bg-[#F8F6F1]/55 dark:bg-[#0D1412]/55 border-[#181A18]/6 dark:border-white/6 hover:bg-[#F1EEE7] dark:hover:bg-white/5" : "opacity-35 border-transparent"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-start justify-between w-full",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-sm font-semibold tabular-nums",
											children: cell.date.getDate()
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `text-[11px] tabular-nums ${cell.isToday ? "text-white/85" : "text-[#14533C] dark:text-[#66C7A3]"}`,
											children: cell.hijri.day
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-full text-[10px] leading-tight truncate mt-1",
										children: cell.occasionTitle ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: cell.isToday ? "text-[#F0D999]" : "text-[#8C6C2F] dark:text-[#E2C27A] font-medium",
											children: cell.occasionTitle
										}) : cell.isWhiteDay ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: cell.isToday ? "text-white/85" : "text-[#14533C] dark:text-[#66C7A3]",
											children: "أبيض"
										}) : cell.isMonThu ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "opacity-70",
											children: "صيام سنة"
										}) : cell.isFriday ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "opacity-75",
											children: "الجمعة"
										}) : null
									})]
								}, idx);
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-5 pt-4 border-t border-[#181A18]/8 dark:border-white/8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center gap-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "أعلى اليمين: ميلادي" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#14533C] dark:text-[#66C7A3]",
										children: "أعلى اليسار: هجري"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#9A7B3E] dark:text-[#E2C27A]",
										children: "إطار ذهبي: مناسبة إسلامية"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "inline-flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تعديل رؤية الهلال:" }), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									value: hijriOffset,
									onChange: (e) => onChangeHijriOffset(Number(e.target.value)),
									className: "px-2 py-1 rounded-md bg-[#F8F6F1] dark:bg-[#0C1311] border border-[#181A18]/15 dark:border-white/15 text-[#181A18] dark:text-[#F2EFE9]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: -2,
											children: "-٢ يوم"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: -1,
											children: "-١ يوم"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: 0,
											children: "تلقائي"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: 1,
											children: "+١ يوم"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: 2,
											children: "+٢ يوم"
										})
									]
								})]
							})]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
					className: "lg:col-span-4 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
								children: "تفاصيل اليوم المحدد"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "mt-2 text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: formatGregorianAr(selectedDate)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-base font-medium text-[#14533C] dark:text-[#66C7A3]",
								children: formatHijriAr(selectedHijri)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-5 pt-4 border-t border-[#181A18]/8 dark:border-white/8 space-y-2.5 text-sm text-[#575A55] dark:text-[#B4B9B3]",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: ["الشهر الهجري: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "text-[#181A18] dark:text-[#F2EFE9]",
										children: HIJRI_MONTHS[selectedHijri.month - 1]
									})] }),
									selectedDate.getDay() === 5 && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[#14533C] dark:text-[#66C7A3]",
										children: "يوم جمعة مبارك — لا تنسَ سورة الكهف والإكثار من الصلاة على النبي ﷺ."
									}),
									(selectedDate.getDay() === 1 || selectedDate.getDay() === 4) && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[#9A7B3E] dark:text-[#E2C27A]",
										children: "من أيام الصيام المستحب (الاثنين والخميس)."
									}),
									(selectedHijri.day === 13 || selectedHijri.day === 14 || selectedHijri.day === 15) && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[#14533C] dark:text-[#66C7A3]",
										children: "من الأيام البيض — يُسنّ صيامها كل شهر هجري."
									})
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] mb-3",
							children: "أقرب أيام الصيام"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-2.5",
							children: fastingDays.slice(0, 5).map((f) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2 pb-2.5 border-b last:border-b-0 border-[#181A18]/6 dark:border-white/6 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: f.label
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
									children: [
										formatGregorianAr(f.date),
										" · ",
										f.hijri.day,
										" ",
										f.hijri.monthName
									]
								})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[#14533C] dark:text-[#66C7A3] font-medium whitespace-nowrap tabular-nums",
									children: f.daysUntil === 0 ? "اليوم" : f.daysUntil === 1 ? "غداً" : `بعد ${f.daysUntil} ي`
								})]
							}, f.date.toISOString()))
						})]
					})]
				})]
			}),
			activeTab === "occasions" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9] mb-4",
						children: "أوقات الصيام القادمة (محدّثة تلقائياً)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
						children: fastingDays.map((f) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3]",
									children: f.label
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "mt-1.5 text-base font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: formatGregorianAr(f.date)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-1 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: formatHijriAr(f.hijri)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-3 text-xs font-medium text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums",
									children: f.daysUntil === 0 ? "اليوم" : f.daysUntil === 1 ? "غداً بمشيئة الله" : `متبقي ${f.daysUntil} يوماً`
								})
							]
						}, f.date.toISOString()))
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "rounded-2xl bg-gradient-to-l from-[#0E3B2B] via-[#14533C] to-[#1A4E3C] text-white border border-[#E2C27A]/40 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-semibold text-[#F6DF9F]",
									children: "قسم مستقل ومنفصل"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-xl font-bold",
									children: "المناسبات الإسلامية القادمة باليوم والساعة والدقيقة والثانية"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs sm:text-sm text-white/80",
									children: "فصلنا المناسبات الإسلامية بالكامل في قسم مستقل يعرض العد التنازلي الحي لكل مناسبة مع ضبط فرق الرؤية الشرعية."
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex items-center gap-3 shrink-0",
							children: onOpenOccasions && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onOpenOccasions,
								className: "px-5 py-3 rounded-xl bg-[#E2C27A] text-[#111A16] font-bold text-sm hover:bg-[#f0d89d] transition-colors whitespace-nowrap",
								children: "فتح المناسبات القادمة"
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("section", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-x-auto",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
							className: "w-full text-right text-xs sm:text-sm min-w-[560px]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", {
								className: "bg-[#F8F6F1] dark:bg-[#0D1412] text-[#575A55] dark:text-[#B4B9B3] border-b border-[#181A18]/10 dark:border-white/10",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "py-3 px-4 font-semibold",
										children: "المناسبة"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "py-3 px-4 font-semibold",
										children: "التاريخ الهجري"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("th", {
										className: "py-3 px-4 font-semibold text-center",
										children: "المتبقي (يوم : ساعة : دقيقة : ثانية)"
									})
								] })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
								className: "divide-y divide-[#181A18]/8 dark:divide-white/8",
								children: occasions.map((occ) => {
									const diffMs = Math.max(0, occ.gregorianDate.getTime() - now.getTime());
									const totalS = Math.floor(diffMs / 1e3);
									const d = Math.floor(totalS / 86400);
									const h = Math.floor(totalS % 86400 / 3600);
									const m = Math.floor(totalS % 3600 / 60);
									const s = totalS % 60;
									const p2 = (n) => String(n).padStart(2, "0");
									return /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
										className: "hover:bg-[#F8F6F1]/60 dark:hover:bg-white/5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
												className: "py-3 px-4 font-semibold text-[#14533C] dark:text-[#66C7A3]",
												children: [occ.title, /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "block text-[11px] font-normal text-[#6B6E68] dark:text-[#9CA5A0]",
													children: occasionTypeLabel[occ.type]
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("td", {
												className: "py-3 px-4 text-[#575A55] dark:text-[#B4B9B3]",
												children: occ.hijriLabel
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
												className: "py-3 px-4 text-center font-mono font-bold tabular-nums text-[#9A7B3E] dark:text-[#E2C27A]",
												dir: "ltr",
												children: [
													d,
													"ي : ",
													p2(h),
													"س : ",
													p2(m),
													"د : ",
													p2(s),
													"ث"
												]
											})
										]
									}, occ.id);
								})
							})]
						})
					})
				]
			}),
			activeTab === "imams" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "max-w-2xl",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-xl sm:text-2xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
						children: "الأئمة الأربعة رحمهم الله"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
						children: "نبذة موجزة وميسّرة عن سيرة ومناقب الأئمة الأربعة الذين خدموا دين الله بالعلم والورع والعمل."
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-5",
					children: FOUR_IMAMS.map((imam) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-7 flex flex-col justify-between",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
										children: [
											imam.order,
											" · ",
											imam.title
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "tabular-nums",
										children: imam.lifespanHijri
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "mt-2 font-editorial text-2xl font-bold text-[#181A18] dark:text-[#F2EFE9]",
									children: imam.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-1 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: [
										imam.kunya,
										" · وُلد في ",
										imam.birthplace,
										" وتوفي في ",
										imam.passingPlace,
										" (",
										imam.lifespanGregorian,
										")"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-4 text-sm text-[#4F534E] dark:text-[#B9BFBA] leading-relaxed",
									children: imam.summary
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
									className: "mt-4 space-y-2 text-sm text-[#3F433E] dark:text-[#C5CBC6]",
									children: imam.virtues.map((v, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
										className: "flex items-start gap-2.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "mt-2 w-1.5 h-1.5 rounded-full bg-[#14533C] dark:bg-[#66C7A3] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: v })]
									}, i))
								})
							] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-5 pt-4 border-t border-[#181A18]/8 dark:border-white/8",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h4", {
									className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] mb-3",
									children: [
										"أبرز كتب ومؤلفات ",
										imam.name.replace("الإمام ", ""),
										" (",
										imam.books.length,
										")"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "space-y-2.5",
									children: imam.books.map((book) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setReaderBook({
											imam,
											book
										}),
										className: "w-full text-right rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 hover:border-[#14533C]/45 p-3.5 transition-colors group",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex flex-wrap items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-semibold text-[#181A18] dark:text-[#F2EFE9] text-sm group-hover:text-[#14533C] dark:group-hover:text-[#66C7A3]",
													children: book.title
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[#9A7B3E] dark:text-[#E2C27A] font-medium",
													children: book.category
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "mt-1 text-xs text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
												children: book.description
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#14533C] dark:text-[#66C7A3]",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اقرأ نبذة وفصول الكتاب داخل التطبيق" })]
											})
										]
									}, book.title))
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("blockquote", {
								className: "mt-6 pt-4 border-t border-[#181A18]/8 dark:border-white/8 font-editorial text-base italic text-[#14533C] dark:text-[#84D4B5]",
								children: [
									"« ",
									imam.quote,
									" »"
								]
							})
						]
					}, imam.id))
				})]
			}),
			activeTab === "ten-promised" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-6 sm:p-8 text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs font-medium text-[#8C6C2F] dark:text-[#E2C27A]",
							children: ["حديث البشارة بالجنة · عن ", TEN_PROMISED_HADITH.narrator]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-3 font-editorial text-xl sm:text-2xl leading-[2] text-[#1E1A12] dark:text-[#F2EAD8] max-w-4xl mx-auto",
							children: [
								"« ",
								TEN_PROMISED_HADITH.text,
								" »"
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-3 text-xs text-[#6B6E68] dark:text-[#A5AEA8]",
							children: TEN_PROMISED_HADITH.source
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-5",
					children: TEN_PROMISED_LIST.map((comp) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-7 flex flex-col justify-between",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
									children: [
										comp.order,
										" · ",
										comp.title
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "tabular-nums",
									children: comp.lifespan
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "mt-2 font-editorial text-2xl font-bold text-[#181A18] dark:text-[#F2EFE9]",
								children: [
									comp.name,
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-sm font-ui font-normal opacity-75",
										children: "رضي الله عنه"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
								children: comp.fullName
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-4 text-sm text-[#4F534E] dark:text-[#B9BFBA] leading-relaxed",
								children: comp.summary
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
								className: "mt-4 space-y-2 text-sm text-[#3F433E] dark:text-[#C5CBC6]",
								children: comp.virtues.map((v, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "mt-2 w-1.5 h-1.5 rounded-full bg-[#14533C] dark:bg-[#66C7A3] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: v })]
								}, i))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-4 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/6 dark:border-white/6 p-3.5 text-xs text-[#4F534E] dark:text-[#B9BFBA] leading-relaxed",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-semibold text-[#14533C] dark:text-[#66C7A3]",
									children: "موقف خالد: "
								}), comp.stance]
							})
						] }), /* @__PURE__ */ import_jsx_runtime.jsxs("blockquote", {
							className: "mt-5 pt-4 border-t border-[#181A18]/8 dark:border-white/8 font-editorial text-base italic text-[#14533C] dark:text-[#84D4B5]",
							children: [
								"« ",
								comp.quote,
								" »"
							]
						})]
					}, comp.id))
				})]
			}),
			readerBook && import_react_dom.createPortal(/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": readerBook.book.title,
				className: "fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 p-6 sm:p-7 space-y-5 shadow-2xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3 pb-4 border-b border-[#181A18]/10 dark:border-white/10",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
								children: [
									readerBook.imam.name,
									" · ",
									readerBook.book.category
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "mt-1 font-editorial text-2xl font-bold text-[#181A18] dark:text-[#F2EFE9]",
								children: readerBook.book.title
							})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setReaderBook(null),
								className: "w-9 h-9 rounded-lg hover:bg-[#F3F0EA] dark:hover:bg-white/10 flex items-center justify-center shrink-0",
								"aria-label": "إغلاق القارئ",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/35 p-4 text-sm text-[#4F4736] dark:text-[#E2D8C3] leading-relaxed",
							children: readerBook.book.description
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-5 space-y-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "text-sm font-semibold text-[#14533C] dark:text-[#66C7A3]",
										children: "١. التعريف بالكتاب ومنهجه"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-sm text-[#3F433E] dark:text-[#CFD5D0] leading-8",
										children: [
											"يُعدّ كتاب «",
											readerBook.book.title,
											"» من المصادر الأساسية المرتبطة بمدرسة",
											" ",
											readerBook.imam.name,
											" (",
											readerBook.imam.lifespanHijri,
											") في باب ",
											readerBook.book.category,
											". يركّز المنهج العلمي فيه على ربط المسائل بالأدلة الشرعية وفهم مقاصد العبادة والأخلاق، مما يجعله دليلاً عملياً لطالب العلم والقارئ المسلم في حياته اليومية."
										]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-5 space-y-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "text-sm font-semibold text-[#14533C] dark:text-[#66C7A3]",
										children: "٢. أبرز المحاور والفوائد للقراءة"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
										className: "space-y-2 text-sm text-[#3F433E] dark:text-[#CFD5D0] leading-7 list-disc pr-5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "ترسيخ الإخلاص والمتابعة للنبي ﷺ في العبادات والمعاملات." }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
												"بيان التدرج واليسر في الفهم الفقهي والتربوي عند ",
												readerBook.imam.name,
												"."
											] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
												"العناية بأدب الخلاف واحترام أقوال الأئمة والعلماء، مسترشدين بأثره:",
												" ",
												"«",
												readerBook.imam.quote,
												"»."
											] })
										]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-5 space-y-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
											className: "text-sm font-semibold text-[#14533C] dark:text-[#66C7A3]",
											children: "٣. من مناقب المؤلِّف وروحه العلمية"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-sm text-[#3F433E] dark:text-[#CFD5D0] leading-8",
											children: readerBook.imam.summary
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "pt-2 flex flex-wrap gap-2",
											children: readerBook.imam.virtues.map((v, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "text-xs rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/8 dark:border-white/8 px-3 py-2 text-[#4F534E] dark:text-[#C5CBC6]",
												children: v
											}, idx))
										})
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex items-center justify-end pt-2",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setReaderBook(null),
								className: "px-5 py-2.5 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f]",
								children: "إغلاق القارئ"
							})
						})
					]
				})
			}), document.body)
		]
	});
}
export { CalendarImamsView };
