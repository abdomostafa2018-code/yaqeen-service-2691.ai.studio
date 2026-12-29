import { Et as toArabicIndic, Fn as CalendarCheck2, J as require_jsx_runtime, Ln as BookOpen, On as Circle, Un as require_react, Wn as __toESM, jn as ChevronLeft, kn as CircleCheck } from "./index-DE9t2BKo.js";
import { t as Layers } from "./layers-DkETRnX4.js";
// src/components/LearnQuranView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var LEARNING_PLANS = [
	{
		id: "amma-plan",
		title: "حفظ جزء عمّ كاملاً في ٣٠ يوماً",
		duration: "٣٠ يوماً",
		dailyGoal: "نصف صفحة أو سورة قصيرة يومياً",
		description: "خطة لطيفة ومناسبة للمبتدئين والأبناء لبناء عادة الحفظ والمراجعة اليومية بعد الفجر.",
		totalSteps: 30
	},
	{
		id: "fatihah-reflection",
		title: "تدبر وفهم السبع المثاني وقصار السور",
		duration: "١٤ يوماً",
		dailyGoal: "سورة واحدة مع قراءة معانيها",
		description: "تساعدك على زيادة الخشوع في الصلوات اليومية بفهم معاني السور التي تقرؤها دائماً.",
		totalSteps: 14
	},
	{
		id: "baqarah-plan",
		title: "تلاوة وحفظ سورة البقرة بالتدرّج",
		duration: "٤٨ يوماً",
		dailyGoal: "صفحة واحدة يومياً (٥ أيام أسبوعياً + يومان مراجعة)",
		description: "منهج متوازن يجمع بين الثبات اليومي ومراجعة الصفحات السابقة حتى تترسّخ في القلب.",
		totalSteps: 48
	},
	{
		id: "kahf-friday",
		title: "ورد سورة الكهف والملك والسجدة",
		duration: "١٠ أسابيع",
		dailyGoal: "مقطع واحد أسبوعياً مع الاستماع والتكرار",
		description: "تركيز على السور ذات الفضائل اليومية والأسبوعية في حياة المسلم.",
		totalSteps: 10
	}
];
var QURAN_TOPICS = [
	{
		id: "tawhid",
		title: "التوحيد ومعرفة الله وأسمائه",
		summary: "الآيات والسور التي ترسخ اليقين بعظمة الله ورحمته وربوبيته.",
		surahs: [
			{
				num: 1,
				name: "الفاتحة",
				note: "أمّ الكتاب ومحور العبادة والاستعانة"
			},
			{
				num: 112,
				name: "الإخلاص",
				note: "تعدل ثلث القرآن في بيان صفة الرحمن"
			},
			{
				num: 59,
				name: "الحشر",
				note: "خواتيمها جامعة لأسماء الله الحسنى"
			}
		]
	},
	{
		id: "patience",
		title: "الصبر والسكينة وتفريج الكرب",
		summary: "سور تواسي القلوب المتعبة وتبشّر باليسر بعد العسر.",
		surahs: [
			{
				num: 93,
				name: "الضحى",
				note: "تثبيت القلب وتذكيره بنعم الله"
			},
			{
				num: 94,
				name: "الشرح",
				note: "مع كل عسر يسران"
			},
			{
				num: 12,
				name: "يوسف",
				note: "أعظم قصة في الصبر والعفو وحسن العاقبة"
			}
		]
	},
	{
		id: "ethics",
		title: "الأخلاق وبناء الأسرة وبر الوالدين",
		summary: "منهج عملي لتقويم اللسان والوفاء وبر الوالدين وحسن الجوار.",
		surahs: [
			{
				num: 31,
				name: "لقمان",
				note: "وصايا أبوية جامعة في التربية والأخلاق"
			},
			{
				num: 49,
				name: "الحجرات",
				note: "دستور الآداب الاجتماعية وحفظ اللسان"
			},
			{
				num: 17,
				name: "الإسراء",
				note: "آيات البر والعدل والرحمة بالوالدين"
			}
		]
	},
	{
		id: "hereafter",
		title: "الدار الآخرة والحساب والجنة",
		summary: "مواضيع تُحيي القلب وتذكّر بقيمة العمل الصالح في هذه الحياة.",
		surahs: [
			{
				num: 67,
				name: "الملك",
				note: "سورة منجية تُقرأ كل ليلة قبل النوم"
			},
			{
				num: 56,
				name: "الواقعة",
				note: "مشاهد يوم القيامة وأصناف الناس"
			},
			{
				num: 55,
				name: "الرحمن",
				note: "تعداد النعم ووصف الجنتين"
			}
		]
	}
];
var PLAN_LS_KEY = "yaqeen_learn_plans_progress_v1";
function LearnQuranView({ onOpenSurah }) {
	const [tab, setTab] = import_react.useState("plans");
	const [progress, setProgress] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem(PLAN_LS_KEY) || "{}");
		} catch {
			return {};
		}
	});
	import_react.useEffect(() => {
		try {
			localStorage.setItem(PLAN_LS_KEY, JSON.stringify(progress));
		} catch {}
	}, [progress]);
	const bumpStep = (plan, delta) => {
		setProgress((prev) => ({
			...prev,
			[plan.id]: Math.max(0, Math.min(plan.totalSteps, (prev[plan.id] ?? 0) + delta))
		}));
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#181A18]/10 dark:border-white/10",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#D4B46E] text-[#111A16] mb-2",
					children: "NEW جديد"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تعلم القرآن الكريم" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "خطط تعلم وحفظ منظّمة ومواضيع القرآن الكريم مرتّبة للتدبر والعمل."
				})
			] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "inline-flex p-1 rounded-xl bg-[#EDE9E0] dark:bg-white/10 self-start sm:self-auto",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("plans"),
					className: `inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${tab === "plans" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarCheck2, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "خطط تعلم القرآن" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("topics"),
					className: `inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${tab === "topics" ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Layers, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مواضيع القرآن" })]
				})]
			})]
		}), tab === "plans" ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 md:grid-cols-2 gap-4",
			children: LEARNING_PLANS.map((plan) => {
				const done = progress[plan.id] ?? 0;
				const pct = Math.round(done / plan.totalSteps * 100);
				const completed = done >= plan.totalSteps;
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 flex flex-col justify-between space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
									children: plan.duration
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-[#14533C] dark:text-[#66C7A3] font-semibold tabular-nums",
									children: [
										toArabicIndic(done),
										" / ",
										toArabicIndic(plan.totalSteps),
										" (",
										toArabicIndic(pct),
										"٪)"
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: plan.title
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3]",
								children: ["الورد اليومي: ", plan.dailyGoal]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
								children: plan.description
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-2 rounded-full bg-[#ECE8E0] dark:bg-white/10 overflow-hidden",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-full rounded-full bg-[#14533C] dark:bg-[#5DC69F] transition-all",
								style: { width: `${pct}%` }
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: completed,
								onClick: () => bumpStep(plan, 1),
								className: "flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f] disabled:opacity-50",
								children: [completed ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Circle, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: completed ? "اكتملت الخطة بحمد الله" : "أتممت ورد اليوم (+١)" })]
							}), done > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => bumpStep(plan, -1),
								className: "px-3 py-2 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-medium",
								children: "تراجع"
							})]
						})]
					})]
				}, plan.id);
			})
		}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 md:grid-cols-2 gap-4",
			children: QURAN_TOPICS.map((topic) => /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: topic.title
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: topic.summary
				})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "space-y-2",
					children: topic.surahs.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => onOpenSurah(s.num),
						className: "w-full text-right rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 hover:border-[#14533C]/45 px-4 py-3 flex items-center justify-between gap-3 transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-sm font-semibold text-[#14533C] dark:text-[#84D4B5]",
							children: ["سورة ", s.name]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#5E625D] dark:text-[#A5AEA8]",
							children: s.note
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-[#8E928C] shrink-0" })]
					}, s.num))
				})]
			}, topic.id))
		})]
	});
}
export { LearnQuranView };
