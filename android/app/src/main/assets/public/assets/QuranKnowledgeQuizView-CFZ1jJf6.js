import { Et as toArabicIndic, G as YAQEEN_LOGO_URL, J as require_jsx_runtime, K as getSaveCardTheme, Tn as Download, Un as require_react, W as YAQEEN_LOGO_COLORS, Wn as __toESM, Yt as Trophy, an as RotateCcw, en as Sparkles, kn as CircleCheck, un as Play, xt as SURAH_AUDIO_LIST, zn as Award } from "./index-DE9t2BKo.js";
import { t as CircleX } from "./circle-x-JWJc4-Kg.js";
// src/components/QuranKnowledgeQuizView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var yaqeenLogoUrl = YAQEEN_LOGO_URL;
var VERSE_CLUES = [
	{
		clue: "«الحمد لله رب العالمين»",
		answer: "الفاتحة",
		diff: "easy"
	},
	{
		clue: "«قل هو الله أحد»",
		answer: "الإخلاص",
		diff: "easy"
	},
	{
		clue: "«إنا أعطيناك الكوثر»",
		answer: "الكوثر",
		diff: "easy"
	},
	{
		clue: "«قل أعوذ برب الفلق»",
		answer: "الفلق",
		diff: "easy"
	},
	{
		clue: "«قل أعوذ برب الناس»",
		answer: "الناس",
		diff: "easy"
	},
	{
		clue: "«تبارك الذي بيده الملك»",
		answer: "الملك",
		diff: "medium"
	},
	{
		clue: "«إنا أنزلناه في ليلة القدر»",
		answer: "القدر",
		diff: "easy"
	},
	{
		clue: "«والتين والزيتون»",
		answer: "التين",
		diff: "easy"
	},
	{
		clue: "«الرحمن علّم القرآن»",
		answer: "الرحمن",
		diff: "easy"
	},
	{
		clue: "«سبح اسم ربك الأعلى»",
		answer: "الأعلى",
		diff: "medium"
	},
	{
		clue: "«إنّا فتحنا لك فتحاً مبيناً»",
		answer: "الفتح",
		diff: "medium"
	},
	{
		clue: "«يا أيها المزّمّل»",
		answer: "المزمل",
		diff: "medium"
	},
	{
		clue: "«اقرأ باسم ربك الذي خلق»",
		answer: "العلق",
		diff: "easy"
	},
	{
		clue: "«أمّن خلق السماوات والأرض» (وردت في سورة؟)",
		answer: "النمل",
		diff: "hard"
	},
	{
		clue: "«فبأي آلاء ربكما تكذبان» تتكرر في سورة؟",
		answer: "الرحمن",
		diff: "easy"
	},
	{
		clue: "«ويل يومئذ للمكذبين» تتكرر في سورة؟",
		answer: "المرسلات",
		diff: "hard"
	}
];
var WORD_COUNT_BANK = [
	{
		q: "كم مرة ذُكرت كلمة «الشهر» (مفردة) في القرآن الكريم؟",
		options: [
			"12",
			"7",
			"30",
			"10"
		],
		ans: 0,
		note: "تكررت لفظة «شهر» مفردة ١٢ مرة بعدد شهور السنة.",
		diff: "medium"
	},
	{
		q: "كم مرة ذُكرت كلمة «اليوم» (مفردة) في القرآن الكريم تقريباً؟",
		options: [
			"365",
			"120",
			"200",
			"500"
		],
		ans: 0,
		note: "من أشهر اللطائف العددية في تعداد مفردة «يوم» في المصحف.",
		diff: "hard"
	},
	{
		q: "كم عدد مرات ذكر عبارة «فبأي آلاء ربكما تكذبان» في سورة الرحمن؟",
		options: [
			"31",
			"21",
			"14",
			"40"
		],
		ans: 0,
		note: "تكررت ٣١ مرة في سورة الرحمن.",
		diff: "medium"
	},
	{
		q: "كم مرة تكررت «ويل يومئذ للمكذبين» في سورة المرسلات؟",
		options: [
			"10",
			"7",
			"15",
			"12"
		],
		ans: 0,
		note: "تكررت ١٠ مرات في سورة المرسلات.",
		diff: "hard"
	},
	{
		q: "كم سورة في القرآن الكريم تبدأ بـ «الحمد لله»؟",
		options: [
			"5",
			"3",
			"7",
			"4"
		],
		ans: 0,
		note: "الفاتحة والأنعام والكهف وسبأ وفاطر (٥ سور).",
		diff: "hard"
	},
	{
		q: "كم عدد أجزاء القرآن الكريم؟",
		options: [
			"30",
			"20",
			"40",
			"25"
		],
		ans: 0,
		note: "يتكون القرآن الكريم من ٣٠ جزءاً.",
		diff: "easy"
	},
	{
		q: "كم عدد سور القرآن الكريم؟",
		options: [
			"114",
			"112",
			"120",
			"110"
		],
		ans: 0,
		note: "يضم المصحف الشريف ١١٤ سورة.",
		diff: "easy"
	}
];
function shuffle(arr) {
	const copy = [...arr];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
function generateQuestions(count, difficulty, mode) {
	const pool = [];
	const surahs = SURAH_AUDIO_LIST;
	const surahSlice = difficulty === "easy" ? surahs.filter((s) => s.number <= 15 || s.number >= 93) : difficulty === "medium" ? surahs.filter((s) => s.number <= 60 || s.number >= 78) : surahs;
	const usePool = surahSlice.length >= 12 ? surahSlice : surahs;
	if (mode === "mixed" || mode === "surah-from-clue") VERSE_CLUES.forEach((v, idx) => {
		if (difficulty === "easy" && v.diff === "hard") return;
		const distractors = shuffle(surahs.filter((s) => s.name !== v.answer)).slice(0, 3).map((s) => s.name);
		const opts = shuffle([v.answer, ...distractors]);
		pool.push({
			refId: `Q-CLU-${100 + idx}`,
			type: "surah-from-clue",
			prompt: `في أي سورة وردت: ${v.clue}؟`,
			options: opts,
			correctIdx: opts.indexOf(v.answer),
			note: `الإجابة الصحيحة هي سورة ${v.answer}.`
		});
	});
	if (mode === "mixed" || mode === "ayah-count") shuffle(usePool).slice(0, 35).forEach((s) => {
		const correct = String(s.ayahCount);
		const wrongSet = /* @__PURE__ */ new Set();
		const offsets = difficulty === "hard" ? [
			-3,
			-2,
			-1,
			1,
			2,
			3
		] : [
			-12,
			-7,
			-5,
			5,
			7,
			12
		];
		while (wrongSet.size < 3) {
			const delta = offsets[Math.floor(Math.random() * offsets.length)];
			const val = Math.max(3, s.ayahCount + delta);
			if (val !== s.ayahCount) wrongSet.add(String(val));
		}
		const opts = shuffle([correct, ...Array.from(wrongSet)]);
		pool.push({
			refId: `Q-AYH-${200 + s.number}`,
			type: "ayah-count",
			prompt: `كم عدد آيات سورة ${s.name}؟`,
			options: opts,
			correctIdx: opts.indexOf(correct),
			note: `عدد آيات سورة ${s.name} هو ${toArabicIndic(s.ayahCount)} آية.`
		});
	});
	if (mode === "mixed" || mode === "revelation") shuffle(usePool).slice(0, 35).forEach((s) => {
		pool.push({
			refId: `Q-REV-${300 + s.number}`,
			type: "revelation",
			prompt: `هل سورة ${s.name} مكية أم مدنية؟`,
			options: ["مكية", "مدنية"],
			correctIdx: s.revelationType === "مكية" ? 0 : 1,
			note: `سورة ${s.name} سورة ${s.revelationType}.`
		});
	});
	if (mode === "mixed" || mode === "word-count") WORD_COUNT_BANK.forEach((w, idx) => {
		if (difficulty === "easy" && w.diff === "hard") return;
		const correctText = w.options[w.ans];
		const opts = shuffle(w.options);
		pool.push({
			refId: `Q-WRD-${400 + idx}`,
			type: "word-count",
			prompt: w.q,
			options: opts,
			correctIdx: opts.indexOf(correctText),
			note: w.note
		});
	});
	const randomized = shuffle(pool);
	return randomized.slice(0, Math.min(count, randomized.length));
}
function QuranKnowledgeQuizView() {
	const [mode, setMode] = import_react.useState("mixed");
	const [difficulty, setDifficulty] = import_react.useState("medium");
	const [questionCount, setQuestionCount] = import_react.useState(10);
	const [started, setStarted] = import_react.useState(false);
	const [questions, setQuestions] = import_react.useState([]);
	const [idx, setIdx] = import_react.useState(0);
	const [picked, setPicked] = import_react.useState(null);
	const [score, setScore] = import_react.useState(0);
	const [finished, setFinished] = import_react.useState(false);
	const [participantName, setParticipantName] = import_react.useState("");
	const [certStatus, setCertStatus] = import_react.useState("idle");
	const downloadCertificate = async () => {
		setCertStatus("saving");
		try {
			const width = 1400;
			const height = 980;
			const canvas = document.createElement("canvas");
			canvas.width = width;
			canvas.height = height;
			const ctx = canvas.getContext("2d");
			if (!ctx) throw new Error("canvas");
			const theme = getSaveCardTheme();
			const darkTheme = getSaveCardTheme("dark");
			const bgGrad = ctx.createLinearGradient(0, 0, width, height);
			bgGrad.addColorStop(0, theme.mode === "dark" ? darkTheme.bgStart : YAQEEN_LOGO_COLORS.green);
			bgGrad.addColorStop(.5, theme.mode === "dark" ? darkTheme.bgMid : "#123A2B");
			bgGrad.addColorStop(1, darkTheme.bgStart);
			ctx.fillStyle = bgGrad;
			ctx.fillRect(0, 0, width, height);
			ctx.fillStyle = theme.mode === "dark" ? "#0D271D" : YAQEEN_LOGO_COLORS.creamSoft;
			ctx.beginPath();
			ctx.roundRect(54, 54, 1292, 872, 28);
			ctx.fill();
			ctx.strokeStyle = theme.logoRing;
			ctx.lineWidth = 6;
			ctx.beginPath();
			ctx.roundRect(78, 78, 1244, 824, 20);
			ctx.stroke();
			ctx.strokeStyle = theme.borderInner;
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.roundRect(96, 96, 1208, 788, 16);
			ctx.stroke();
			const drawCorner = (x, y) => {
				ctx.fillStyle = theme.cornerAccent;
				ctx.beginPath();
				ctx.arc(x, y, 8, 0, Math.PI * 2);
				ctx.fill();
			};
			drawCorner(96, 96);
			drawCorner(1304, 96);
			drawCorner(96, 884);
			drawCorner(1304, 884);
			try {
				const img = new Image();
				img.crossOrigin = "anonymous";
				await new Promise((resolve) => {
					img.onload = () => resolve();
					img.onerror = () => resolve();
					img.src = yaqeenLogoUrl;
				});
				if (img.naturalWidth > 0) {
					ctx.save();
					ctx.beginPath();
					ctx.roundRect(width / 2 - 48, 128, 96, 96, 20);
					ctx.clip();
					ctx.fillStyle = theme.logoBg;
					ctx.fillRect(width / 2 - 48, 128, 96, 96);
					ctx.drawImage(img, width / 2 - 48, 128, 96, 96);
					ctx.restore();
					ctx.strokeStyle = theme.logoRing;
					ctx.lineWidth = 3;
					ctx.beginPath();
					ctx.roundRect(width / 2 - 48, 128, 96, 96, 20);
					ctx.stroke();
				}
			} catch {}
			ctx.direction = "rtl";
			ctx.textAlign = "center";
			ctx.fillStyle = theme.titleColor;
			ctx.font = "bold 48px \"Amiri\", \"IBM Plex Sans Arabic\", serif";
			ctx.fillText("شهادة تقدير وتفوّق", width / 2, 295);
			ctx.fillStyle = theme.accentText;
			ctx.font = "600 22px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.fillText("مسابقة اختبار المعلومات في القرآن الكريم · يقين / Yaqeen", width / 2, 342);
			ctx.strokeStyle = theme.dividerColor;
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(width / 2 - 220, 372);
			ctx.lineTo(920, 372);
			ctx.stroke();
			ctx.fillStyle = theme.textMuted;
			ctx.font = "500 26px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.fillText("تشهد منصة يقين / Yaqeen بأنّ الأخ الفاضل / الأخت الفاضلة:", width / 2, 438);
			const displayName = participantName.trim() || "حافظ وقارئ القرآن الكريم";
			ctx.fillStyle = theme.textColor;
			ctx.font = "bold 56px \"Amiri\", \"IBM Plex Sans Arabic\", serif";
			ctx.fillText(displayName, width / 2, 520);
			ctx.strokeStyle = theme.dividerColor;
			ctx.lineWidth = 2.5;
			ctx.beginPath();
			ctx.moveTo(width / 2 - 280, 548);
			ctx.lineTo(980, 548);
			ctx.stroke();
			const pct = Math.round(score / Math.max(1, questions.length) * 100);
			const diffLabel = difficulty === "easy" ? "سهل" : difficulty === "medium" ? "متوسط" : "صعب";
			ctx.fillStyle = theme.textMuted;
			ctx.font = "500 26px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.fillText(`قد أتمّ اختبار المعرفة القرآنية (المستوى: ${diffLabel}) بنجاح، محرزاً نتيجة:`, width / 2, 612);
			ctx.fillStyle = theme.badgeBg;
			ctx.beginPath();
			ctx.roundRect(width / 2 - 190, 646, 380, 86, 18);
			ctx.fill();
			ctx.strokeStyle = theme.badgeBorder;
			ctx.lineWidth = 2;
			ctx.stroke();
			ctx.fillStyle = theme.badgeText;
			ctx.font = "bold 42px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.fillText(`${toArabicIndic(score)} من ${toArabicIndic(questions.length)} (${toArabicIndic(pct)}٪)`, width / 2, 704);
			const todayStr = new Intl.DateTimeFormat("ar-EG", {
				year: "numeric",
				month: "long",
				day: "numeric"
			}).format(/* @__PURE__ */ new Date());
			ctx.fillStyle = theme.textMuted;
			ctx.font = "500 21px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.fillText(`«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ» · رواه البخاري`, width / 2, 795);
			ctx.fillStyle = theme.accentText;
			ctx.font = "500 19px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.fillText(`تاريخ الإصدار: ${todayStr}  ·  يقين / Yaqeen`, width / 2, 848);
			const dataUrl = canvas.toDataURL("image/png");
			const a = document.createElement("a");
			a.href = dataUrl;
			a.download = `شهادة-يقين-القرآن-${Date.now()}.png`;
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			setCertStatus("saved");
			setTimeout(() => setCertStatus("idle"), 2600);
		} catch {
			setCertStatus("idle");
		}
	};
	const bankStats = import_react.useMemo(() => {
		const dynamicCount = SURAH_AUDIO_LIST.length * 2 + VERSE_CLUES.length + WORD_COUNT_BANK.length;
		return {
			total: dynamicCount,
			easy: Math.round(dynamicCount * .25),
			medium: Math.round(dynamicCount * .45),
			hard: dynamicCount - Math.round(dynamicCount * .25) - Math.round(dynamicCount * .45)
		};
	}, []);
	const handleStart = () => {
		const q = generateQuestions(Math.max(5, Math.min(50, questionCount)), difficulty, mode);
		setQuestions(q);
		setIdx(0);
		setPicked(null);
		setScore(0);
		setFinished(false);
		setStarted(true);
	};
	const current = questions[idx];
	const handleAnswer = (optIdx) => {
		if (picked !== null || !current) return;
		setPicked(optIdx);
		if (optIdx === current.correctIdx) setScore((s) => s + 1);
	};
	const handleNext = () => {
		if (idx + 1 >= questions.length) setFinished(true);
		else {
			setIdx((i) => i + 1);
			setPicked(null);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#D4B46E] text-[#111A16] mb-2",
						children: "NEW جديد"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
						className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اختبر معلوماتك في القرآن الكريم" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
						children: "يتضمن الاختبار ٥ أسئلة كحد أدنى و٥٠ سؤالاً كحد أقصى. تتغير الأسئلة عشوائياً مع كل بدء أو تحديث للصفحة."
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
				children: [
					{
						label: "سؤال متاح ديناميكياً",
						value: toArabicIndic(bankStats.total),
						color: "text-[#14533C] dark:text-[#66C7A3]"
					},
					{
						label: "سؤال سهل",
						value: toArabicIndic(bankStats.easy),
						color: "text-emerald-700 dark:text-emerald-400"
					},
					{
						label: "سؤال متوسط",
						value: toArabicIndic(bankStats.medium),
						color: "text-[#9A7B3E] dark:text-[#E2C27A]"
					},
					{
						label: "سؤال صعب",
						value: toArabicIndic(bankStats.hard),
						color: "text-rose-700 dark:text-rose-400"
					}
				].map((st) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 text-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: `text-2xl font-bold tabular-nums ${st.color}`,
						children: st.value
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
						children: st.label
					})]
				}, st.label))
			}),
			!started ? /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 space-y-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "space-y-2 block text-sm font-medium text-[#181A18] dark:text-[#F2EFE9]",
								children: ["وضع الاختبار", /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									value: mode,
									onChange: (e) => setMode(e.target.value),
									className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "mixed",
											children: "شامل (جميع الأنواع)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "surah-from-clue",
											children: "تحديد السورة من الآية"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "ayah-count",
											children: "عدد الآيات"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "word-count",
											children: "تكرار الكلمات والإحصاءات"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "revelation",
											children: "مكية / مدنية"
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "space-y-2 block text-sm font-medium text-[#181A18] dark:text-[#F2EFE9]",
								children: ["مستوى الصعوبة", /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									value: difficulty,
									onChange: (e) => setDifficulty(e.target.value),
									className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "easy",
											children: "سهل"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "medium",
											children: "متوسط"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "hard",
											children: "صعب"
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "space-y-2 block text-sm font-medium text-[#181A18] dark:text-[#F2EFE9]",
								children: [
									"عدد الأسئلة (5–50): ",
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#14533C] dark:text-[#66C7A3] font-bold",
										children: toArabicIndic(questionCount)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "range",
										min: 5,
										max: 50,
										step: 1,
										value: questionCount,
										onChange: (e) => setQuestionCount(Number(e.target.value)),
										className: "w-full accent-[#14533C] mt-3 cursor-pointer"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap gap-2 text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-semibold text-[#5E625D] dark:text-[#A5AEA8] py-1",
							children: "أنواع الأسئلة المتاحة:"
						}), [
							"تحديد السورة من الآية",
							"عدد الآيات",
							"تكرار الكلمات",
							"مكية / مدنية"
						].map((label) => /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "px-2.5 py-1 rounded-lg bg-[#FBF6EA] dark:bg-[#1A1711] border border-[#C9B382]/35 text-[#8C6C2F] dark:text-[#E2C27A] font-medium",
							children: label
						}, label))]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: handleStart,
						className: "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#14533C] text-white text-sm font-semibold hover:bg-[#0f422f] transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ابدأ الاختبار الآن" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] leading-relaxed",
						children: "ملاحظة: الأسئلة تُولَّد تلقائياً من بيانات سور المصحف الشريف وبنك المعلومات القرآنية. في حال ملاحظة أي خطأ يرجى مراجعة الرقم المرجعي للسؤال."
					})
				]
			}) : finished ? /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 text-center space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-10 h-10 text-[#D4B46E] mx-auto" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-2xl font-bold text-[#181A18] dark:text-[#F2EFE9]",
						children: "أتممت الاختبار بحمد الله"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-4xl font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
						children: [
							toArabicIndic(score),
							" / ",
							toArabicIndic(questions.length)
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-sm text-[#5E625D] dark:text-[#A5AEA8]",
						children: [
							"نسبة الإجابات الصحيحة: ",
							toArabicIndic(Math.round(score / Math.max(1, questions.length) * 100)),
							"٪"
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "max-w-md mx-auto rounded-2xl bg-[#FBF6EA] dark:bg-[#181610] border border-[#C9B382]/45 p-4 sm:p-5 space-y-3 text-right",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 text-[#8C6C2F] dark:text-[#E2C27A] font-semibold text-sm",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "احصل على شهادة تقدير باسمك" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: participantName,
								onChange: (e) => setParticipantName(e.target.value),
								maxLength: 60,
								placeholder: "اكتب اسمك ليظهر على الشهادة...",
								className: "w-full rounded-xl bg-white dark:bg-[#0D1412] border border-[#C9B382]/45 px-3.5 py-2.5 text-sm text-[#181A18] dark:text-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-[#C9B382]/50"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void downloadCertificate(),
								disabled: certStatus === "saving",
								className: "w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#9A7B3E] hover:bg-[#826630] text-white text-sm font-bold transition-colors cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: certStatus === "saving" ? "جارٍ تصميم الشهادة..." : certStatus === "saved" ? "تم تحميل شهادة التقدير بنجاح" : "تحميل شهادة التقدير (صورة عالية الدقة)" })]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-center gap-3 pt-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleStart,
							className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#14533C] text-white text-sm font-semibold",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اختبار جديد بأسئلة متجددة" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setStarted(false),
							className: "px-6 py-3 rounded-xl border border-[#181A18]/15 dark:border-white/15 text-sm font-medium",
							children: "تغيير الإعدادات"
						})]
					})
				]
			}) : current && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 space-y-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
								children: [
									"السؤال ",
									toArabicIndic(idx + 1),
									" من ",
									toArabicIndic(questions.length)
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono text-[#6B6E68] dark:text-[#9CA5A0]",
								children: ["الرقم المرجعي: ", current.refId]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-semibold text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums",
								children: ["النقاط: ", toArabicIndic(score)]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-2 rounded-full bg-[#ECE8E0] dark:bg-white/10 overflow-hidden",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-full rounded-full bg-[#14533C] dark:bg-[#5DC69F] transition-all",
							style: { width: `${Math.round((idx + 1) / questions.length * 100)}%` }
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-xl sm:text-2xl font-semibold text-[#181A18] dark:text-[#F2EFE9] leading-relaxed",
						children: current.prompt
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: current.options.map((opt, i) => {
							const isPicked = picked === i;
							const isCorrect = i === current.correctIdx;
							let cls = "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/50";
							if (picked !== null) {
								if (isCorrect) cls = "bg-emerald-600/15 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-semibold";
								else if (isPicked) cls = "bg-rose-600/15 border-rose-600 text-rose-900 dark:text-rose-200";
								else cls = "opacity-55 border-[#181A18]/8 dark:border-white/8";
							}
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: picked !== null,
								onClick: () => handleAnswer(i),
								className: `rounded-xl border px-4 py-3.5 text-right text-sm sm:text-base transition-all flex items-center justify-between gap-2 ${cls}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: opt }),
									picked !== null && isCorrect && /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-5 h-5 text-emerald-600 shrink-0" }),
									picked !== null && isPicked && !isCorrect && /* @__PURE__ */ import_jsx_runtime.jsx(CircleX, { className: "w-5 h-5 text-rose-600 shrink-0" })
								]
							}, opt);
						})
					}),
					picked !== null && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl bg-[#FBF6EA] dark:bg-[#17150F] border border-[#C9B382]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-[#4F4736] dark:text-[#E2D8C3]",
							children: current.note
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: handleNext,
							className: "px-5 py-2.5 rounded-xl bg-[#14533C] text-white text-xs sm:text-sm font-semibold shrink-0",
							children: idx + 1 >= questions.length ? "عرض النتيجة" : "السؤال التالي"
						})]
					})
				]
			})
		]
	});
}
export { QuranKnowledgeQuizView };
