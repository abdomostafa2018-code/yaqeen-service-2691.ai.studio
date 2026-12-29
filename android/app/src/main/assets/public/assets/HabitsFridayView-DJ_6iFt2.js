import { An as CircleAlert, Bt as formatCountdown, Dn as Clock, Et as toArabicIndic, Fn as CalendarCheck2, In as Calculator, J as require_jsx_runtime, Ln as BookOpen, Mt as getDateKey, Nn as Check, On as Circle, Pn as Calendar, Rn as Bell, Rt as PRAYER_LABELS, Tn as Download, Un as require_react, Vn as createLucideIcon, Vt as formatTimeAr, Wn as __toESM, Zt as Trash2, an as RotateCcw, en as Sparkles, hn as Minus, kn as CircleCheck, ln as Plus, xn as HeartHandshake } from "./index-DE9t2BKo.js";
import { t as Upload } from "./upload-B3JHwO7V.js";
import { t as Scale } from "./scale-j2-cvMtr.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BellOff = createLucideIcon("bell-off", [
	["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}],
	["path", {
		d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
		key: "178tsu"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05",
		key: "1hqiys"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookHeart = createLucideIcon("book-heart", [["path", {
	d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
	key: "k3hazp"
}], ["path", {
	d: "M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z",
	key: "9v40y5"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Droplets = createLucideIcon("droplets", [["path", {
	d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
	key: "1ptgy4"
}], ["path", {
	d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
	key: "1sl1rz"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lock = createLucideIcon("lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pill = createLucideIcon("pill", [["path", {
	d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",
	key: "wa1lgi"
}], ["path", {
	d: "m8.5 8.5 7 7",
	key: "rvfmvr"
}]]);
// src/components/ReflectionJournalPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DUAS_KEY = "yaqeen_personal_duas";
var REFLECTIONS_KEY = "yaqeen_daily_reflections";
function getTodayStr() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function ReflectionJournalPanel() {
	const today = getTodayStr();
	const [duas, setDuas] = import_react.useState(() => {
		try {
			const raw = localStorage.getItem(DUAS_KEY);
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	});
	const [newDua, setNewDua] = import_react.useState("");
	const [newDuaCat, setNewDuaCat] = import_react.useState("لنفسي");
	const [duaFilter, setDuaFilter] = import_react.useState("active");
	const [reflections, setReflections] = import_react.useState(() => {
		try {
			const raw = localStorage.getItem(REFLECTIONS_KEY);
			return raw ? JSON.parse(raw) : {};
		} catch {
			return {};
		}
	});
	const currentRef = reflections[today] ?? {
		date: today,
		gratitude: "",
		tadabbur: "",
		tomorrowIntention: ""
	};
	import_react.useEffect(() => {
		try {
			localStorage.setItem(DUAS_KEY, JSON.stringify(duas));
		} catch {}
	}, [duas]);
	import_react.useEffect(() => {
		try {
			localStorage.setItem(REFLECTIONS_KEY, JSON.stringify(reflections));
		} catch {}
	}, [reflections]);
	const handleAddDua = (e) => {
		e.preventDefault();
		const cleaned = newDua.trim();
		if (!cleaned) return;
		setDuas((prev) => [{
			id: `${Date.now()}`,
			text: cleaned,
			category: newDuaCat,
			createdAt: today,
			answered: false
		}, ...prev]);
		setNewDua("");
		setDuaFilter("active");
	};
	const toggleAnswered = (id) => {
		setDuas((prev) => prev.map((d) => d.id === id ? {
			...d,
			answered: !d.answered,
			answeredDate: !d.answered ? today : void 0
		} : d));
	};
	const updateRef = (field, value) => {
		setReflections((prev) => ({
			...prev,
			[today]: {
				...currentRef,
				[field]: value
			}
		}));
	};
	const visibleDuas = duas.filter((d) => duaFilter === "answered" ? d.answered : !d.answered);
	const answeredCount = duas.filter((d) => d.answered).length;
	const recentReflections = Object.values(reflections).filter((r) => r.date !== today && (r.gratitude.trim() || r.tadabbur.trim() || r.tomorrowIntention.trim())).sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 4);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-wrap items-center gap-2 text-xs text-[#5E625D] dark:text-[#A5AEA8] rounded-xl bg-[#14533C]/6 dark:bg-[#16251F] border border-[#14533C]/15 px-4 py-2.5",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-3.5 h-3.5 text-[#14533C] dark:text-[#66C7A3] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "دفترك الخاص محفوظ محلياً على جهازك فقط ولا يغادره أبداً — بينك وبين ربك." })]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "lg:col-span-6 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "قائمة أدعيتي الخاصة" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-1 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: "اكتب الأدعية التي تُلحّ بها على الله، ومتى فرّجها سجّلها في أرشيف «استُجيب بفضل الله»."
						})] }), answeredCount > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3] bg-[#14533C]/10 px-2.5 py-1 rounded-lg tabular-nums shrink-0",
							children: [toArabicIndic(answeredCount), " استُجيب"]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleAddDua,
						className: "space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							rows: 2,
							value: newDua,
							onChange: (e) => setNewDua(e.target.value),
							placeholder: "اكتب دعاءك هنا بصدق...",
							className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm leading-relaxed"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: newDuaCat,
								onChange: (e) => setNewDuaCat(e.target.value),
								className: "px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-xs",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "لنفسي",
										children: "لنفسي"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "لوالديّ وأهلي",
										children: "لوالديّ وأهلي"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "رزق وتوفيق",
										children: "رزق وتوفيق"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "شفاء وفرج",
										children: "شفاء وفرج"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "آخرة وهداية",
										children: "آخرة وهداية"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "submit",
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f] transition-colors mr-auto",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إضافة الدعاء" })]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 border-b border-[#181A18]/8 dark:border-white/8 pb-2 text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setDuaFilter("active"),
							className: `px-3 py-1.5 rounded-lg font-medium transition-colors ${duaFilter === "active" ? "bg-[#14533C] text-white" : "text-[#5E625D] dark:text-[#A5AEA8] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
							children: [
								"قيد الإلحاح (",
								toArabicIndic(duas.filter((d) => !d.answered).length),
								")"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setDuaFilter("answered"),
							className: `px-3 py-1.5 rounded-lg font-medium transition-colors ${duaFilter === "answered" ? "bg-[#9A7B3E] text-white" : "text-[#5E625D] dark:text-[#A5AEA8] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
							children: [
								"استُجيب بفضل الله (",
								toArabicIndic(answeredCount),
								")"
							]
						})]
					}),
					visibleDuas.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "py-8 text-center text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
						children: duaFilter === "answered" ? "سيظهر هنا أرشيف الدعوات التي منّ الله عليك بإجابتها بإذن الله." : "لا توجد أدعية مضافة بعد — ابدأ بكتابة أول دعاء تلحّ به على الله."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "space-y-2.5 max-h-[380px] overflow-y-auto pl-1",
						children: visibleDuas.map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `rounded-xl border p-3.5 space-y-2 ${d.answered ? "bg-[#FBF6EA] dark:bg-[#191610] border-[#C9B382]/45" : "bg-[#F8F6F1]/70 dark:bg-[#0D1412] border-[#181A18]/8 dark:border-white/8"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#181A18] dark:text-[#F2EFE9] leading-relaxed",
								children: d.text
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
									d.category,
									" · ",
									d.answered ? `استُجيب ${d.answeredDate ?? ""}` : d.createdAt
								] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => toggleAnswered(d.id),
										className: "inline-flex items-center gap-1 font-medium text-[#14533C] dark:text-[#66C7A3] hover:underline",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: d.answered ? "إعادة للقائمة" : "استُجيب الحمد لله" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setDuas((prev) => prev.filter((x) => x.id !== d.id)),
										className: "text-red-600/75 hover:text-red-700",
										"aria-label": "حذف الدعاء",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							})]
						}, d.id))
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "lg:col-span-6 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookHeart, { className: "w-4 h-4 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "محاسبة وامتنان اليوم" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-1 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
						children: ["تُحفظ تلقائياً كلما كتبت — تاريخ اليوم: ", today]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "block text-xs font-medium text-[#4F534E] dark:text-[#B9BFBA]",
						children: ["٣ نعم أشكر الله عليها اليوم", /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							rows: 2,
							value: currentRef.gratitude,
							onChange: (e) => updateRef("gratitude", e.target.value),
							placeholder: "الحمد لله على نعمة الصحة والعائلة...",
							className: "mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm font-normal leading-relaxed"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "block text-xs font-medium text-[#4F534E] dark:text-[#B9BFBA]",
						children: ["آية أو خاطرة تدبّر لمست قلبي اليوم", /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							rows: 2,
							value: currentRef.tadabbur,
							onChange: (e) => updateRef("tadabbur", e.target.value),
							placeholder: "اكتب معنى آية أو حديث توقفت عنده اليوم...",
							className: "mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm font-normal leading-relaxed"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "block text-xs font-medium text-[#4F534E] dark:text-[#B9BFBA]",
						children: ["نية صالحة أو عمل خفيّ أنوي به غداً", /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							rows: 2,
							value: currentRef.tomorrowIntention,
							onChange: (e) => updateRef("tomorrowIntention", e.target.value),
							placeholder: "الابتسامة في وجه أهلي، صلاة الفجر جماعة، صدقة...",
							className: "mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm font-normal leading-relaxed"
						})]
					}),
					recentReflections.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-3 border-t border-[#181A18]/8 dark:border-white/8 space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold text-[#5E625D] dark:text-[#A5AEA8]",
							children: "تأملات الأيام السابقة"
						}), recentReflections.map((r) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#F8F6F1]/70 dark:bg-[#0D1412] border border-[#181A18]/6 dark:border-white/6 p-3 text-xs space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-semibold text-[#14533C] dark:text-[#66C7A3]",
									children: r.date
								}),
								r.gratitude && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[#3F433E] dark:text-[#D1D6D0]",
									children: ["نِعم: ", r.gratitude]
								}),
								r.tadabbur && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[#3F433E] dark:text-[#D1D6D0]",
									children: ["تدبّر: ", r.tadabbur]
								})
							]
						}, r.date))]
					})
				]
			})]
		})]
	});
}
// src/components/FidyahBackupCards.tsx
function FidyahKaffarahSection({ currency }) {
	const [missedFastDays, setMissedFastDays] = import_react.useState("1");
	const [mealCost, setMealCost] = import_react.useState("");
	const [oathCount, setOathCount] = import_react.useState("1");
	const meal = Math.max(0, Number(mealCost) || 0);
	const fidyahTotal = Math.max(0, Number(missedFastDays) || 0) * meal;
	const kaffarahTotal = Math.max(0, Number(oathCount) || 0) * 10 * meal;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
				children: "حاسبة فدية الصيام وكفارة اليمين"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "mt-1 text-xs text-[#5E625D] dark:text-[#A5AEA8]",
				children: "أدخل قيمة إطعام مسكين واحد في بلدك (وجبة متوسطة من أوسط ما تطعمون أهليكم) لتحصل على القيمة فوراً."
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "block text-[#4F534E] dark:text-[#B9BFBA]",
						children: [
							"تكلفة إطعام مسكين واحد (",
							currency,
							")",
							/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "number",
								min: 0,
								value: mealCost,
								onChange: (e) => setMealCost(e.target.value),
								placeholder: "مثال: 60",
								className: "mt-1.5 w-full px-3 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "block text-[#4F534E] dark:text-[#B9BFBA]",
						children: ["أيام الفدية (لمن عجز عن الصيام دائماً)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 0,
							value: missedFastDays,
							onChange: (e) => setMissedFastDays(e.target.value),
							className: "mt-1.5 w-full px-3 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "block text-[#4F534E] dark:text-[#B9BFBA]",
						children: ["عدد الأيمان المُنحلّة (كفارة اليمين)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 0,
							value: oathCount,
							onChange: (e) => setOathCount(e.target.value),
							className: "mt-1.5 w-full px-3 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/40 p-4 space-y-1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
							children: "فدية الصيام (إطعام مسكين عن كل يوم)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-2xl font-semibold text-[#181A18] dark:text-[#F5EFE0] tabular-nums",
							children: [
								fidyahTotal.toLocaleString("ar-EG", { maximumFractionDigits: 2 }),
								" ",
								currency
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-[#6B6E68] dark:text-[#BDB49F]",
							children: "تجب على الكبير أو المريض مرضاً لا يُرجى برؤه؛ أما المسافر والمريض مؤقتاً فعليهما القضاء فقط."
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl bg-[#14533C]/6 dark:bg-[#162720] border border-[#14533C]/20 p-4 space-y-1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3]",
							children: "كفارة اليمين (إطعام ١٠ مساكين لكل يمين)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-2xl font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
							children: [
								kaffarahTotal.toLocaleString("ar-EG", { maximumFractionDigits: 2 }),
								" ",
								currency
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[11px] text-[#5E625D] dark:text-[#A5AEA8]",
							children: [toArabicIndic(Math.max(0, Number(oathCount) || 0) * 10), " مسكيناً — ومن لم يجد فصيام ثلاثة أيام."]
						})
					]
				})]
			})
		]
	});
}
function DataBackupCard() {
	const fileRef = import_react.useRef(null);
	const [status, setStatus] = import_react.useState(null);
	const handleExport = () => {
		try {
			const payload = {};
			for (let i = 0; i < localStorage.length; i++) {
				const key = localStorage.key(i);
				if (key && key.startsWith("yaqeen_")) {
					const val = localStorage.getItem(key);
					if (val !== null) payload[key] = val;
				}
			}
			const blob = new Blob([JSON.stringify({
				app: "yaqeen",
				exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
				data: payload
			}, null, 2)], { type: "application/json" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = `yaqeen-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
			a.click();
			setTimeout(() => URL.revokeObjectURL(url), 2e3);
			setStatus({
				type: "ok",
				msg: "تم تحميل النسخة الاحتياطية بنجاح على جهازك."
			});
		} catch {
			setStatus({
				type: "err",
				msg: "تعذّر تصدير النسخة الاحتياطية."
			});
		}
	};
	const handleImport = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			try {
				const data = JSON.parse(String(reader.result))?.data;
				if (!data || typeof data !== "object") throw new Error("bad");
				let restored = 0;
				Object.entries(data).forEach(([k, v]) => {
					if (k.startsWith("yaqeen_") && typeof v === "string") {
						localStorage.setItem(k, v);
						restored++;
					}
				});
				if (restored === 0) throw new Error("empty");
				setStatus({
					type: "ok",
					msg: `تمت استعادة ${toArabicIndic(restored)} عنصراً بنجاح — حدّث الصفحة لتظهر جميع البيانات.`
				});
			} catch {
				setStatus({
					type: "err",
					msg: "ملف النسخة الاحتياطية غير صالح."
				});
			}
		};
		reader.readAsText(file);
		e.target.value = "";
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-1",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: "نسخ احتياطي واستعادة بياناتك"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-[#5E625D] dark:text-[#A5AEA8]",
					children: "احفظ سجل صلواتك، خطة الختمة، أدعيتك، عاداتك، الصدقات، ومواعيد الأدوية في ملف واحد على جهازك."
				}),
				status && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: `inline-flex items-center gap-1.5 text-xs font-medium pt-1 ${status.type === "ok" ? "text-[#14533C] dark:text-[#66C7A3]" : "text-red-600 dark:text-red-400"}`,
					children: [status.type === "ok" ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: status.msg })]
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-center gap-2 shrink-0",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("input", {
					ref: fileRef,
					type: "file",
					accept: ".json,application/json",
					onChange: handleImport,
					className: "hidden"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: handleExport,
					className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f] transition-colors whitespace-nowrap",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حفظ نسخة" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => fileRef.current?.click(),
					className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#181A18]/15 dark:border-white/15 text-xs font-medium hover:bg-[#F4F1EA] dark:hover:bg-white/5 transition-colors whitespace-nowrap",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "استعادة" })]
				})
			]
		})]
	});
}
// src/components/QadaTrackerPanel.tsx
var FARD_KEYS = [
	"fajr",
	"dhuhr",
	"asr",
	"maghrib",
	"isha"
];
var LS_KEY = "yaqeen_qada_tracker_v1";
var DEFAULT_STATE = {
	prayers: {
		fajr: 0,
		dhuhr: 0,
		asr: 0,
		maghrib: 0,
		isha: 0
	},
	fastingDays: 0,
	dailyPace: 1,
	totalCompleted: 0
};
function loadState() {
	try {
		const raw = localStorage.getItem(LS_KEY);
		if (!raw) return DEFAULT_STATE;
		const parsed = JSON.parse(raw);
		return {
			prayers: {
				fajr: Math.max(0, Number(parsed.prayers?.fajr) || 0),
				dhuhr: Math.max(0, Number(parsed.prayers?.dhuhr) || 0),
				asr: Math.max(0, Number(parsed.prayers?.asr) || 0),
				maghrib: Math.max(0, Number(parsed.prayers?.maghrib) || 0),
				isha: Math.max(0, Number(parsed.prayers?.isha) || 0)
			},
			fastingDays: Math.max(0, Number(parsed.fastingDays) || 0),
			dailyPace: Math.max(1, Math.min(10, Number(parsed.dailyPace) || 1)),
			totalCompleted: Math.max(0, Number(parsed.totalCompleted) || 0)
		};
	} catch {
		return DEFAULT_STATE;
	}
}
function QadaTrackerPanel() {
	const [state, setState] = import_react.useState(() => loadState());
	const [bulkDays, setBulkDays] = import_react.useState("30");
	const [showEstimator, setShowEstimator] = import_react.useState(false);
	const update = (next) => {
		setState(next);
		try {
			localStorage.setItem(LS_KEY, JSON.stringify(next));
		} catch {}
	};
	const adjustPrayer = (key, delta) => {
		const cur = state.prayers[key];
		const nextVal = Math.max(0, cur + delta);
		const actualCompleted = delta < 0 && nextVal < cur ? cur - nextVal : 0;
		update({
			...state,
			prayers: {
				...state.prayers,
				[key]: nextVal
			},
			totalCompleted: state.totalCompleted + actualCompleted
		});
	};
	const markFullDayPaid = () => {
		let any = false;
		const nextPrayers = { ...state.prayers };
		let completed = 0;
		FARD_KEYS.forEach((k) => {
			if (nextPrayers[k] > 0) {
				nextPrayers[k] -= 1;
				completed += 1;
				any = true;
			}
		});
		if (!any) return;
		update({
			...state,
			prayers: nextPrayers,
			totalCompleted: state.totalCompleted + completed
		});
	};
	const addBulkDays = (daysCount) => {
		const d = Math.max(1, Math.floor(daysCount) || 0);
		if (!d) return;
		const nextPrayers = { ...state.prayers };
		FARD_KEYS.forEach((k) => {
			nextPrayers[k] += d;
		});
		update({
			...state,
			prayers: nextPrayers
		});
		setShowEstimator(false);
	};
	const totalRemaining = import_react.useMemo(() => FARD_KEYS.reduce((sum, k) => sum + state.prayers[k], 0), [state.prayers]);
	const maxSinglePrayer = import_react.useMemo(() => Math.max(...FARD_KEYS.map((k) => state.prayers[k])), [state.prayers]);
	const estimatedDays = maxSinglePrayer > 0 ? Math.ceil(maxSinglePrayer / state.dailyPace) : 0;
	const finishDate = import_react.useMemo(() => {
		if (!estimatedDays) return null;
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() + estimatedDays);
		return d.toLocaleDateString("ar-EG", {
			day: "numeric",
			month: "long",
			year: "numeric"
		});
	}, [estimatedDays]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: "مُتتبّع القضاء والفوائت (الصلوات والصيام)"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-0.5 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
					children: "خطة هادئة ومُيسّرة لقضاء ما فاتك بالتدريج دون رهق — تُحفظ على جهازك بخصوصية تامة."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setShowEstimator((v) => !v),
						className: "text-xs font-medium px-3 py-2 rounded-lg border border-[#14533C]/35 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/10",
						children: showEstimator ? "إغلاق الحاسبة" : "إضافة أيام فائتة"
					}), totalRemaining > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: markFullDayPaid,
						className: "inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-[#14533C] text-white hover:bg-[#0f422f]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "قضيت يوماً كاملاً (٥ صلوات)" })]
					})]
				})]
			}),
			showEstimator && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-4 flex flex-col sm:flex-row sm:items-end gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
					className: "text-xs text-[#5A5343] dark:text-[#CFC6B2] space-y-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "عدد الأيام الفائتة لإضافتها للصلوات الخمس:" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "number",
						min: 1,
						value: bulkDays,
						onChange: (e) => setBulkDays(e.target.value),
						className: "block w-36 px-3 py-2 rounded-lg bg-white dark:bg-[#0D1412] border border-[#C9B382]/50 text-sm tabular-nums"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => addBulkDays(Number(bulkDays)),
							className: "px-4 py-2 rounded-lg bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f]",
							children: [
								"إضافة ",
								toArabicIndic(Math.max(1, Number(bulkDays) || 1)),
								" يوم"
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => addBulkDays(30),
							className: "px-3 py-2 rounded-lg border border-[#C9B382]/50 text-xs",
							children: "+ شهر (٣٠)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => addBulkDays(365),
							className: "px-3 py-2 rounded-lg border border-[#C9B382]/50 text-xs",
							children: "+ سنة (٣٦٥)"
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
				children: [FARD_KEYS.map((key) => {
					const val = state.prayers[key];
					return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-3.5 text-center space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-xs font-medium text-[#5E625D] dark:text-[#A5AEA8]",
								children: PRAYER_LABELS[key]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-2xl font-bold text-[#181A18] dark:text-[#F2EFE9] tabular-nums",
								children: toArabicIndic(val)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => adjustPrayer(key, -1),
									disabled: val === 0,
									className: "w-8 h-8 rounded-lg bg-[#14533C] text-white disabled:opacity-35 flex items-center justify-center hover:bg-[#0f422f]",
									"aria-label": `قضاء صلاة ${PRAYER_LABELS[key]}`,
									title: "قضيت واحدة",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-3.5 h-3.5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => adjustPrayer(key, 1),
									className: "w-8 h-8 rounded-lg border border-[#181A18]/15 dark:border-white/15 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10",
									"aria-label": `إضافة صلاة ${PRAYER_LABELS[key]}`,
									title: "إضافة واحدة",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" })
								})]
							})
						]
					}, key);
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-3.5 text-center space-y-2.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-xs font-medium text-[#8C6C2F] dark:text-[#E2C27A]",
							children: "أيام الصيام"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-2xl font-bold text-[#8C6C2F] dark:text-[#E2C27A] tabular-nums",
							children: toArabicIndic(state.fastingDays)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => update({
									...state,
									fastingDays: Math.max(0, state.fastingDays - 1)
								}),
								disabled: state.fastingDays === 0,
								className: "w-8 h-8 rounded-lg bg-[#9A7B3E] text-white disabled:opacity-35 flex items-center justify-center hover:bg-[#826630]",
								"aria-label": "قضاء يوم صيام",
								title: "قضيت يوماً",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-3.5 h-3.5" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => update({
									...state,
									fastingDays: state.fastingDays + 1
								}),
								className: "w-8 h-8 rounded-lg border border-[#C9B382]/60 flex items-center justify-center hover:bg-[#9A7B3E]/10",
								"aria-label": "إضافة يوم صيام",
								title: "إضافة يوم",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" })
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pt-3 border-t border-[#181A18]/8 dark:border-white/8 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[#5E625D] dark:text-[#A5AEA8]",
						children: "وتيرة القضاء اليومية:"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "inline-flex rounded-lg border border-[#181A18]/12 dark:border-white/12 overflow-hidden",
						children: [
							1,
							2,
							3
						].map((p) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => update({
								...state,
								dailyPace: p
							}),
							className: `px-3 py-1.5 font-medium transition-colors ${state.dailyPace === p ? "bg-[#14533C] text-white" : "bg-white dark:bg-[#0D1412] text-[#4F534E] dark:text-[#A5AEA8]"}`,
							children: p === 1 ? "يوم/يوم" : p === 2 ? "يومان/يوم" : "٣ أيام/يوم"
						}, p))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center gap-4 text-[#4F534E] dark:text-[#B9BFBA]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "tabular-nums",
							children: [
								"أُنجز حتى الآن:",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsxs("strong", {
									className: "text-[#14533C] dark:text-[#66C7A3]",
									children: [toArabicIndic(state.totalCompleted), " صلاة"]
								})
							]
						}),
						finishDate ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1 tabular-nums",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "w-3.5 h-3.5 text-[#9A7B3E]" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["موعد الإتمام المتوقع: ", finishDate] })]
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[#14533C] dark:text-[#66C7A3]",
							children: "لا توجد فوائت مسجّلة حالياً"
						}),
						(totalRemaining > 0 || state.totalCompleted > 0 || state.fastingDays > 0) && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => update(DEFAULT_STATE),
							className: "inline-flex items-center gap-1 text-[#6B6E68] hover:text-red-600",
							title: "تصفير سجل القضاء",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصفير" })]
						})
					]
				})]
			})
		]
	});
}
// src/components/InheritanceCalculatorPanel.tsx
function gcd(a, b) {
	let x = Math.abs(Math.round(a));
	let y = Math.abs(Math.round(b));
	while (y !== 0) {
		const t = y;
		y = x % y;
		x = t;
	}
	return x || 1;
}
function formatFraction(val) {
	for (const d of [
		2,
		3,
		4,
		6,
		8,
		12,
		24,
		36,
		48,
		72
	]) {
		const n = val * d;
		if (Math.abs(n - Math.round(n)) < .002) {
			const rn = Math.round(n);
			const g = gcd(rn, d);
			return `${toArabicIndic(rn / g)} / ${toArabicIndic(d / g)}`;
		}
	}
	return `${(val * 100).toFixed(1)}٪`;
}
function InheritanceCalculatorPanel({ currency }) {
	const [estateInput, setEstateInput] = import_react.useState("120000");
	const [deceasedGender, setDeceasedGender] = import_react.useState("male");
	const [hasSpouse, setHasSpouse] = import_react.useState(true);
	const [wivesCount, setWivesCount] = import_react.useState(1);
	const [hasFather, setHasFather] = import_react.useState(true);
	const [hasMother, setHasMother] = import_react.useState(true);
	const [sons, setSons] = import_react.useState(1);
	const [daughters, setDaughters] = import_react.useState(2);
	const [fullBrothers, setFullBrothers] = import_react.useState(0);
	const [fullSisters, setFullSisters] = import_react.useState(0);
	const estate = Math.max(0, Number(estateInput) || 0);
	const result = import_react.useMemo(() => {
		const hasChildren = sons > 0 || daughters > 0;
		const totalSiblings = fullBrothers + fullSisters;
		const fixed = [];
		if (hasSpouse) {
			if (deceasedGender === "female") {
				const share = hasChildren ? .25 : .5;
				fixed.push({
					heir: "الزوج",
					count: 1,
					basis: hasChildren ? "الربع (لوجود فرع وارث)" : "النصف (لعدم وجود فرع وارث)",
					weight: share
				});
			} else {
				const share = hasChildren ? 1 / 8 : .25;
				fixed.push({
					heir: wivesCount > 1 ? `الزوجات (${toArabicIndic(wivesCount)})` : "الزوجة",
					count: Math.max(1, wivesCount),
					basis: hasChildren ? "الثمن (لوجود فرع وارث)" : "الربع (لعدم وجود فرع وارث)",
					weight: share
				});
			}
		}
		if (hasMother) {
			const reducedBySiblings = totalSiblings >= 2;
			const motherGetsSixth = hasChildren || reducedBySiblings;
			if (!hasChildren && !reducedBySiblings && hasSpouse && hasFather) {
				const rem = 1 - (deceasedGender === "female" ? .5 : .25);
				fixed.push({
					heir: "الأم",
					count: 1,
					basis: "ثلث الباقي بعد الزوج/الزوجة (المسألة العمرية)",
					weight: rem / 3
				});
			} else fixed.push({
				heir: "الأم",
				count: 1,
				basis: motherGetsSixth ? "السدس (لوجود فرع وارث أو عدد من الإخوة)" : "الثلث (لعدم وجود فرع وارث أو جمع من الإخوة)",
				weight: motherGetsSixth ? 1 / 6 : 1 / 3
			});
		}
		if (hasFather && hasChildren) fixed.push({
			heir: "الأب",
			count: 1,
			basis: sons > 0 ? "السدس فرضاً (لوجود الابن)" : "السدس فرضاً + الباقي تعصيباً إن وُجد",
			weight: 1 / 6
		});
		if (sons === 0 && daughters > 0) fixed.push({
			heir: daughters === 1 ? "البنت" : daughters === 2 ? "البنتان" : `البنات (${toArabicIndic(daughters)})`,
			count: daughters,
			basis: daughters === 1 ? "النصف فرضاً" : "الثلثان فرضاً بالتساوي",
			weight: daughters === 1 ? .5 : 2 / 3
		});
		if (!hasFather && !hasChildren && fullBrothers === 0 && fullSisters > 0) fixed.push({
			heir: fullSisters === 1 ? "الأخت الشقيقة" : `الأخوات الشقيقات (${toArabicIndic(fullSisters)})`,
			count: fullSisters,
			basis: fullSisters === 1 ? "النصف فرضاً" : "الثلثان فرضاً بالتساوي",
			weight: fullSisters === 1 ? .5 : 2 / 3
		});
		const fixedSum = fixed.reduce((s, r) => s + r.weight, 0);
		let remainder = 1 - fixedSum;
		const rows = fixed.map((r) => ({ ...r }));
		let caseType = "عادلة";
		if (remainder > 5e-4) {
			if (sons > 0) {
				const parts = sons * 2 + daughters;
				rows.push({
					heir: sons === 1 ? "الابن" : `الأبناء الذكور (${toArabicIndic(sons)})`,
					count: sons,
					basis: daughters > 0 ? "تعصيباً بالغير (للذكر مثل حظ الأنثيين)" : "الباقي تعصيباً بالتساوي",
					weight: remainder * (sons * 2) / parts
				});
				if (daughters > 0) rows.push({
					heir: daughters === 1 ? "البنت" : `البنات (${toArabicIndic(daughters)})`,
					count: daughters,
					basis: "تعصيباً بالغير مع الإخوة الذكور",
					weight: remainder * daughters / parts
				});
				remainder = 0;
			} else if (hasFather) {
				const existingFather = rows.find((r) => r.heir === "الأب");
				if (existingFather) {
					existingFather.weight += remainder;
					existingFather.note = "شمل السدس والباقي تعصيباً";
				} else rows.push({
					heir: "الأب",
					count: 1,
					basis: "الباقي تعصيباً (لعدم وجود ابن)",
					weight: remainder
				});
				remainder = 0;
			} else if (fullBrothers > 0) {
				const parts = fullBrothers * 2 + fullSisters;
				rows.push({
					heir: fullBrothers === 1 ? "الأخ الشقيق" : `الإخوة الأشقاء (${toArabicIndic(fullBrothers)})`,
					count: fullBrothers,
					basis: fullSisters > 0 ? "تعصيباً (للذكر مثل حظ الأنثيين)" : "الباقي تعصيباً بالتساوي",
					weight: remainder * (fullBrothers * 2) / parts
				});
				if (fullSisters > 0) rows.push({
					heir: fullSisters === 1 ? "الأخت الشقيقة" : `الأخوات الشقيقات (${toArabicIndic(fullSisters)})`,
					count: fullSisters,
					basis: "تعصيباً بالغير مع الأخ الشقيق",
					weight: remainder * fullSisters / parts
				});
				remainder = 0;
			} else {
				const nonSpouse = rows.filter((r) => r.heir !== "الزوج" && !r.heir.startsWith("الزوجة") && !r.heir.startsWith("الزوجات"));
				const nsSum = nonSpouse.reduce((s, r) => s + r.weight, 0);
				if (nsSum > 0) {
					caseType = "رد";
					nonSpouse.forEach((r) => {
						r.weight += remainder * r.weight / nsSum;
						r.note = "شمل الردّ بالتناسب";
					});
					remainder = 0;
				}
			}
		} else if (fixedSum > 1.0005) {
			caseType = "عول";
			rows.forEach((r) => {
				r.weight = r.weight / fixedSum;
				r.note = "عول (خفض تناسبي لزيادة الفروض)";
			});
		}
		return {
			rows,
			caseType,
			leftover: remainder
		};
	}, [
		deceasedGender,
		hasSpouse,
		wivesCount,
		hasFather,
		hasMother,
		sons,
		daughters,
		fullBrothers,
		fullSisters
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#181A18]/8 dark:border-white/8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-10 h-10 rounded-xl bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Scale, { className: "w-5 h-5" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
						children: "حاسبة المواريث الشرعية (المبسّطة)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-0.5 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
						children: "تقدير تقريبي للأنصبة الشرعية الأساسية (الفروض، التعصيب، العول، الرد، والمسألة العمرية)."
					})] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "text-xs font-medium px-3 py-1 rounded-full bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 text-[#8C6C2F] dark:text-[#E2C27A] self-start",
					children: ["نوع المسألة: ", result.caseType]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"صافي التركة بعد الديون والوصية (",
							currency,
							")"
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 0,
							value: estateInput,
							onChange: (e) => setEstateInput(e.target.value),
							className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "المتوفى" }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 gap-2",
							children: ["male", "female"].map((g) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setDeceasedGender(g),
								className: `py-2.5 rounded-xl border text-xs font-medium transition-colors ${deceasedGender === g ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/12 dark:border-white/12"}`,
								children: g === "male" ? "رجل (ذَكر)" : "امرأة (أنثى)"
							}, g))
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["الوالدان و", deceasedGender === "male" ? "الزوجة" : "الزوج"] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/10 dark:border-white/10 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: hasSpouse,
										onChange: (e) => setHasSpouse(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: deceasedGender === "male" ? "زوجة" : "زوج" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/10 dark:border-white/10 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: hasFather,
										onChange: (e) => setHasFather(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الأب" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/10 dark:border-white/10 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: hasMother,
										onChange: (e) => setHasMother(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الأم" })]
								})
							]
						})]
					}),
					hasSpouse && deceasedGender === "male" && /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "عدد الزوجات (١ – ٤)" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 1,
							max: 4,
							value: wivesCount,
							onChange: (e) => setWivesCount(Math.max(1, Math.min(4, Number(e.target.value) || 1))),
							className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "عدد الأبناء الذكور" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 0,
							value: sons,
							onChange: (e) => setSons(Math.max(0, Number(e.target.value) || 0)),
							className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "عدد البنات" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 0,
							value: daughters,
							onChange: (e) => setDaughters(Math.max(0, Number(e.target.value) || 0)),
							className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "عدد الإخوة الأشقاء (يُرَثون عند عدم الأب والابن)" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 0,
							value: fullBrothers,
							onChange: (e) => setFullBrothers(Math.max(0, Number(e.target.value) || 0)),
							className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
						className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "عدد الأخوات الشقيقات" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "number",
							min: 0,
							value: fullSisters,
							onChange: (e) => setFullSisters(Math.max(0, Number(e.target.value) || 0)),
							className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-xl border border-[#181A18]/10 dark:border-white/10 overflow-x-auto",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
					className: "w-full text-right text-xs sm:text-sm",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", {
						className: "bg-[#F8F6F1] dark:bg-[#0D1412] text-[#5E625D] dark:text-[#A5AEA8]",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "px-4 py-3 font-medium",
								children: "الوارث"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "px-4 py-3 font-medium",
								children: "النصيب / السبب"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "px-4 py-3 font-medium text-center",
								children: "النسبة"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "px-4 py-3 font-medium text-left",
								children: "المبلغ المستحق"
							})
						] })
					}), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
						className: "divide-y divide-[#181A18]/8 dark:divide-white/8",
						children: result.rows.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("tr", { children: /* @__PURE__ */ import_jsx_runtime.jsx("td", {
							colSpan: 4,
							className: "px-4 py-8 text-center text-[#6B6E68]",
							children: "اختر وارثاً واحداً على الأقل لعرض توزيع التركة."
						}) }) : result.rows.map((row) => {
							const amount = estate * row.weight;
							const perPerson = row.count > 1 ? amount / row.count : null;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								className: "hover:bg-[#F8F6F1]/50 dark:hover:bg-white/3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "px-4 py-3 font-semibold text-[#181A18] dark:text-[#F2EFE9] whitespace-nowrap",
										children: row.heir
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
										className: "px-4 py-3 text-xs text-[#5E625D] dark:text-[#A5AEA8]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: row.basis }), row.note && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "block text-[11px] text-[#9A7B3E] dark:text-[#E2C27A] mt-0.5",
											children: [
												"(",
												row.note,
												")"
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
										className: "px-4 py-3 text-center tabular-nums whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-semibold text-[#14533C] dark:text-[#66C7A3]",
											children: formatFraction(row.weight)
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "block text-[11px] text-[#6B6E68]",
											children: [(row.weight * 100).toFixed(1), "٪"]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
										className: "px-4 py-3 text-left tabular-nums whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-semibold text-[#181A18] dark:text-[#F2EFE9]",
											children: [
												amount.toLocaleString("ar-EG", { maximumFractionDigits: 2 }),
												" ",
												currency
											]
										}), perPerson !== null && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "block text-[11px] text-[#6B6E68]",
											children: [
												"لكل فرد: ",
												perPerson.toLocaleString("ar-EG", { maximumFractionDigits: 2 }),
												" ",
												currency
											]
										})]
									})
								]
							}, row.heir);
						})
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/40 p-3.5 flex items-start gap-2.5 text-xs text-[#5A5343] dark:text-[#CFC6B2] leading-relaxed",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "w-4 h-4 text-[#9A7B3E] shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "تنبيه فقهي مهم:" }), " هذه الحاسبة مخصّصة للاستئناس السريع في المسائل الشائعة فقط (الزوجين والأبوين والأبناء والإخوة الأشقاء). عند وجود أجداد، أو إخوة لأم/لأب، أو أولاد ابن، أو وصية واجبة، يرجى مراجعة دار الإفتاء أو عالم مختص بالمواريث لتنفيذ القسمة الرسمية."] })]
			})
		]
	});
}
// src/components/HabitsFridayView.tsx
var FARD_PRAYERS = [
	"fajr",
	"dhuhr",
	"asr",
	"maghrib",
	"isha"
];
var PRAYER_STATUS_OPTIONS = [
	{
		id: "jamaah",
		label: "جماعة",
		short: "ج",
		cls: "bg-[#14533C] text-white border-[#14533C]"
	},
	{
		id: "on_time",
		label: "في وقتها",
		short: "و",
		cls: "bg-[#1E5C46]/15 text-[#14533C] dark:text-[#66C7A3] border-[#14533C]/40"
	},
	{
		id: "qada",
		label: "قضاء",
		short: "ق",
		cls: "bg-amber-600/15 text-amber-800 dark:text-amber-300 border-amber-600/40"
	},
	{
		id: "none",
		label: "لم تُسجّل",
		short: "—",
		cls: "bg-[#F8F6F1] dark:bg-[#0D1412] text-[#6B6E68] dark:text-[#9CA5A0] border-[#181A18]/12 dark:border-white/12"
	}
];
var FRIDAY_ITEMS = [
	{
		id: "ghusl",
		title: "الاغتسال والتطيب ولبس أحسن الثياب",
		desc: "سنة مؤكدة ليوم الجمعة."
	},
	{
		id: "siwak",
		title: "السواك والتبكير إلى المسجد",
		desc: "الملائكة تكتب الأسبق فالأسبق."
	},
	{
		id: "kahf",
		title: "قراءة سورة الكهف",
		desc: "نور ما بين الجمعتين."
	},
	{
		id: "salawat",
		title: "الإكثار من الصلاة على النبي ﷺ",
		desc: "إن صلاتكم معروضة عليّ يوم الجمعة."
	},
	{
		id: "khutbah",
		title: "الإنصات التام للخطبة وصلاة الجمعة",
		desc: "من قال لصاحبه أنصت فقد لغا."
	},
	{
		id: "sadaqah",
		title: "التصدق في يوم الجمعة",
		desc: "الصدقة يوم الجمعة مضاعفة الأجر والبركة."
	},
	{
		id: "dua",
		title: "تحرّي ساعة الاستجابة (آخر ساعة قبل المغرب)",
		desc: "لا يوافقها عبد مسلم يسأل الله شيئاً إلا أعطاه إياه."
	},
	{
		id: "adhkar",
		title: "أذكار الصباح والمساء وما بعد الصلاة",
		desc: "حصن المسلم وسكينة القلب."
	}
];
function HabitsFridayView({ now, activeTab, onChangeTab, todayTimes, onOpenKahf, sadaqahEntries, onAddSadaqah, onDeleteSadaqah, waterCups, waterGoal, onSetWaterCups, onSetWaterGoal, medications, onAddMedication, onDeleteMedication, onToggleMedicationEnabled, onToggleMedicationDose, customHabits, onAddHabit, onToggleHabitDone, onToggleHabitReminder, onDeleteHabit, fridayChecklist, onToggleFridayItem, salawatCount, onIncrementSalawat, onResetSalawat, prayerLogByDate, onSetPrayerStatus, notifSettings, onUpdateNotifSettings }) {
	const todayKey = getDateKey(now);
	const [sadaqahType, setSadaqahType] = import_react.useState("مال");
	const [sadaqahAmount, setSadaqahAmount] = import_react.useState("");
	const [sadaqahNote, setSadaqahNote] = import_react.useState("");
	const [medName, setMedName] = import_react.useState("");
	const [medDosage, setMedDosage] = import_react.useState("");
	const [medNotes, setMedNotes] = import_react.useState("");
	const [medTimeInput, setMedTimeInput] = import_react.useState("08:00");
	const [medTimes, setMedTimes] = import_react.useState(["08:00"]);
	const [habitTitle, setHabitTitle] = import_react.useState("");
	const [habitCat, setHabitCat] = import_react.useState("عبادة");
	const [habitTime, setHabitTime] = import_react.useState("07:00");
	const [habitReminderOn, setHabitReminderOn] = import_react.useState(true);
	const [zakatCurrency, setZakatCurrency] = import_react.useState("ج.م");
	const [zakatStandard, setZakatStandard] = import_react.useState("gold");
	const [goldPricePerGram, setGoldPricePerGram] = import_react.useState("");
	const [silverPricePerGram, setSilverPricePerGram] = import_react.useState("");
	const [zakatCash, setZakatCash] = import_react.useState("");
	const [zakatGold24, setZakatGold24] = import_react.useState("");
	const [zakatGold21, setZakatGold21] = import_react.useState("");
	const [zakatGold18, setZakatGold18] = import_react.useState("");
	const [zakatSilver, setZakatSilver] = import_react.useState("");
	const [zakatInvestments, setZakatInvestments] = import_react.useState("");
	const [zakatOwedToMe, setZakatOwedToMe] = import_react.useState("");
	const [zakatDebts, setZakatDebts] = import_react.useState("");
	const toNum = (val) => {
		const n = Number(val);
		return Number.isFinite(n) && n > 0 ? n : 0;
	};
	const goldP = toNum(goldPricePerGram);
	const silverP = toNum(silverPricePerGram);
	const goldValue = (toNum(zakatGold24) + toNum(zakatGold21) * .875 + toNum(zakatGold18) * .75) * goldP;
	const silverValue = toNum(zakatSilver) * silverP;
	const totalAssets = toNum(zakatCash) + goldValue + silverValue + toNum(zakatInvestments) + toNum(zakatOwedToMe);
	const netZakatable = Math.max(0, totalAssets - toNum(zakatDebts));
	const nisabThreshold = zakatStandard === "gold" ? 85 * goldP : 595 * silverP;
	const hasNisabPrice = nisabThreshold > 0;
	const isZakatDue = hasNisabPrice && netZakatable >= nisabThreshold;
	const zakatAmount = isZakatDue ? netZakatable * .025 : 0;
	const todayPrayerLog = prayerLogByDate[todayKey] ?? {};
	const todayLoggedCount = FARD_PRAYERS.filter((pk) => {
		const st = todayPrayerLog[pk];
		return st && st !== "none";
	}).length;
	const todayJamaahCount = FARD_PRAYERS.filter((pk) => todayPrayerLog[pk] === "jamaah").length;
	const last7Days = Array.from({ length: 7 }, (_, i) => {
		const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - i));
		return {
			key: getDateKey(d),
			dayLabel: d.toLocaleDateString("ar-EG", { weekday: "short" }),
			dateLabel: `${d.getDate()}/${d.getMonth() + 1}`,
			isToday: i === 6
		};
	});
	const waterPct = Math.min(100, Math.round(waterCups / Math.max(1, waterGoal) * 100));
	const todaySadaqah = sadaqahEntries.filter((e) => e.date === todayKey);
	const goldenHourStart = /* @__PURE__ */ new Date(todayTimes.maghrib.getTime() - 36e5);
	const isInsideGoldenHour = now.getDay() === 5 && now.getTime() >= goldenHourStart.getTime() && now.getTime() < todayTimes.maghrib.getTime();
	const timeToMaghrib = Math.max(0, todayTimes.maghrib.getTime() - now.getTime());
	const handleSubmitSadaqah = (e) => {
		e.preventDefault();
		onAddSadaqah({
			date: todayKey,
			type: sadaqahType,
			amount: sadaqahAmount.trim(),
			note: sadaqahNote.trim() || `صدقة (${sadaqahType})`
		});
		setSadaqahAmount("");
		setSadaqahNote("");
	};
	const handleAddMedTime = () => {
		if (!medTimeInput || medTimes.includes(medTimeInput)) return;
		setMedTimes((prev) => [...prev, medTimeInput].sort());
	};
	const handleSubmitMed = (e) => {
		e.preventDefault();
		if (!medName.trim()) return;
		const finalTimes = medTimes.length > 0 ? medTimes : [medTimeInput || "08:00"];
		onAddMedication({
			name: medName.trim(),
			dosage: medDosage.trim(),
			notes: medNotes.trim(),
			times: finalTimes,
			enabled: true
		});
		setMedName("");
		setMedDosage("");
		setMedNotes("");
		setMedTimes(["08:00"]);
	};
	const handleSubmitHabit = (e) => {
		e.preventDefault();
		if (!habitTitle.trim()) return;
		onAddHabit({
			title: habitTitle.trim(),
			category: habitCat,
			reminderTime: habitTime,
			reminderEnabled: habitReminderOn
		});
		setHabitTitle("");
	};
	const fridayDoneCount = FRIDAY_ITEMS.filter((i) => fridayChecklist[i.id]).length;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8 animate-fade-in",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#181A18]/10 dark:border-white/10",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
				children: activeTab === "prayers" ? "متابعة الصلوات الخمس اليومية" : activeTab === "friday" ? "عبادات يوم الجمعة" : activeTab === "journal" ? "دفتر الدعاء والمحاسبة اليومية" : activeTab === "zakat" ? "الزكاة والفدية والمواريث الشرعية" : "عاداتي اليومية"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
				children: activeTab === "prayers" ? "سجّل صلواتك الخمس يومياً (جماعة، في وقتها، أو قضاء) وتابع التزامك خلال آخر ٧ أيام." : activeTab === "friday" ? "قائمة تفاعلية لسنن وعبادات يوم الجمعة المبارك مع عداد الصلاة على النبي ﷺ." : activeTab === "journal" ? "أدعيتك الخاصة مع أرشيف «استُجيب بفضل الله»، ومحاسبة وامتنان يومي محفوظ على جهازك فقط." : activeTab === "zakat" ? "احسب نصاب الزكاة، فدية الصيام وكفارة اليمين، وتوزيع المواريث الشرعية المبسطة." : "متابعة الصدقة، شرب الماء، مواعيد أدويتك التي تكتبها بنفسك، وعاداتك اليومية."
			})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "inline-flex flex-wrap items-center p-1 rounded-xl bg-[#EDE9E0] dark:bg-white/10 self-start lg:self-auto gap-0.5",
				children: [
					{
						id: "prayers",
						label: "صلواتي"
					},
					{
						id: "habits",
						label: "عاداتي"
					},
					{
						id: "journal",
						label: "دفتر الدعاء"
					},
					{
						id: "friday",
						label: "يوم الجمعة"
					},
					{
						id: "zakat",
						label: "الزكاة والمواريث"
					}
				].map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => onChangeTab(t.id),
					className: `px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${activeTab === t.id ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
					children: t.label
				}, t.id))
			})]
		}), activeTab === "prayers" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-7",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#181A18]/8 dark:border-white/8",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-xl bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(CalendarCheck2, { className: "w-5 h-5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
									className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: [
										"سجل صلوات اليوم (",
										todayKey,
										")"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
									children: [
										"المسجّل: ",
										todayLoggedCount,
										" / 5 صلوات · جماعة: ",
										todayJamaahCount
									]
								})] })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-xs text-[#14533C] dark:text-[#66C7A3] font-semibold tabular-nums",
								children: [Math.round(todayLoggedCount / 5 * 100), "% من صلوات اليوم"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-4 h-2 rounded-full bg-[#EDE9E0] dark:bg-white/10 overflow-hidden",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-full rounded-full bg-[#14533C] dark:bg-[#66C7A3] transition-all duration-300",
								style: { width: `${Math.round(todayLoggedCount / 5 * 100)}%` }
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-6 space-y-3",
							children: FARD_PRAYERS.map((pk) => {
								const status = todayPrayerLog[pk] ?? "none";
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between sm:justify-start gap-4",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-base font-semibold text-[#181A18] dark:text-[#F2EFE9] w-16",
											children: PRAYER_LABELS[pk]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
											children: ["الأذان: ", formatTimeAr(todayTimes[pk])]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: PRAYER_STATUS_OPTIONS.map((opt) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => onSetPrayerStatus(todayKey, pk, opt.id),
											className: `px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${status === opt.id ? opt.cls : "bg-white dark:bg-[#121A17] border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:border-[#14533C]/40"}`,
											children: opt.label
										}, opt.id))
									})]
								}, pk);
							})
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 overflow-x-auto",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3 mb-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: "التزامك خلال آخر ٧ أيام"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: "اضغط على أي خانة لتغيير حالتها مباشرةً (جماعة ← في وقتها ← قضاء ← غير مسجلة)."
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-3 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-[#14533C] dark:text-[#66C7A3]",
									children: "ج"
								}), " جماعة"] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-[#1E5C46] dark:text-[#66C7A3]",
									children: "و"
								}), " في وقتها"] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-amber-700 dark:text-amber-300",
									children: "ق"
								}), " قضاء"] })
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
						className: "w-full text-sm border-collapse min-w-[560px]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							className: "border-b border-[#181A18]/12 dark:border-white/12 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "py-2.5 text-right font-medium",
								children: "الصلاة"
							}), last7Days.map((day) => /* @__PURE__ */ import_jsx_runtime.jsxs("th", {
								className: "py-2.5 text-center font-medium",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: day.isToday ? "text-[#14533C] dark:text-[#66C7A3] font-semibold" : "",
									children: day.isToday ? "اليوم" : day.dayLabel
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[11px] opacity-75 tabular-nums",
									children: day.dateLabel
								})]
							}, day.key))]
						}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", { children: FARD_PRAYERS.map((pk) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							className: "border-b last:border-b-0 border-[#181A18]/6 dark:border-white/6",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
								className: "py-3 font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: PRAYER_LABELS[pk]
							}), last7Days.map((day) => {
								const current = prayerLogByDate[day.key]?.[pk] ?? "none";
								const opt = PRAYER_STATUS_OPTIONS.find((o) => o.id === current) ?? PRAYER_STATUS_OPTIONS[3];
								const nextMap = {
									none: "jamaah",
									jamaah: "on_time",
									on_time: "qada",
									qada: "none"
								};
								return /* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-2.5 text-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => onSetPrayerStatus(day.key, pk, nextMap[current]),
										className: `w-9 h-9 rounded-lg border text-xs font-semibold transition-colors ${opt.cls}`,
										title: `${PRAYER_LABELS[pk]} (${day.dateLabel}): ${opt.label}`,
										children: opt.short
									})
								}, day.key);
							})]
						}, pk)) })]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(QadaTrackerPanel, {})
			]
		}) : activeTab === "zakat" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-8 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-7 space-y-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#181A18]/8 dark:border-white/8",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-xl bg-[#9A7B3E]/12 dark:bg-[#D4B46E]/15 text-[#9A7B3E] dark:text-[#E2C27A] flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Calculator, { className: "w-5 h-5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: "أدخل بيانات مالك لحساب الزكاة"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: "تُحسب محلياً على جهازك فقط ولا تُرسل أي بيانات مالية لأي خادم."
								})] })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: zakatCurrency,
								onChange: (e) => setZakatCurrency(e.target.value),
								className: "px-3 py-1.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-xs font-medium",
								"aria-label": "العملة",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "ج.م",
										children: "جنيه مصري (ج.م)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "ر.س",
										children: "ريال سعودي (ر.س)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "د.إ",
										children: "درهم إماراتي (د.إ)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "د.ك",
										children: "دينار كويتي (د.ك)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "د.أ",
										children: "دينار أردني (د.أ)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "USD",
										children: "دولار أمريكي (USD)"
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-4 space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: "معيار النصاب"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "inline-flex p-0.5 rounded-lg bg-[#E9E4DA] dark:bg-white/10 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setZakatStandard("gold"),
										className: `px-3 py-1 rounded-md font-medium ${zakatStandard === "gold" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3]" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
										children: "الذهب (٨٥ جم عيار ٢٤)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setZakatStandard("silver"),
										className: `px-3 py-1 rounded-md font-medium ${zakatStandard === "silver" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3]" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
										children: "الفضة (٥٩٥ جم)"
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: [
										"سعر جرام الذهب عيار ٢٤ اليوم (",
										zakatCurrency,
										")",
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: 0,
											step: "any",
											value: goldPricePerGram,
											onChange: (e) => setGoldPricePerGram(e.target.value),
											placeholder: "أدخل السعر الحالي...",
											className: "mt-1 w-full px-3 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: [
										"سعر جرام الفضة اليوم (",
										zakatCurrency,
										")",
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: 0,
											step: "any",
											value: silverPricePerGram,
											onChange: (e) => setSilverPricePerGram(e.target.value),
											placeholder: "أدخل السعر الحالي...",
											className: "mt-1 w-full px-3 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: [
										"النقد والمدخرات البنكية (",
										zakatCurrency,
										")",
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: 0,
											step: "any",
											value: zakatCash,
											onChange: (e) => setZakatCash(e.target.value),
											placeholder: "0",
											className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: [
										"الأسهم وعروض التجارة (",
										zakatCurrency,
										")",
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: 0,
											step: "any",
											value: zakatInvestments,
											onChange: (e) => setZakatInvestments(e.target.value),
											placeholder: "0",
											className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: ["ذهب عيار ٢٤ (بالجرام)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "number",
										min: 0,
										step: "any",
										value: zakatGold24,
										onChange: (e) => setZakatGold24(e.target.value),
										placeholder: "0",
										className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: ["ذهب عيار ٢١ (بالجرام)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "number",
										min: 0,
										step: "any",
										value: zakatGold21,
										onChange: (e) => setZakatGold21(e.target.value),
										placeholder: "0",
										className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: ["ذهب عيار ١٨ (بالجرام)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "number",
										min: 0,
										step: "any",
										value: zakatGold18,
										onChange: (e) => setZakatGold18(e.target.value),
										placeholder: "0",
										className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: ["الفضة (بالجرام)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "number",
										min: 0,
										step: "any",
										value: zakatSilver,
										onChange: (e) => setZakatSilver(e.target.value),
										placeholder: "0",
										className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: [
										"ديون مرجوّة السداد لك عند الغير (",
										zakatCurrency,
										")",
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: 0,
											step: "any",
											value: zakatOwedToMe,
											onChange: (e) => setZakatOwedToMe(e.target.value),
											placeholder: "0",
											className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-amber-800 dark:text-amber-300",
									children: [
										"يُخصم: الديون الحالّة عليك (",
										zakatCurrency,
										")",
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: 0,
											step: "any",
											value: zakatDebts,
											onChange: (e) => setZakatDebts(e.target.value),
											placeholder: "0",
											className: "mt-1 w-full px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-amber-700/25 dark:border-amber-400/25 text-sm tabular-nums text-[#181A18] dark:text-[#F2EFE9]"
										})
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
					className: "lg:col-span-4 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-6 space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-xs font-medium text-[#8C6C2F] dark:text-[#E2C27A]",
								children: "نتيجة حساب الزكاة"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2.5 text-sm border-b border-[#C9B382]/35 pb-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#575A55] dark:text-[#CFC6B0]",
											children: "إجمالي الأصول"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-semibold tabular-nums",
											children: [
												totalAssets.toLocaleString("ar-EG", { maximumFractionDigits: 2 }),
												" ",
												zakatCurrency
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#575A55] dark:text-[#CFC6B0]",
											children: "صافي الوعاء الزكوي"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-semibold tabular-nums",
											children: [
												netZakatable.toLocaleString("ar-EG", { maximumFractionDigits: 2 }),
												" ",
												zakatCurrency
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[#575A55] dark:text-[#CFC6B0]",
											children: "قيمة النصاب"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-semibold tabular-nums",
											children: hasNisabPrice ? `${nisabThreshold.toLocaleString("ar-EG", { maximumFractionDigits: 2 })} ${zakatCurrency}` : "أدخل سعر الجرام"
										})]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-xs text-[#6B6E68] dark:text-[#BDB49F]",
								children: !hasNisabPrice ? `أدخل سعر جرام ${zakatStandard === "gold" ? "الذهب" : "الفضة"} أعلاه لتحديد بلوغ النصاب.` : isZakatDue ? "بلغ مالك النصاب — مقدار الزكاة الواجبة (٢٫٥٪):" : "لم يبلغ صافي المال النصاب بعد — لا تجب الزكاة حالياً."
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-2 text-3xl font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
								children: [
									zakatAmount.toLocaleString("ar-EG", { maximumFractionDigits: 2 }),
									" ",
									zakatCurrency
								]
							})] })
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-2 text-xs text-[#4F534E] dark:text-[#B9BFBA] leading-relaxed",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: "شروط وجوب الزكاة باختصار"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "• بلوغ النصاب (ما يعادل ٨٥ جرام ذهب عيار ٢٤ أو ٥٩٥ جرام فضة)." }),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "• مرور حول هجري كامل (٣٥٤ يوماً) على المال وهو فوق النصاب." }),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "• أن يكون المال فائضاً عن الحاجات الأصلية (المسكن، المركب، النفقة المعتادة)." }),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "• الحُلِيّ المستعمل للزينة فيه خلاف بين المذاهب؛ راجع أهل العلم في مسألتك الخاصة." })
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-12 space-y-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(FidyahKaffarahSection, { currency: zakatCurrency }), /* @__PURE__ */ import_jsx_runtime.jsx(InheritanceCalculatorPanel, { currency: zakatCurrency })]
				})
			]
		}) : activeTab === "journal" ? /* @__PURE__ */ import_jsx_runtime.jsx(ReflectionJournalPanel, {}) : activeTab === "habits" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(DataBackupCard, {}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("section", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 flex flex-col justify-between",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-10 h-10 rounded-xl bg-[#9A7B3E]/12 dark:bg-[#D4B46E]/15 text-[#9A7B3E] dark:text-[#E2C27A] flex items-center justify-center",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(HeartHandshake, { className: "w-5 h-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: "الصدقة اليومية"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
										children: ["«ما نقصت صدقةٌ من مال» · المسجل اليوم: ", todaySadaqah.length]
									})] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onUpdateNotifSettings({ sadaqahEnabled: !notifSettings.sadaqahEnabled }),
									className: `inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${notifSettings.sadaqahEnabled ? "bg-[#14533C]/10 border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3]" : "border-[#181A18]/12 dark:border-white/12 text-[#6B6E68]"}`,
									children: [notifSettings.sadaqahEnabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(BellOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تذكير" })]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-4 flex items-center justify-between gap-3 text-xs bg-[#F8F6F1] dark:bg-[#0D1412] rounded-xl px-4 py-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[#575A55] dark:text-[#B4B9B3]",
									children: "وقت التذكير اليومي بالصدقة"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "time",
									value: notifSettings.sadaqahTime,
									onChange: (e) => onUpdateNotifSettings({ sadaqahTime: e.target.value }),
									className: "px-2 py-1 rounded-md bg-white dark:bg-[#151F1C] border border-[#181A18]/15 dark:border-white/15 tabular-nums"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
								onSubmit: handleSubmitSadaqah,
								className: "mt-4 space-y-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
										value: sadaqahType,
										onChange: (e) => setSadaqahType(e.target.value),
										className: "px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "مال",
												children: "صدقة مال"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "إطعام",
												children: "إطعام طعام"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "سقيا",
												children: "سقيا ماء"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "كلمة طيبة",
												children: "كلمة طيبة"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: "مساعدة",
												children: "مساعدة إنسان"
											})
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: sadaqahAmount,
										onChange: (e) => setSadaqahAmount(e.target.value),
										placeholder: "القيمة (اختياري)",
										className: "px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: sadaqahNote,
										onChange: (e) => setSadaqahNote(e.target.value),
										placeholder: "ملاحظة أو نية الصدقة...",
										className: "flex-1 px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "submit",
										className: "px-4 py-2 rounded-lg bg-[#14533C] text-white text-sm font-medium hover:bg-[#0f422f] transition-colors whitespace-nowrap",
										children: "تسجيل"
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-4 space-y-2 max-h-40 overflow-y-auto",
								children: sadaqahEntries.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] py-2",
									children: "لم تُسجّل صدقة بعد. ابدأ بعمل يسير ولو بكلمة طيبة."
								}) : sadaqahEntries.slice(0, 5).map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2 text-xs py-2 border-b last:border-b-0 border-[#181A18]/6 dark:border-white/6",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-semibold text-[#181A18] dark:text-[#F2EFE9]",
											children: entry.note
										}),
										entry.amount && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-[#9A7B3E] dark:text-[#E2C27A] mr-2",
											children: [
												"(",
												entry.amount,
												")"
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "block text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
											children: entry.date
										})
									] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => onDeleteSadaqah(entry.id),
										className: "p-1.5 text-[#8E928C] hover:text-red-600 transition-colors",
										"aria-label": "حذف سجل الصدقة",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									})]
								}, entry.id))
							})
						] })
					}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 flex flex-col justify-between",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-10 h-10 rounded-xl bg-sky-600/10 dark:bg-sky-400/15 text-sky-700 dark:text-sky-300 flex items-center justify-center",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Droplets, { className: "w-5 h-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: "متابعة شرب الماء"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
										children: [
											"الهدف اليومي: ",
											waterGoal,
											" أكواب (",
											(waterGoal * .25).toFixed(2),
											" لتر)"
										]
									})] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onUpdateNotifSettings({ waterEnabled: !notifSettings.waterEnabled }),
									className: `inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${notifSettings.waterEnabled ? "bg-[#14533C]/10 border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3]" : "border-[#181A18]/12 dark:border-white/12 text-[#6B6E68]"}`,
									children: [notifSettings.waterEnabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(BellOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تذكير" })]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-6 flex items-center justify-between gap-4 bg-[#F4F8FA] dark:bg-[#0D171C] border border-sky-700/15 dark:border-sky-300/15 rounded-2xl p-5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-sky-800 dark:text-sky-300",
									children: "شربت اليوم"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-1 flex items-baseline gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-4xl font-semibold text-[#181A18] dark:text-[#F2EFE9] tabular-nums",
										children: waterCups
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-sm text-[#5E625D] dark:text-[#A5AEA8] tabular-nums",
										children: [
											"/ ",
											waterGoal,
											" كوب (",
											waterCups * 250,
											" مل)"
										]
									})]
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => onSetWaterCups(Math.max(0, waterCups - 1)),
										className: "w-10 h-10 rounded-xl border border-[#181A18]/15 dark:border-white/15 bg-white dark:bg-[#121A17] flex items-center justify-center hover:bg-[#F1EEE7] transition-colors",
										"aria-label": "إنقاص كوب",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-4 h-4" })
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => onSetWaterCups(waterCups + 1),
										className: "w-10 h-10 rounded-xl bg-sky-700 text-white flex items-center justify-center hover:bg-sky-800 transition-colors",
										"aria-label": "إضافة كوب ماء",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" })
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-4 h-2.5 w-full rounded-full bg-[#EAECEF] dark:bg-white/10 overflow-hidden",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-full rounded-full bg-sky-600 dark:bg-sky-400 transition-all duration-300",
									style: { width: `${waterPct}%` }
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-2 flex items-center justify-between text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "tabular-nums",
									children: [
										"الإنجاز: ",
										waterPct,
										"%"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: waterPct >= 100 ? "أحسنت، أتممت هدفك اليوم!" : `متبقي ${Math.max(0, waterGoal - waterCups)} كوب` })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-5 grid grid-cols-2 gap-3 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: ["الهدف (عدد الأكواب)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "number",
										min: 1,
										max: 20,
										value: waterGoal,
										onChange: (e) => onSetWaterGoal(Math.max(1, Number(e.target.value) || 8)),
										className: "mt-1 w-full px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 tabular-nums"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "block text-[#575A55] dark:text-[#B4B9B3]",
									children: ["تنبيه شرب الماء كل", /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
										value: notifSettings.waterIntervalHours,
										onChange: (e) => onUpdateNotifSettings({ waterIntervalHours: Number(e.target.value) }),
										className: "mt-1 w-full px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: 1,
												children: "ساعة واحدة"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: 2,
												children: "ساعتين"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("option", {
												value: 3,
												children: "٣ ساعات"
											})
										]
									})]
								})]
							})
						] })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#181A18]/8 dark:border-white/8",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-xl bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Pill, { className: "w-5 h-5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: "مواعيد الأدوية (تضيفها بنفسك)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: "اكتب اسم الدواء والجرعة ومواعيد تناوله وسيتم تذكيرك في الوقت المحدد."
								})] })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => onUpdateNotifSettings({ medicationsEnabled: !notifSettings.medicationsEnabled }),
								className: `inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${notifSettings.medicationsEnabled ? "bg-[#14533C]/10 border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3]" : "border-[#181A18]/12 dark:border-white/12 text-[#6B6E68]"}`,
								children: [notifSettings.medicationsEnabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(BellOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تفعيل إشعارات الأدوية" })]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
							onSubmit: handleSubmitMed,
							className: "mt-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-[#F8F6F1] dark:bg-[#0D1412] rounded-xl p-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "md:col-span-3 text-xs text-[#575A55] dark:text-[#B4B9B3]",
									children: ["اسم الدواء *", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										required: true,
										value: medName,
										onChange: (e) => setMedName(e.target.value),
										placeholder: "اكتب اسم الدواء...",
										className: "mt-1 w-full px-3 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 text-sm text-[#181A18] dark:text-[#F2EFE9]"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "md:col-span-2 text-xs text-[#575A55] dark:text-[#B4B9B3]",
									children: ["الجرعة", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: medDosage,
										onChange: (e) => setMedDosage(e.target.value),
										placeholder: "مثال: قرص واحد",
										className: "mt-1 w-full px-3 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 text-sm text-[#181A18] dark:text-[#F2EFE9]"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "md:col-span-2 text-xs text-[#575A55] dark:text-[#B4B9B3]",
									children: ["ملاحظات (قبل/بعد الأكل)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: medNotes,
										onChange: (e) => setMedNotes(e.target.value),
										placeholder: "اختياري...",
										className: "mt-1 w-full px-3 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 text-sm text-[#181A18] dark:text-[#F2EFE9]"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "md:col-span-3 text-xs text-[#575A55] dark:text-[#B4B9B3]",
									children: ["إضافة موعد للتناول", /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "mt-1 flex gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "time",
											value: medTimeInput,
											onChange: (e) => setMedTimeInput(e.target.value),
											className: "flex-1 px-2.5 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: handleAddMedTime,
											className: "px-3 py-2 rounded-lg border border-[#14533C]/40 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/10 whitespace-nowrap",
											children: "+ وقت"
										})]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "submit",
									className: "md:col-span-2 px-4 py-2.5 rounded-lg bg-[#14533C] text-white text-sm font-medium hover:bg-[#0f422f] transition-colors whitespace-nowrap",
									children: "إضافة الدواء"
								}),
								medTimes.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "md:col-span-12 flex flex-wrap items-center gap-2 pt-1 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#6B6E68] dark:text-[#9CA5A0]",
										children: "المواعيد المختارة:"
									}), medTimes.map((t) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setMedTimes((prev) => prev.filter((x) => x !== t)),
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 tabular-nums hover:text-red-600",
										title: "إزالة الوقت",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "×" })]
									}, t))]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-5",
							children: medications.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-center py-8 px-4 rounded-xl border border-dashed border-[#181A18]/15 dark:border-white/15",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#5E625D] dark:text-[#A5AEA8]",
									children: "لا توجد أدوية مضافة بعد. اكتب اسم دوائك ومواعيده في النموذج أعلاه ليبدأ التذكير به."
								})
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
								children: medications.map((med) => {
									const takenToday = med.takenByDate[todayKey] ?? [];
									return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-xl border border-[#181A18]/10 dark:border-white/10 p-4 flex flex-col justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
												className: "font-semibold text-[#181A18] dark:text-[#F2EFE9]",
												children: med.name
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
												children: [med.dosage, med.notes].filter(Boolean).join(" · ") || "جرعة مسجلة"
											})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => onToggleMedicationEnabled(med.id),
													className: `p-1.5 rounded-lg transition-colors ${med.enabled ? "text-[#14533C] dark:text-[#66C7A3]" : "text-[#8E928C]"}`,
													"aria-label": "تبديل تنبيه الدواء",
													children: med.enabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(BellOff, { className: "w-4 h-4" })
												}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => onDeleteMedication(med.id),
													className: "p-1.5 rounded-lg text-[#8E928C] hover:text-red-600 transition-colors",
													"aria-label": "حذف الدواء",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
												})]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "flex flex-wrap gap-2",
											children: med.times.map((t) => {
												const taken = takenToday.includes(t);
												return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
													type: "button",
													onClick: () => onToggleMedicationDose(med.id, t),
													className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors tabular-nums ${taken ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40"}`,
													children: [
														taken ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-3.5 h-3.5" }),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t }),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: taken ? "تم تناولها" : "تسجيل" })
													]
												}, t);
											})
										})]
									}, med.id);
								})
							})
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: "عادات مخصصة (أضف أي عادة تريد المداومة عليها)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-1",
							children: "مثل: ورد القرآن اليومي، أذكار الصباح والمساء، صلة الرحم، القراءة، أو الرياضة."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
							onSubmit: handleSubmitHabit,
							className: "mt-4 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									required: true,
									value: habitTitle,
									onChange: (e) => setHabitTitle(e.target.value),
									placeholder: "اسم العادة الجديدة...",
									className: "md:col-span-5 px-3.5 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									value: habitCat,
									onChange: (e) => setHabitCat(e.target.value),
									className: "md:col-span-2 px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "عبادة",
											children: "عبادة"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "صحة",
											children: "صحة"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "علم",
											children: "علم"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "أخرى",
											children: "أخرى"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "time",
									value: habitTime,
									onChange: (e) => setHabitTime(e.target.value),
									className: "md:col-span-2 px-3 py-2.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm tabular-nums"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setHabitReminderOn((v) => !v),
									className: `md:col-span-1 px-3 py-2.5 rounded-lg border flex items-center justify-center transition-colors ${habitReminderOn ? "bg-[#14533C]/10 border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3]" : "border-[#181A18]/12 dark:border-white/12 text-[#8E928C]"}`,
									title: "تفعيل/إيقاف التذكير",
									children: habitReminderOn ? /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(BellOff, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "submit",
									className: "md:col-span-2 px-4 py-2.5 rounded-lg bg-[#14533C] text-white text-sm font-medium hover:bg-[#0f422f] transition-colors whitespace-nowrap",
									children: "إضافة العادة"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-5 space-y-2.5",
							children: customHabits.map((h) => {
								const doneToday = h.completedDates.includes(todayKey);
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: `flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors ${doneToday ? "bg-[#14533C]/8 border-[#14533C]/30 dark:bg-[#5DC69F]/10 dark:border-[#5DC69F]/30" : "border-[#181A18]/8 dark:border-white/8"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => onToggleHabitDone(h.id),
										className: "flex items-center gap-3 text-right flex-1 min-w-0",
										children: [doneToday ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-5 h-5 text-[#14533C] dark:text-[#66C7A3] shrink-0" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Circle, { className: "w-5 h-5 text-[#8E928C] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: `text-sm font-medium truncate ${doneToday ? "line-through opacity-75" : "text-[#181A18] dark:text-[#F2EFE9]"}`,
												children: h.title
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
												children: [
													h.category,
													h.reminderTime ? ` · تذكير ${h.reminderTime}` : "",
													` · أنجزت ${h.completedDates.length} مرة`
												]
											})]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => onToggleHabitReminder(h.id),
											className: `p-1.5 rounded-lg ${h.reminderEnabled ? "text-[#14533C] dark:text-[#66C7A3]" : "text-[#8E928C]"}`,
											"aria-label": "تبديل إشعار العادة",
											children: h.reminderEnabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(BellOff, { className: "w-4 h-4" })
										}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => onDeleteHabit(h.id),
											className: "p-1.5 rounded-lg text-[#8E928C] hover:text-red-600",
											"aria-label": "حذف العادة",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
										})]
									})]
								}, h.id);
							})
						})
					]
				})
			]
		}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "lg:col-span-8 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-7",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#181A18]/8 dark:border-white/8",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: "سنن وعبادات يوم الجمعة"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-1 tabular-nums",
							children: [
								"أنجزت ",
								fridayDoneCount,
								" من ",
								FRIDAY_ITEMS.length,
								" من عبادات الجمعة"
							]
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onOpenKahf,
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f] transition-colors whitespace-nowrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "قراءة سورة الكهف" })]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-4 h-1.5 rounded-full bg-[#EDE9E0] dark:bg-white/10 overflow-hidden",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-full rounded-full bg-[#14533C] dark:bg-[#66C7A3] transition-all duration-300",
							style: { width: `${Math.round(fridayDoneCount / FRIDAY_ITEMS.length * 100)}%` }
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-5 space-y-2.5",
						children: FRIDAY_ITEMS.map((item) => {
							const checked = Boolean(fridayChecklist[item.id]);
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => onToggleFridayItem(item.id),
								className: `w-full text-right flex items-start gap-3.5 p-4 rounded-xl border transition-colors ${checked ? "bg-[#14533C]/8 border-[#14533C]/35 dark:bg-[#5DC69F]/10 dark:border-[#5DC69F]/35" : "border-[#181A18]/8 dark:border-white/8 hover:bg-[#F8F6F1] dark:hover:bg-white/5"}`,
								children: [checked ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-5 h-5 text-[#14533C] dark:text-[#66C7A3] mt-0.5 shrink-0" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Circle, { className: "w-5 h-5 text-[#8E928C] mt-0.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: `text-sm font-semibold ${checked ? "line-through opacity-75" : "text-[#181A18] dark:text-[#F2EFE9]"}`,
									children: item.title
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
									children: item.desc
								})] })]
							}, item.id);
						})
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
				className: "lg:col-span-4 space-y-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-6 text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#8C6C2F] dark:text-[#E2C27A]",
							children: "عداد الصلاة على النبي ﷺ"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 font-editorial text-xl text-[#1E1A12] dark:text-[#F2EAD8]",
							children: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "my-5 text-5xl font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
							children: salawatCount
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onIncrementSalawat,
								className: "flex-1 py-3 px-4 rounded-xl bg-[#14533C] text-white font-medium text-sm hover:bg-[#0f422f] active:scale-[0.99] transition-all",
								children: "+ صلِّ على النبي"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onResetSalawat,
								className: "w-11 h-11 rounded-xl border border-[#181A18]/15 dark:border-white/15 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5",
								"aria-label": "تصفير العداد",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" })
							})]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3]",
							children: "ساعة الاستجابة (آخر ساعة قبل المغرب)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-2 text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9] tabular-nums",
							children: [
								formatTimeAr(goldenHourStart),
								" — ",
								formatTimeAr(todayTimes.maghrib)
							]
						}),
						isInsideGoldenHour ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#9A7B3E] dark:text-[#E2C27A]",
								children: "أنت الآن داخل ساعة الاستجابة — أكثر من الدعاء!"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								dir: "ltr",
								className: "mt-1 text-2xl font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums text-right",
								children: formatCountdown(timeToMaghrib)
							})]
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-2 text-xs text-[#6B6E68] dark:text-[#9CA5A0] leading-relaxed",
							children: "أرجى أوقات الإجابة يوم الجمعة آخر ساعة بعد العصر قبل غروب الشمس."
						})
					]
				})]
			})]
		})]
	});
}
export { HabitsFridayView };
