import { Et as toArabicIndic, F as RELIGIOUS_STORIES, I as STORY_CATEGORIES, J as require_jsx_runtime, Ln as BookOpen, Nn as Check, On as Circle, Tn as Download, U as saveCardAsImage, Un as require_react, Wn as __toESM, an as RotateCcw, bn as Heart, fn as Palette, hn as Minus, in as Search, jn as ChevronLeft, kn as CircleCheck, ln as Plus, zn as Award } from "./index-DE9t2BKo.js";
import { t as ChevronRight } from "./chevron-right-Vq7XZaCW.js";
import { t as Share2 } from "./share-2-C_Zw-ACc.js";
import { t as CircleX } from "./circle-x-JWJc4-Kg.js";
import { t as ArrowLeft } from "./arrow-left-cQ__J8UQ.js";
// src/data/quizData.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var QUIZ_TOPICS = [
	"الكل",
	"القرآن والسور",
	"السيرة النبوية",
	"الفقه والصلاة",
	"الصحابة والأئمة"
];
var QUIZ_QUESTIONS = [
	{
		id: "q1",
		topic: "القرآن والسور",
		question: "ما السورة الوحيدة في القرآن الكريم التي لا تبدأ بالبسملة؟",
		options: [
			"سورة الأنفال",
			"سورة التوبة",
			"سورة النمل",
			"سورة يوسف"
		],
		correctIndex: 1,
		explanation: "سورة التوبة هي السورة الوحيدة التي لم تُستفتح بالبسملة، بينما وردت البسملة مرتين في سورة النمل."
	},
	{
		id: "q2",
		topic: "القرآن والسور",
		question: "أي سورة تُعرف بـ «عروس القرآن» أو «قلب القرآن»؟",
		options: [
			"سورة الملك",
			"سورة الرحمن",
			"سورة يس",
			"سورة الواقعة"
		],
		correctIndex: 2,
		explanation: "اشتُهرت سورة يس بوصف قلب القرآن، وسورة الرحمن بوصف عروس القرآن عند أهل العلم."
	},
	{
		id: "q3",
		topic: "القرآن والسور",
		question: "كم عدد سور القرآن الكريم؟",
		options: [
			"١١٠ سورة",
			"١١٢ سورة",
			"١١٤ سورة",
			"١٢٠ سورة"
		],
		correctIndex: 2,
		explanation: "يضم المصحف الشريف ١١٤ سورة موزعة على ٣٠ جزءاً و٦٠ حزباً و٦٠٤ صفحات في طبعة المدينة."
	},
	{
		id: "q4",
		topic: "القرآن والسور",
		question: "ما أطول سورة في القرآن الكريم؟",
		options: [
			"سورة آل عمران",
			"سورة النساء",
			"سورة البقرة",
			"سورة الأعراف"
		],
		correctIndex: 2,
		explanation: "سورة البقرة هي أطول سورة في القرآن الكريم وعدد آياتها ٢٨٦ آية، وفيها أطول آية (آية الدَّين)."
	},
	{
		id: "q5",
		topic: "القرآن والسور",
		question: "في أي سورة وردت البسملة مرتين؟",
		options: [
			"سورة النمل",
			"سورة الكهف",
			"سورة مريم",
			"سورة طه"
		],
		correctIndex: 0,
		explanation: "وردت البسملة في مطلع سورة النمل وفي آية ٣٠ منها داخل رسالة نبي الله سليمان عليه السلام."
	},
	{
		id: "q6",
		topic: "السيرة النبوية",
		question: "في أي عام هجري وقعت غزوة بدر الكبرى؟",
		options: [
			"السنة الأولى للهجرة",
			"السنة الثانية للهجرة",
			"السنة الثالثة للهجرة",
			"السنة الخامسة للهجرة"
		],
		correctIndex: 1,
		explanation: "وقعت غزوة بدر الكبرى في ١٧ رمضان من السنة الثانية للهجرة، وسُمّيت يوم الفرقان."
	},
	{
		id: "q7",
		topic: "السيرة النبوية",
		question: "ما اسم الغار الذي كان يتعبد فيه النبي ﷺ ونزل عليه الوحي أول مرة؟",
		options: [
			"غار ثور",
			"غار حراء",
			"جبل أحد",
			"جبل النور فقط"
		],
		correctIndex: 1,
		explanation: "نزل الوحي أول مرة على النبي ﷺ في غار حراء بجبل النور بمكة المكرمة."
	},
	{
		id: "q8",
		topic: "السيرة النبوية",
		question: "من الذي رافق النبي ﷺ في رحلة الهجرة من مكة إلى المدينة؟",
		options: [
			"عمر بن الخطاب",
			"عثمان بن عفان",
			"أبو بكر الصديق",
			"علي بن أبي طالب"
		],
		correctIndex: 2,
		explanation: "رافقه أبو بكر الصديق رضي الله عنه، وهو المذكور في قوله تعالى: «ثاني اثنين إذ هما في الغار»."
	},
	{
		id: "q9",
		topic: "السيرة النبوية",
		question: "كم سنة استمرت الدعوة في مكة قبل الهجرة؟",
		options: [
			"١٠ سنوات",
			"١٣ سنة",
			"١٥ سنة",
			"٢٠ سنة"
		],
		correctIndex: 1,
		explanation: "أقام النبي ﷺ بمكة ١٣ سنة يدعو إلى التوحيد، ثم هاجر إلى المدينة وأقام بها ١٠ سنوات."
	},
	{
		id: "q10",
		topic: "السيرة النبوية",
		question: "في أي عام هجري فُتحت مكة المكرمة؟",
		options: [
			"السنة السادسة",
			"السنة السابعة",
			"السنة الثامنة",
			"السنة العاشرة"
		],
		correctIndex: 2,
		explanation: "فُتحت مكة المكرمة في شهر رمضان من السنة الثامنة للهجرة."
	},
	{
		id: "q11",
		topic: "الفقه والصلاة",
		question: "كم عدد ركعات السنن الرواتب المؤكدة في اليوم والليلة؟",
		options: [
			"٨ ركعات",
			"١٠ ركعات",
			"١٢ ركعة",
			"١٦ ركعة"
		],
		correctIndex: 2,
		explanation: "ثبت في الصحيح أن من حافظ على ١٢ ركعة سنةً في اليوم والليلة بنى الله له بيتاً في الجنة."
	},
	{
		id: "q12",
		topic: "الفقه والصلاة",
		question: "أي من الأوقات التالية من أوقات النهي عن صلاة النافلة المطلقة؟",
		options: [
			"بين الظهر والعصر",
			"بعد صلاة العشاء",
			"بعد صلاة العصر حتى الغروب",
			"في الثلث الأخير من الليل"
		],
		correctIndex: 2,
		explanation: "يُنهى عن التطوع المطلق بعد صلاة العصر حتى غروب الشمس، وبعد الفجر حتى ترتفع الشمس قيد رمح، وعند الاستواء."
	},
	{
		id: "q13",
		topic: "الفقه والصلاة",
		question: "ما مقدار نصاب زكاة الذهب عند جمهور الفقهاء؟",
		options: [
			"٥٠ جرام ذهب عيار ٢٤",
			"٧٥ جرام ذهب عيار ٢٤",
			"٨٥ جرام ذهب عيار ٢٤",
			"١٠٠ جرام ذهب عيار ٢٤"
		],
		correctIndex: 2,
		explanation: "نصاب الذهب ٢٠ مثقالاً ويعادل ٨٥ جراماً من الذهب الخالص (عيار ٢٤)، ونسبته ربع العشر (٢٫٥٪)."
	},
	{
		id: "q14",
		topic: "الفقه والصلاة",
		question: "ما حكم قراءة الفاتحة في كل ركعة من ركعات الصلاة عند الجمهور؟",
		options: [
			"سنة مستحبة",
			"ركن من أركان الصلاة",
			"هيئة من هيئات الصلاة",
			"واجبة في الأولى فقط"
		],
		correctIndex: 1,
		explanation: "قراءة سورة الفاتحة ركن أساسي في الصلاة لقول النبي ﷺ: «لا صلاة لمن لم يقرأ بفاتحة الكتاب»."
	},
	{
		id: "q15",
		topic: "الفقه والصلاة",
		question: "متى يبدأ وقت صلاة الضحى؟",
		options: [
			"مباشرة بعد الفجر",
			"بعد الشروق بـ ١٥ إلى ٢٠ دقيقة تقريباً",
			"بعد صلاة الظهر",
			"قبل أذان الفجر"
		],
		correctIndex: 1,
		explanation: "يبدأ وقت الضحى بارتفاع الشمس قدر رمح (نحو ١٥–٢٠ دقيقة بعد الشروق) ويمتد إلى قبيل الزوال."
	},
	{
		id: "q16",
		topic: "الصحابة والأئمة",
		question: "من هو الصحابي الذي لُقّب بـ «ذي النورين»؟",
		options: [
			"علي بن أبي طالب",
			"عثمان بن عفان",
			"طلحة بن عبيد الله",
			"سعد بن أبي وقاص"
		],
		correctIndex: 1,
		explanation: "لُقّب عثمان بن عفان رضي الله عنه بذي النورين لزواجه من ابنتي النبي ﷺ: رقية ثم أم كلثوم."
	},
	{
		id: "q17",
		topic: "الصحابة والأئمة",
		question: "أي الأئمة الأربعة يُلقّب بـ «إمام دار الهجرة»؟",
		options: [
			"الإمام أبو حنيفة",
			"الإمام مالك بن أنس",
			"الإمام الشافعي",
			"الإمام أحمد بن حنبل"
		],
		correctIndex: 1,
		explanation: "الإمام مالك بن أنس رحمه الله هو إمام دار الهجرة (المدينة المنورة) وصاحب كتاب الموطأ."
	},
	{
		id: "q18",
		topic: "الصحابة والأئمة",
		question: "من أول من أسس علم أصول الفقه بتأليف كتاب «الرسالة»؟",
		options: [
			"الإمام أبو حنيفة",
			"الإمام مالك",
			"الإمام الشافعي",
			"الإمام أحمد"
		],
		correctIndex: 2,
		explanation: "الإمام محمد بن إدريس الشافعي هو واضع علم أصول الفقه في كتابه الشهير «الرسالة»."
	},
	{
		id: "q19",
		topic: "الصحابة والأئمة",
		question: "من هو أول مؤذن في الإسلام؟",
		options: [
			"بلال بن رباح",
			"عبد الله بن أم مكتوم",
			"أبو محذورة",
			"سعد القرظ"
		],
		correctIndex: 0,
		explanation: "بلال بن رباح رضي الله عنه هو أول من رفع الأذان في الإسلام وصوته يذكّر بجمال التوحيد."
	},
	{
		id: "q20",
		topic: "الصحابة والأئمة",
		question: "من الصحابي الملقّب بـ «أمين هذه الأمة»؟",
		options: [
			"أبو عبيدة بن الجراح",
			"الزبير بن العوام",
			"عبد الرحمن بن عوف",
			"سعيد بن زيد"
		],
		correctIndex: 0,
		explanation: "قال عنه النبي ﷺ: «إن لكل أمة أميناً، وإن أميننا أيتها الأمة أبو عبيدة بن الجراح»."
	}
];
// src/components/IslamicQuizPanel.tsx
var import_jsx_runtime = require_jsx_runtime();
var LS_KEY = "yaqeen_quiz_stats_v1";
function loadStats() {
	try {
		const raw = localStorage.getItem(LS_KEY);
		if (!raw) return {
			bestScorePct: 0,
			totalAnswered: 0,
			totalCorrect: 0,
			currentStreak: 0
		};
		const p = JSON.parse(raw);
		return {
			bestScorePct: Number(p.bestScorePct) || 0,
			totalAnswered: Number(p.totalAnswered) || 0,
			totalCorrect: Number(p.totalCorrect) || 0,
			currentStreak: Number(p.currentStreak) || 0
		};
	} catch {
		return {
			bestScorePct: 0,
			totalAnswered: 0,
			totalCorrect: 0,
			currentStreak: 0
		};
	}
}
function shuffle(arr) {
	const out = [...arr];
	for (let i = out.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		[out[i], out[j]] = [out[j], out[i]];
	}
	return out;
}
function IslamicQuizPanel() {
	const [topic, setTopic] = import_react.useState("الكل");
	const [deck, setDeck] = import_react.useState(() => shuffle(QUIZ_QUESTIONS).slice(0, 8));
	const [index, setIndex] = import_react.useState(0);
	const [picked, setPicked] = import_react.useState(null);
	const [sessionCorrect, setSessionCorrect] = import_react.useState(0);
	const [finished, setFinished] = import_react.useState(false);
	const [stats, setStats] = import_react.useState(() => loadStats());
	const saveStats = (next) => {
		setStats(next);
		try {
			localStorage.setItem(LS_KEY, JSON.stringify(next));
		} catch {}
	};
	const startRound = (nextTopic = topic) => {
		const pool = nextTopic === "الكل" ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.topic === nextTopic);
		setTopic(nextTopic);
		setDeck(shuffle(pool).slice(0, Math.min(pool.length, nextTopic === "الكل" ? 8 : 5)));
		setIndex(0);
		setPicked(null);
		setSessionCorrect(0);
		setFinished(false);
	};
	const current = deck[index];
	const handleAnswer = (optIdx) => {
		if (picked !== null || !current) return;
		setPicked(optIdx);
		const isCorrect = optIdx === current.correctIndex;
		if (isCorrect) setSessionCorrect((c) => c + 1);
		const nextStats = {
			bestScorePct: stats.bestScorePct,
			totalAnswered: stats.totalAnswered + 1,
			totalCorrect: stats.totalCorrect + (isCorrect ? 1 : 0),
			currentStreak: isCorrect ? stats.currentStreak + 1 : 0
		};
		saveStats(nextStats);
	};
	const handleNext = () => {
		if (index + 1 >= deck.length) {
			const pct = Math.round(sessionCorrect / Math.max(1, deck.length) * 100);
			saveStats({
				...stats,
				bestScorePct: Math.max(stats.bestScorePct, pct)
			});
			setFinished(true);
			return;
		}
		setIndex((i) => i + 1);
		setPicked(null);
	};
	const sessionPct = import_react.useMemo(() => Math.round(sessionCorrect / Math.max(1, deck.length) * 100), [sessionCorrect, deck.length]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex flex-wrap gap-1.5",
				children: QUIZ_TOPICS.map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => startRound(t),
					className: `text-xs sm:text-sm font-medium px-3.5 py-2 rounded-lg border transition-colors ${topic === t ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/12 dark:border-white/12 text-[#4F534E] dark:text-[#B9BFBA]"}`,
					children: t
				}, t))
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center gap-3 text-xs tabular-nums",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "px-3 py-1.5 rounded-lg bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/40 text-[#8C6C2F] dark:text-[#E2C27A]",
					children: [
						"أفضل نتيجة: ",
						toArabicIndic(stats.bestScorePct),
						"٪"
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "px-3 py-1.5 rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 text-[#4F534E] dark:text-[#B9BFBA]",
					children: ["الإجابات الصحيحة المتتالية: ", toArabicIndic(stats.currentStreak)]
				})]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 max-w-3xl mx-auto",
			children: finished ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center space-y-5 py-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-16 h-16 rounded-2xl bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center mx-auto",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-8 h-8" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-editorial text-2xl sm:text-3xl font-bold text-[#181A18] dark:text-[#F2EFE9]",
						children: sessionPct >= 80 ? "ما شاء الله! معرفة راسخة ومتميزة" : sessionPct >= 50 ? "أحسنت! خطوة جميلة نحو المزيد من التعلّم" : "بارك الله فيك — كل محاولة تزيدك علماً ونوراً"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-2 text-sm text-[#5E625D] dark:text-[#A5AEA8] tabular-nums",
						children: [
							"أجبت بشكل صحيح على ",
							toArabicIndic(sessionCorrect),
							" من ",
							toArabicIndic(deck.length),
							" أسئلة (",
							toArabicIndic(sessionPct),
							"٪)"
						]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-center gap-3 pt-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => startRound(topic),
							className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14533C] text-white text-sm font-medium hover:bg-[#0f422f]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "جولة جديدة" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => startRound("الكل"),
							className: "px-5 py-2.5 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-sm font-medium hover:bg-[#F4F1EA] dark:hover:bg-white/5",
							children: "أسئلة شاملة متنوعة"
						})]
					})
				]
			}) : current ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
							children: current.topic
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "tabular-nums",
							children: [
								"سؤال ",
								toArabicIndic(index + 1),
								" من ",
								toArabicIndic(deck.length)
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-1.5 w-full rounded-full bg-[#ECE8E0] dark:bg-white/10 overflow-hidden",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-full rounded-full bg-[#14533C] dark:bg-[#5DC69F] transition-all duration-300",
							style: { width: `${Math.round((index + (picked !== null ? 1 : 0)) / deck.length * 100)}%` }
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-lg sm:text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9] leading-relaxed",
						children: current.question
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "space-y-2.5",
						children: current.options.map((opt, optIdx) => {
							const isSelected = picked === optIdx;
							const isCorrect = optIdx === current.correctIndex;
							let cls = "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/45";
							if (picked !== null) {
								if (isCorrect) cls = "bg-[#14533C]/12 border-[#14533C] text-[#14533C] dark:text-[#84D4B5]";
								else if (isSelected && !isCorrect) cls = "bg-rose-500/12 border-rose-500 text-rose-800 dark:text-rose-200";
								else cls = "bg-[#F8F6F1]/50 dark:bg-[#0D1412]/50 border-[#181A18]/8 dark:border-white/8 opacity-65";
							}
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: picked !== null,
								onClick: () => handleAnswer(optIdx),
								className: `w-full text-right px-4 py-3.5 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 transition-colors ${cls}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: opt }),
									picked !== null && isCorrect && /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-4 h-4 text-[#14533C] dark:text-[#66C7A3] shrink-0" }),
									picked !== null && isSelected && !isCorrect && /* @__PURE__ */ import_jsx_runtime.jsx(CircleX, { className: "w-4 h-4 text-rose-600 shrink-0" })
								]
							}, opt);
						})
					}),
					picked !== null && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-4 space-y-3 animate-fade-in",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs sm:text-sm text-[#4F4736] dark:text-[#DED4BE] leading-relaxed",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "الفائدة العلمية:" }),
								" ",
								current.explanation
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handleNext,
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: index + 1 >= deck.length ? "عرض النتيجة النهائية" : "السؤال التالي" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, { className: "w-3.5 h-3.5" })]
							})
						})]
					})
				]
			}) : null
		})]
	});
}
// src/components/StoriesView.tsx
function StoriesView({ onOpenCardMaker }) {
	const [sectionTab, setSectionTab] = import_react.useState("stories");
	const [category, setCategory] = import_react.useState("الكل");
	const [search, setSearch] = import_react.useState("");
	const [selectedId, setSelectedId] = import_react.useState(() => {
		try {
			const saved = localStorage.getItem("yaqeen_last_story_id");
			return saved && RELIGIOUS_STORIES.some((s) => s.id === saved) ? saved : RELIGIOUS_STORIES[0].id;
		} catch {
			return RELIGIOUS_STORIES[0].id;
		}
	});
	const [fontSize, setFontSize] = import_react.useState(() => {
		try {
			const saved = Number(localStorage.getItem("yaqeen_story_font_size"));
			return Number.isFinite(saved) && saved >= 14 && saved <= 28 ? saved : 17;
		} catch {
			return 17;
		}
	});
	const [copiedId, setCopiedId] = import_react.useState(null);
	const articleRef = import_react.useRef(null);
	import_react.useEffect(() => {
		try {
			localStorage.setItem("yaqeen_last_story_id", selectedId);
		} catch {}
	}, [selectedId]);
	import_react.useEffect(() => {
		try {
			localStorage.setItem("yaqeen_story_font_size", String(fontSize));
		} catch {}
	}, [fontSize]);
	const [readIds, setReadIds] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem("yaqeen_read_stories") || "[]");
		} catch {
			return [];
		}
	});
	const [favIds, setFavIds] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem("yaqeen_fav_stories") || "[]");
		} catch {
			return [];
		}
	});
	import_react.useEffect(() => {
		try {
			localStorage.setItem("yaqeen_read_stories", JSON.stringify(readIds));
		} catch {}
	}, [readIds]);
	import_react.useEffect(() => {
		try {
			localStorage.setItem("yaqeen_fav_stories", JSON.stringify(favIds));
		} catch {}
	}, [favIds]);
	const filtered = RELIGIOUS_STORIES.filter((s) => {
		if (category === "المفضلة" && !favIds.includes(s.id)) return false;
		if (category !== "الكل" && category !== "المفضلة" && s.category !== category) return false;
		if (search.trim()) {
			const q = search.trim();
			return s.title.includes(q) || s.subtitle.includes(q) || s.category.includes(q) || s.paragraphs.some((p) => p.includes(q));
		}
		return true;
	});
	const activeIdx = filtered.findIndex((s) => s.id === selectedId);
	const activeStory = (activeIdx >= 0 ? filtered[activeIdx] : filtered[0]) ?? RELIGIOUS_STORIES[0];
	const resolvedIdx = filtered.findIndex((s) => s.id === activeStory.id);
	const prevStory = resolvedIdx > 0 ? filtered[resolvedIdx - 1] : null;
	const nextStory = resolvedIdx >= 0 && resolvedIdx < filtered.length - 1 ? filtered[resolvedIdx + 1] : null;
	const isRead = readIds.includes(activeStory.id);
	const isFav = favIds.includes(activeStory.id);
	const progressPct = Math.round(readIds.length / RELIGIOUS_STORIES.length * 100);
	const selectStory = (id) => {
		setSelectedId(id);
		window.setTimeout(() => {
			articleRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 30);
	};
	const toggleRead = (id) => {
		setReadIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const toggleFav = (id) => {
		setFavIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const formatStoryForShare = (story) => {
		return `${story.title}\n${story.source}\n\n${story.paragraphs.join("\n\n")}\n\n«${story.highlightQuote}»\n\nالدروس المستفادة:\n${story.lessons.map((l) => `• ${l}`).join("\n")}\n\n— من يقين / Yaqeen`;
	};
	const handleSaveStoryImage = async () => {
		if (await saveCardAsImage({
			text: activeStory.highlightQuote,
			source: `${activeStory.title} · ${activeStory.source}`,
			title: activeStory.category,
			subtitle: activeStory.lessons[0],
			filename: `yaqeen-story-${activeStory.id}.png`
		})) {
			setCopiedId(activeStory.id);
			setTimeout(() => setCopiedId(null), 1800);
		}
	};
	const handleShareStory = async () => {
		const text = formatStoryForShare(activeStory);
		if (navigator.share) try {
			await navigator.share({
				title: activeStory.title,
				text
			});
			return;
		} catch {}
		await handleSaveStoryImage();
	};
	const allFilters = [
		"الكل",
		"المفضلة",
		...STORY_CATEGORIES.filter((c) => c !== "الكل")
	];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#181A18]/10 dark:border-white/10",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
				children: sectionTab === "quiz" ? "اختبر معرفتك الإسلامية" : "القصص الدينية الكاملة"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
				children: sectionTab === "quiz" ? "أسئلة موثقة في القرآن والسيرة والفقه والصحابة مع شرح علمي مبسط بعد كل سؤال." : `${toArabicIndic(RELIGIOUS_STORIES.length)} قصة موثقة في الأنبياء والقرآن والسيرة والصحابة والصحابيات وعِبر نبوية، تعمل كلها بدون إنترنت.`
			})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex flex-wrap items-center gap-2",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "inline-flex rounded-xl border border-[#181A18]/12 dark:border-white/12 p-1 bg-white dark:bg-[#121A17]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setSectionTab("stories"),
						className: `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${sectionTab === "stories" ? "bg-[#14533C] text-white" : "text-[#5E625D] dark:text-[#A5AEA8] hover:text-[#181A18] dark:hover:text-white"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"القصص (",
							toArabicIndic(readIds.length),
							"/",
							toArabicIndic(RELIGIOUS_STORIES.length),
							")"
						] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setSectionTab("quiz"),
						className: `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${sectionTab === "quiz" ? "bg-[#14533C] text-white" : "text-[#5E625D] dark:text-[#A5AEA8] hover:text-[#181A18] dark:hover:text-white"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اختبر معرفتك" })]
					})]
				})
			})]
		}), sectionTab === "quiz" ? /* @__PURE__ */ import_jsx_runtime.jsx(IslamicQuizPanel, {}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 px-4 py-3 space-y-1.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-medium text-[#181A18] dark:text-[#F2EFE9]",
						children: "تقدمك في قراءة القصص"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "text-[#14533C] dark:text-[#66C7A3] font-semibold tabular-nums",
						children: [
							toArabicIndic(readIds.length),
							" من ",
							toArabicIndic(RELIGIOUS_STORIES.length),
							" (",
							toArabicIndic(progressPct),
							"٪)"
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-2 rounded-full bg-[#EFECE5] dark:bg-white/10 overflow-hidden",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-full rounded-full bg-[#14533C] dark:bg-[#5DC69F] transition-all duration-300",
						style: { width: `${progressPct}%` }
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex flex-wrap gap-1.5",
					children: allFilters.map((cat) => {
						const count = cat === "الكل" ? RELIGIOUS_STORIES.length : cat === "المفضلة" ? favIds.length : RELIGIOUS_STORIES.filter((s) => s.category === cat).length;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setCategory(cat),
							className: `inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-2 rounded-lg border transition-colors whitespace-nowrap ${category === cat ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/12 dark:border-white/12 text-[#4F534E] dark:text-[#B9BFBA]"}`,
							children: [
								cat === "المفضلة" && /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "w-3.5 h-3.5" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: cat }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "opacity-70 text-[11px] tabular-nums",
									children: [
										"(",
										toArabicIndic(count),
										")"
									]
								})
							]
						}, cat);
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative w-full md:w-64",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "search",
						value: search,
						onChange: (e) => setSearch(e.target.value),
						placeholder: "ابحث في القصص...",
						className: "w-full pr-9 pl-3 py-2 rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm"
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("aside", {
					className: "lg:col-span-4 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 space-y-1.5 max-h-[720px] overflow-y-auto",
					children: filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B6E68] text-center py-8",
						children: category === "المفضلة" ? "لم تضف أي قصة إلى المفضلة بعد. اضغط علامة القلب بجانب أي قصة لحفظها." : "لا توجد قصص مطابقة."
					}) : filtered.map((story) => {
						const active = story.id === activeStory.id;
						const read = readIds.includes(story.id);
						const fav = favIds.includes(story.id);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => selectStory(story.id),
							className: `w-full text-right p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${active ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#1E5C46]" : "border-transparent hover:bg-[#F4F1EA] dark:hover:bg-white/5 text-[#181A18] dark:text-[#EFECE6]"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: `text-[11px] mb-1 ${active ? "text-white/80" : "text-[#9A7B3E] dark:text-[#E2C27A]"}`,
									children: [
										story.category,
										" · ",
										story.readTime
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-semibold leading-snug",
									children: story.title
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "shrink-0 mt-1 flex items-center gap-1.5",
								children: [fav && /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-3.5 h-3.5 fill-current ${active ? "text-[#E2C27A]" : "text-rose-500"}` }), read ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: `w-4 h-4 ${active ? "text-white" : "text-[#14533C] dark:text-[#66C7A3]"}` }) : /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 opacity-50" })]
							})]
						}, story.id);
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
					ref: articleRef,
					className: "lg:col-span-8 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 sm:p-9 space-y-5 scroll-mt-24 overflow-hidden",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pb-5 border-b border-[#181A18]/10 dark:border-white/10 space-y-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
										children: [
											activeStory.category,
											" · ",
											activeStory.source
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["وقت القراءة: ", activeStory.readTime] })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "font-editorial text-2xl sm:text-3xl font-bold text-[#181A18] dark:text-[#F2EFE9]",
									children: activeStory.title
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
									children: activeStory.subtitle
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center gap-2 pt-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => toggleFav(activeStory.id),
											className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${isFav ? "bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-3.5 h-3.5 ${isFav ? "fill-current" : ""}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isFav ? "في المفضلة" : "حفظ بالمفضلة" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => void handleSaveStoryImage(),
											className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 text-xs font-medium text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5",
											children: [copiedId === activeStory.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === activeStory.id ? "حُفظت الصورة" : "حفظ كصورة" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => void handleShareStory(),
											className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 text-xs font-medium text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "inline-flex items-center gap-1 mr-auto rounded-lg border border-[#181A18]/12 dark:border-white/12 px-2 py-1 text-xs",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => setFontSize((s) => Math.max(14, s - 2)),
													"aria-label": "تصغير خط القصة",
													className: "p-0.5 hover:text-[#14533C]",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-3.5 h-3.5" })
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "px-1 font-medium tabular-nums",
													children: "خط"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => setFontSize((s) => Math.min(26, s + 2)),
													"aria-label": "تكبير خط القصة",
													className: "p-0.5 hover:text-[#14533C]",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" })
												})
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-4 max-w-3xl leading-[2.05] text-[#2B2F2B] dark:text-[#E2E0DA]",
							style: { fontSize: `${fontSize}px` },
							children: activeStory.paragraphs.map((p, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: p }, idx))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("blockquote", {
							className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-5 sm:p-6 text-center",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-editorial text-xl sm:text-2xl leading-relaxed text-[#14533C] dark:text-[#84D4B5]",
								children: [
									"« ",
									activeStory.highlightQuote,
									" »"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => onOpenCardMaker(activeStory.highlightQuote, activeStory.title),
								className: "mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6C2F] dark:text-[#E2C27A] hover:underline",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصميم بطاقة أو فيديو بهذه العبرة" })]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-5 border-t border-[#181A18]/8 dark:border-white/8",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] mb-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الدروس والعِبر المستفادة" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
								className: "space-y-2 text-sm text-[#4F534E] dark:text-[#B9BFBA]",
								children: activeStory.lessons.map((lesson, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "mt-2 w-1.5 h-1.5 rounded-full bg-[#14533C] dark:bg-[#66C7A3] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: lesson })]
								}, i))
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-4 border-t border-[#181A18]/8 dark:border-white/8 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: !prevStory,
									onClick: () => prevStory && selectStory(prevStory.id),
									className: "inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-medium disabled:opacity-35 hover:bg-[#F4F1EA] dark:hover:bg-white/5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السابقة" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: !nextStory,
									onClick: () => nextStory && selectStory(nextStory.id),
									className: "inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-medium disabled:opacity-35 hover:bg-[#F4F1EA] dark:hover:bg-white/5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "التالية" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => toggleRead(activeStory.id),
								className: `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isRead ? "bg-[#14533C] text-white" : "border border-[#14533C]/40 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/10"}`,
								children: [isRead ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Circle, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isRead ? "تمت قراءة القصة" : "تحديد كمقروءة" })]
							})]
						})
					]
				})]
			})
		] })]
	});
}
export { StoriesView };
