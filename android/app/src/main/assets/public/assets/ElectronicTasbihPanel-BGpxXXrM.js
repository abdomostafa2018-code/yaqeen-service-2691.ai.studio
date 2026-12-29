import { Et as toArabicIndic, J as require_jsx_runtime, Kt as VolumeX, Nn as Check, Un as require_react, Wn as __toESM, Zt as Trash2, _t as unlockAudioEngine, an as RotateCcw, gt as playTasbihClick, ln as Plus, qt as Volume2, tn as Smartphone } from "./index-DE9t2BKo.js";
// src/components/ElectronicTasbihPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DHIKR_PRESETS = [
	{
		id: "subhan",
		label: "سبحان الله",
		virtue: "تُكتب له ألف حسنة أو يُحطّ عنه ألف خطيئة (بالمئة)",
		defaultTarget: 33
	},
	{
		id: "hamd",
		label: "الحمد لله",
		virtue: "تملأ الميزان وتجلب البركة والزيادة",
		defaultTarget: 33
	},
	{
		id: "akbar",
		label: "الله أكبر",
		virtue: "من الباقيات الصالحات وأحبّ الكلام إلى الله",
		defaultTarget: 34
	},
	{
		id: "istighfar",
		label: "أستغفر الله العظيم",
		virtue: "سبب للفرج وسعة الرزق ومحو الذنوب",
		defaultTarget: 100
	},
	{
		id: "tahlil",
		label: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",
		virtue: "عدل عشر رقاب في اليوم ومئة حسنة",
		defaultTarget: 100
	},
	{
		id: "salawat",
		label: "اللهم صلّ وسلّم على نبينا محمد ﷺ",
		virtue: "من صلّى عليّ صلاةً صلّى الله عليه بها عشراً",
		defaultTarget: 100
	},
	{
		id: "hawqala",
		label: "لا حول ولا قوة إلا بالله",
		virtue: "كنز من كنوز الجنة",
		defaultTarget: 33
	},
	{
		id: "baqiyat",
		label: "سبحان الله وبحمده، سبحان الله العظيم",
		virtue: "كلمتان خفيفتان على اللسان ثقيلتان في الميزان",
		defaultTarget: 100
	}
];
var LS_KEY = "yaqeen_electronic_tasbih_v1";
var CUSTOM_LS_KEY = "yaqeen_custom_tasbih_presets_v1";
function todayStr() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function loadStore() {
	const today = todayStr();
	try {
		const raw = localStorage.getItem(LS_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			return {
				lifetimeTotal: Number(parsed.lifetimeTotal) || 0,
				todayDate: today,
				todayTotal: parsed.todayDate === today ? Number(parsed.todayTotal) || 0 : 0
			};
		}
	} catch {}
	return {
		lifetimeTotal: 0,
		todayDate: today,
		todayTotal: 0
	};
}
function loadCustomPresets() {
	try {
		const raw = localStorage.getItem(CUSTOM_LS_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed)) return parsed;
		}
	} catch {}
	return [];
}
function ElectronicTasbihPanel() {
	const [customPresets, setCustomPresets] = import_react.useState(() => loadCustomPresets());
	const [customInput, setCustomInput] = import_react.useState("");
	const [selectedId, setSelectedId] = import_react.useState(DHIKR_PRESETS[0].id);
	const [count, setCount] = import_react.useState(0);
	const [target, setTarget] = import_react.useState(33);
	const [soundOn, setSoundOn] = import_react.useState(true);
	const [vibrateOn, setVibrateOn] = import_react.useState(true);
	const [tapPulse, setTapPulse] = import_react.useState(false);
	const [justCompleted, setJustCompleted] = import_react.useState(false);
	const [store, setStore] = import_react.useState(() => loadStore());
	const allPresets = [...DHIKR_PRESETS, ...customPresets];
	const activeDhikr = allPresets.find((d) => d.id === selectedId) ?? DHIKR_PRESETS[0];
	import_react.useEffect(() => {
		try {
			localStorage.setItem(LS_KEY, JSON.stringify(store));
		} catch {}
	}, [store]);
	import_react.useEffect(() => {
		try {
			localStorage.setItem(CUSTOM_LS_KEY, JSON.stringify(customPresets));
		} catch {}
	}, [customPresets]);
	const handleTap = import_react.useCallback(() => {
		unlockAudioEngine();
		setTapPulse(true);
		window.setTimeout(() => setTapPulse(false), 120);
		setCount((prevCount) => {
			const next = prevCount + 1;
			const reachedTarget = target > 0 && next === target;
			if (soundOn) playTasbihClick(reachedTarget);
			if (vibrateOn && typeof navigator !== "undefined" && typeof navigator.vibrate === "function") try {
				navigator.vibrate(reachedTarget ? [
					45,
					50,
					75
				] : 25);
			} catch {}
			if (reachedTarget) {
				setJustCompleted(true);
				window.setTimeout(() => setJustCompleted(false), 1800);
			}
			return next;
		});
		const today = todayStr();
		setStore((prev) => ({
			lifetimeTotal: prev.lifetimeTotal + 1,
			todayDate: today,
			todayTotal: (prev.todayDate === today ? prev.todayTotal : 0) + 1
		}));
	}, [
		soundOn,
		target,
		vibrateOn
	]);
	import_react.useEffect(() => {
		const onKeyDown = (e) => {
			if (e.code !== "Space") return;
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
			e.preventDefault();
			handleTap();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [handleTap]);
	const handleAddCustom = () => {
		const text = customInput.trim();
		if (!text) return;
		const newPreset = {
			id: `custom-${Date.now()}`,
			label: text,
			virtue: "ذكر خاص مضاف بواسطتك ويُحفظ على جهازك",
			defaultTarget: 33,
			isCustom: true
		};
		setCustomPresets((prev) => [...prev, newPreset]);
		setSelectedId(newPreset.id);
		setCount(0);
		setTarget(33);
		setCustomInput("");
	};
	const handleDeleteCustom = (id) => {
		setCustomPresets((prev) => prev.filter((p) => p.id !== id));
		if (selectedId === id) {
			setSelectedId(DHIKR_PRESETS[0].id);
			setCount(0);
			setTarget(DHIKR_PRESETS[0].defaultTarget);
		}
	};
	const progress = target > 0 ? Math.min(1, count / target) : 0;
	const radius = 104;
	const circumference = 2 * Math.PI * radius;
	const strokeDashoffset = circumference * (1 - progress);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: "المسبحة الإلكترونية"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "اضغط على الحلقة أو اضغط مفتاح المسافة للتسبيح بهدوء مع حفظ إجمالي أذكارك تلقائياً."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3 text-xs shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 px-4 py-2 text-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[#6B6E68] dark:text-[#9CA5A0]",
							children: "اليوم"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-lg font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
							children: toArabicIndic(store.todayTotal)
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/40 px-4 py-2 text-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[#9A7B3E] dark:text-[#E2C27A]",
							children: "الإجمالي الكلي"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] tabular-nums",
							children: toArabicIndic(store.lifetimeTotal)
						})]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex flex-wrap gap-2",
				children: allPresets.map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "inline-flex items-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							setSelectedId(d.id);
							setCount(0);
							setTarget(d.defaultTarget);
							setJustCompleted(false);
						},
						className: `px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${d.isCustom ? "rounded-r-xl" : "rounded-xl"} ${selectedId === d.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/10 dark:border-white/10 text-[#4F534E] dark:text-[#C5CBC6] hover:border-[#14533C]/45"}`,
						children: d.label.length > 26 ? `${d.label.slice(0, 24)}...` : d.label
					}), d.isCustom && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => handleDeleteCustom(d.id),
						"aria-label": "حذف الذكر الخاص",
						className: "px-2 py-2 rounded-l-xl border border-r-0 border-[#181A18]/10 dark:border-white/10 bg-white dark:bg-[#121A17] text-[#8F938D] hover:text-red-600",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
					})]
				}, d.id))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: (e) => {
					e.preventDefault();
					handleAddCustom();
				},
				className: "flex items-center gap-2 max-w-xl",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
					type: "text",
					value: customInput,
					onChange: (e) => setCustomInput(e.target.value),
					placeholder: "أضف ذكراً أو دعاءً خاصاً بك...",
					className: "flex-1 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm text-[#181A18] dark:text-[#F2EFE9] focus:outline-none focus:border-[#14533C]"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "submit",
					disabled: !customInput.trim(),
					className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f] disabled:opacity-45 shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إضافة" })]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-10 flex flex-col items-center text-center space-y-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1.5 max-w-2xl",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-editorial text-2xl sm:text-3xl leading-relaxed text-[#14533C] dark:text-[#84D4B5]",
							children: activeDhikr.label
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs sm:text-sm text-[#6B6E68] dark:text-[#9CA5A0]",
							children: activeDhikr.virtue
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: handleTap,
						className: `relative w-60 h-60 rounded-full flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-[#14533C]/25 transition-transform select-none cursor-pointer bg-[#F8F6F1] dark:bg-[#0D1412] shadow-inner ${tapPulse ? "scale-[0.95] ring-4 ring-[#14533C]/30" : "active:scale-[0.96]"}`,
						"aria-label": "اضغط للتسبيح",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
							className: "absolute inset-0 w-full h-full -rotate-90",
							viewBox: "0 0 240 240",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
								cx: "120",
								cy: "120",
								r: radius,
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "10",
								className: "text-[#E6E2D8] dark:text-white/10"
							}), target > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
								cx: "120",
								cy: "120",
								r: radius,
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "10",
								strokeLinecap: "round",
								strokeDasharray: circumference,
								strokeDashoffset,
								className: "text-[#14533C] dark:text-[#66C7A3] transition-all duration-150"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative flex flex-col items-center",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-5xl font-bold text-[#181A18] dark:text-[#F2EFE9] tabular-nums",
									children: toArabicIndic(count)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-1 text-xs font-medium text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
									children: target > 0 ? `من ${toArabicIndic(target)}` : "تسبيح مفتوح"
								}),
								justCompleted && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#14533C] dark:text-[#66C7A3]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تقبّل الله" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-center gap-2",
						children: [
							[
								33,
								99,
								100,
								0
							].map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => {
									setTarget(t);
									setCount(0);
								},
								className: `px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${target === t ? "bg-[#9A7B3E] text-white border-[#9A7B3E]" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
								children: t === 0 ? "مفتوح" : `هدف ${toArabicIndic(t)}`
							}, t)),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setSoundOn((v) => !v),
								className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${soundOn ? "bg-[#14533C]/12 text-[#14533C] dark:text-[#66C7A3] border-[#14533C]/35" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3]"}`,
								children: [soundOn ? /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: soundOn ? "صوت النقر مفعّل" : "بصمت" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setVibrateOn((v) => !v),
								className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${vibrateOn ? "bg-[#14533C]/12 text-[#14533C] dark:text-[#66C7A3] border-[#14533C]/35" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3]"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: vibrateOn ? "اهتزاز مفعّل" : "بدون اهتزاز" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setCount(0);
									setJustCompleted(false);
								},
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصفير الدورة" })]
							})
						]
					})
				]
			})
		]
	});
}
export { ElectronicTasbihPanel };
